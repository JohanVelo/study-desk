"""Drive Lamp in Mobile Safari on the iPhone simulator, take real device screenshots, and log what works.
Run by .github/workflows/lamp-iphone.yml. Output: out/*.png and out/log.txt"""
import json, os, signal, subprocess, time, traceback
from selenium import webdriver
from selenium.webdriver.common.by import By

UDID = os.environ["UDID"]
OUT = "out"; os.makedirs(OUT, exist_ok=True)
LOCAL = "http://localhost:8000/"
LIVE = "https://johanvelo.github.io/study-desk/lamp/"
log = []; fails = 0; T0 = time.time()
# watchdog: if no check passes or fails for WATCH seconds, stop with the line it was stuck on
# (a hung safaridriver or simctl call otherwise sits there until the job is cancelled, with no clue where)
WATCH = 300  # the Intel iPhone simulator is slow: single steps took up to 2 minutes there
class Stuck(BaseException): pass  # not Exception, so wait()'s retry loop can't swallow it
def _stuck(*_): raise Stuck(f"no progress for {WATCH}s")
signal.signal(signal.SIGALRM, _stuck)

def note(ok, msg):
    global fails
    log.append(("PASS " if ok else "FAIL ") + msg + f"  [+{int(time.time() - T0)}s]"); fails += 0 if ok else 1; print(log[-1], flush=True)
    signal.alarm(WATCH)
    open(f"{OUT}/log.txt", "w").write("\n".join(log) + "\n\n(still running)\n")

def sim(*a, t=40):
    try: subprocess.run(["xcrun", "simctl", *a], capture_output=True, timeout=t)
    except subprocess.TimeoutExpired: print("simctl timed out:", a, flush=True)

def shot(name):
    sim("io", UDID, "screenshot", f"{OUT}/{name}.png")
    # a finished screenshot is progress too: steps between two checks (e.g. group answers, reply, keyboard)
    # added up to more than WATCH on the slow Intel simulator even though each one was moving (6 Dec run)
    print(f"shot {name}  [+{int(time.time() - T0)}s]", flush=True); signal.alarm(WATCH)

def appearance(mode):
    sim("ui", UDID, "appearance", mode)

NOW = time.strftime("%Y-%m-%dT%H:%M:%S.000Z", time.gmtime(time.time() - 3 * 86400))
TODAY = time.strftime("%Y-%m-%d")
SEED = {
    "users": {"u_jj": {"id": "u_jj", "email": "jj@example.com", "password": "x"}},
    "members": {
        "u_jj": {"user_id": "u_jj", "name": "JJ", "color": "#3B5BBA", "role": "leader"},
        "u_m": {"user_id": "u_m", "name": "Megan", "color": "#B5523B", "role": "member"},
        "u_s": {"user_id": "u_s", "name": "Shasti", "color": "#2E7D57", "role": "member"},
    },
    # "at" pins the group to week w7 today; without it the week moves on every Monday and the seeded answers fall behind
    "docs": {
        "group/meta": {"week": "w7", "at": time.strftime("%Y-%m-%dT12:00:00.000Z"), "name": "Tuesday group", "when": time.strftime("%As") + " at 7 pm"},
        "gm/u_m": {"joined": NOW, "seen": NOW, "ans": {"w7": {"q0": "That he is close and personal, not distant."}}, "aat": {"w7": {"q0": NOW}},
                   "pr": {"p1": {"t": "Please pray for my exams next week.", "at": NOW}}, "here": {TODAY: True}},
        "gm/u_s": {"joined": NOW, "seen": NOW, "ans": {"w7": {"q0": "He already knows what we need, so prayer is about relationship."}}, "aat": {"w7": {"q0": NOW}}, "here": {TODAY: True}},
        "gm/u_jj": {"joined": NOW, "seen": NOW},
        "data/users/u_jj/progress": {"done": {"1": NOW}, "notes": {}, "saved": {}, "settings": {"onboarded": True, "welcomed": True, "intro": False}},
    },
    "config": {"join_code": "GRACE7"},
}

SLOW = []
def js(d, code, *a):
    # 21-22 Dec: the Intel simulator sometimes freezes for minutes on one random call (a tap, a re-render), a different
    # one every run. Selenium then raises a read timeout although the call usually went through. Carry on once the
    # simulator wakes instead of ending the whole run: note it, give it a breather, and let the next checks judge.
    try:
        return d.execute_script(code, *a)
    except Exception as e:
        if "Read timed out" not in str(e) and "ReadTimeout" not in type(e).__name__: raise
        if len(SLOW) >= 3: raise
        SLOW.append(code[:60]); print(f"slow: driver timed out on {code[:60]!r}, carrying on  [+{int(time.time() - T0)}s]", flush=True)
        signal.alarm(WATCH); time.sleep(30)
        return None

def wait(d, cond, t=12):
    end = time.time() + t
    while time.time() < end:
        try:
            if js(d, "return !!(" + cond + ")"): return True
        except Exception: pass
        time.sleep(0.3)
    return False

def later(d, code):
    # run page code on the page's next turn and return at once: on the slow Intel simulator a synchronous call that
    # re-renders a whole screen could outlast the driver's 120 s read timeout (7 Dec run, quiet-time step)
    js(d, "setTimeout(()=>{try{" + code + "}catch(e){window.__laterErr=String(e)}},0)")

def tap(d, sel):
    js(d, "const e=document.querySelector(arguments[0]);e.scrollIntoView({block:'center'});e.click()", sel)

def run():
    signal.alarm(420)  # starting the session may retry for a few minutes
    # open Safari once by itself first, so its first-launch tips are shown and gone before the test drives it
    sim("launch", UDID, "com.apple.mobilesafari"); time.sleep(10); sim("terminate", UDID, "com.apple.mobilesafari"); time.sleep(3)
    o = webdriver.SafariOptions()
    o.set_capability("platformName", "iOS")
    o.set_capability("safari:useSimulator", True)
    o.set_capability("safari:deviceUDID", UDID)
    # the simulator's Safari sometimes refuses the first connection on a busy runner, so try a few times
    for k in range(4):
        try: d = webdriver.Safari(options=o); break
        except Exception as e:
            print("session not ready, retrying:", repr(e), flush=True)
            if k == 3: raise
            subprocess.run(["xcrun", "simctl", "terminate", UDID, "com.apple.mobilesafari"], capture_output=True); time.sleep(15)
    # a stuck page load or script should fail loudly, not hang until the job is cancelled
    d.set_page_load_timeout(90); d.set_script_timeout(30)
    # 20-21 Dec runs: on a slow Intel simulator a tap or re-render sometimes took over the driver's 120 s read
    # timeout (a different screen each run), so wait up to 240 s per call; the 300 s watchdog still names a real hang
    try: d.command_executor._client_config.timeout = 240
    except Exception: pass
    try:
        info = js(d, "return navigator.userAgent")
        note("iPhone" in info, "real Mobile Safari: " + info)

        # 1. the live site, first visit (sign-up screen)
        d.get(LIVE); time.sleep(5); shot("01-live-first-open")
        note(wait(d, "document.querySelector('#gate')"), "live site shows the sign-up screen")

        # 2. a test copy with sample group members, signed in as the leader
        d.get(LOCAL); time.sleep(2)
        js(d, "localStorage.clear();sessionStorage.clear();localStorage.setItem('fake-sb',arguments[0]);sessionStorage.setItem('fake-session',arguments[1]);localStorage.setItem('lamp-state-v1',arguments[2]);localStorage.setItem('lamp-known','1')",
           json.dumps(SEED), json.dumps({"user": {"id": "u_jj", "email": "jj@example.com"}}), json.dumps(SEED["docs"]["data/users/u_jj/progress"]))
        d.get(LOCAL)
        note(wait(d, "document.querySelector('#votd') && !document.querySelector('#votd').hidden", 20), "Today screen opens with the verse for today")
        time.sleep(2); shot("02-today")
        js(d, "scrollTo(0,700)"); time.sleep(1); shot("03-today-scrolled")

        # verse picture + share sheet support
        js(d, "scrollTo(0,0)"); tap(d, "#votdPic")
        note(wait(d, "document.querySelector('#picImg')?.src?.startsWith('blob:')", 15), "verse picture is drawn")
        time.sleep(1); shot("04-verse-picture")
        can = js(d, "try{return !!navigator.canShare?.({files:[new File([picBlob],'v.jpg',{type:'image/jpeg'})]})}catch(e){return 'err '+e.message}")
        note(can is True, f"iPhone share sheet accepts the picture (canShare={can})")
        tap(d, "#picStyle-art, [data-pst='art']"); time.sleep(2); shot("05-verse-picture-engraving")
        tap(d, "#shX"); time.sleep(0.5)

        # reminders
        js(d, "openSettings()"); time.sleep(1); shot("06-settings")
        js(d, "document.querySelector('#remMeet').scrollIntoView({block:'center'})"); time.sleep(0.5); shot("07-settings-reminders")
        tap(d, "#remRead"); time.sleep(1); shot("08-reminder-sheet")
        note(wait(d, "document.querySelector('#remIcs')", 20), "'Add to iPhone calendar' button shows")
        ics = js(d, "return ics(remEvent('read','07:00'))")
        note("RRULE:FREQ=DAILY" in ics, "calendar file is built")
        # tapping "Add to iPhone calendar" opens Safari's own calendar sheet, which the driver cannot close (it hung every run from Safari 26.2), so the file is checked above instead
        js(d, "document.querySelector('#scrim')?.remove()"); time.sleep(0.5)

        # group
        js(d, "setView('group')"); time.sleep(2); shot("10-group")
        note(wait(d, "document.querySelector('#gHereRow .hererow')", 6), "group check-in strip shows")
        tap(d, "#gHere"); time.sleep(1); shot("11-group-checked-in")
        tap(d, "[data-others='0']"); time.sleep(1)
        js(d, "document.querySelector('#go-0').scrollIntoView({block:'center'})"); time.sleep(0.5); shot("12-group-answers")
        tap(d, "#go-0 [data-rpo]"); time.sleep(0.6)
        el = d.find_element(By.CSS_SELECTOR, "#go-0 .rpin"); el.click(); time.sleep(0.6)
        try: el.send_keys("Amen to that")
        except Exception: pass
        if js(d, "return document.querySelector('#go-0 .rpin').value") != "Amen to that":
            js(d, "const i=document.querySelector('#go-0 .rpin');i.focus();i.value='Amen to that'")
        time.sleep(0.5); shot("13-typing-reply-keyboard")
        js(d, "document.querySelector('#go-0 .rpf').requestSubmit()"); time.sleep(1)
        note("Amen to that" in js(d, "return document.querySelector('#go-0').textContent"), "reply sends and shows")
        tap(d, "[data-gt='prayer']"); time.sleep(1); shot("14-prayer")
        # 10 Dec run: a synchronous click here outlasted the 120 s read timeout, so open and close Pray now on the next turn
        later(d, "const e=document.querySelector('#prNow');e.scrollIntoView({block:'center'});e.click()"); wait(d, "document.querySelector('#pn')", 30); time.sleep(1.5); shot("14b-pray-through")
        later(d, "closePN()"); time.sleep(1.5)
        # meeting mode
        js(d, "scrollTo(0,0)"); tap(d, "#gMeet"); time.sleep(1.5); shot("15-meeting-welcome")
        note(wait(d, "document.querySelector('#meet .qr path')", 4), "meeting mode QR shows")
        for i in range(3):
            tap(d, "#mNext"); time.sleep(1.2)
        shot("16-meeting-question")
        js(d, "closeMeet()"); time.sleep(0.6)

        # quiet time
        later(d, "setSetting('allOpen',true);setView('today')"); wait(d, "document.querySelector('.qtcard')", 30)
        later(d, "const e=document.querySelector('.qtcard');e.scrollIntoView({block:'center'});e.click()"); wait(d, "document.querySelector('#qtNext')", 30); time.sleep(1); shot("16b-quiet-time")
        tap(d, "#qtNext"); time.sleep(6); shot("16c-quiet-time-read")
        note(wait(d, "QT.text.length>10", 5), "quiet time loads the verse")
        js(d, "closeQT()"); time.sleep(0.8)

        # other tabs
        for n, v in [("17-path", "path"), ("18-learn", "learn"), ("19-journal", "journal")]:
            js(d, f"setView('{v}')"); time.sleep(1.5); shot(n)
        js(d, "setView('today')"); time.sleep(1)
        js(d, "openReader(curDay(),false)"); time.sleep(2.5); shot("20-reader")
        js(d, "closeReader()"); time.sleep(0.5)
        # listen mode (real iPhone voices)
        js(d, "openPassage(passFor('PSA',23),false)"); time.sleep(2.5)
        # the simulator has no voices installed and speech can stall the driver, so stand in a silent voice
        js(d, "window.__spoke=0;speechSynthesis.speak=u=>{window.__spoke++;setTimeout(()=>u.onend&&u.onend(),400)};speechSynthesis.cancel=()=>{}")
        # wait for the second verse instead of a fixed 3 s: on a slow simulator (26 Dec, after a freeze) only one verse had gone by
        tap(d, "#dListen"); wait(d, "LSN.i>1", 30); shot("20d-listen")
        st = js(d, "return [LSN.i, window.__spoke, speechSynthesis.getVoices().length]")
        note(bool(js(d, "return !!document.querySelector('#ls .ls-verse')||LSN.i>0")) and (st[0] or 0) > 1, f"listen mode moves verse by verse (verse, spoken, voices = {st})")
        js(d, "closeListen();closeReader()"); time.sleep(0.6)
        # verses for how you feel
        js(d, "setView('today')"); time.sleep(1.2); js(d, "openFeel('anxious')"); time.sleep(3); shot("20e-feel")
        note(wait(d, "(document.querySelector('#fdStage')?.textContent||'').includes('prayer')", 25), "verses for how you feel show")
        js(d, "closeFeel()"); time.sleep(0.5)
        # original Greek words
        # v25: satellite maps and iOS switches
        js(d, "setView('learn')"); time.sleep(1.5); js(d, "document.querySelector('#map')?.scrollIntoView()"); time.sleep(2.5); shot("20l-satellite-map")
        note(bool(js(d, "const i=document.querySelector('#map .satimg');return !!i&&!document.querySelector('#map.satfail, svg.satfail')")), "satellite map shows")
        js(d, "openFig('paul')"); time.sleep(3); shot("20m-paul-satellite")
        js(d, "document.querySelector('#fgClose')?.click()"); time.sleep(0.6)
        js(d, "setView('group');G.sub='prayer';render()"); time.sleep(1.5); js(d, "document.querySelector('#prAnon')?.scrollIntoView({block:'center'})"); time.sleep(0.6); shot("20n-ios-switch")
        js(d, "setView('today')"); time.sleep(1)
        # v24: week strip, bookshelf, Lamp story, milestone
        js(d, "setView('path')"); time.sleep(2); shot("20i-bookshelf")
        note(bool(js(d, "return document.querySelectorAll('.spine').length===9")), "bookshelf shows nine books")
        js(d, "openStory()"); time.sleep(1.5); js(d, "stGo(1)"); time.sleep(1.5); shot("20j-lamp-story")
        js(d, "closeStory();openMilestone({id:'ios',n:30,unit:'chapters read',t:'Thirty chapters',s:'A month of Scripture.'})"); time.sleep(1.5); shot("20k-milestone")
        js(d, "document.querySelector('#msm')?.remove();document.documentElement.classList.remove('meeting');setView('today')"); time.sleep(1)
        # v23: my prayer list, evening Examen, easy mode
        js(d, "jTab='pray';setView('journal')"); time.sleep(1.2); wait(d, "document.querySelector('#plT')", 25)
        js(d, "document.querySelector('#plT').value='Rain for the farms';document.querySelector('#plF').requestSubmit()"); time.sleep(1); shot("20f-my-prayers")
        note(bool(js(d, "return document.querySelectorAll('.plc').length===1")), "my prayer list adds a prayer")
        js(d, "setSetting('exAny',true);setView('today')"); time.sleep(1.2); js(d, "openExamen()"); time.sleep(1.2); shot("20g-examen")
        js(d, "document.querySelector('#scrim')?.remove();setEasy(true);render()"); time.sleep(1.2); shot("20h-easy-mode")
        js(d, "setEasy(false);render()"); time.sleep(0.6)
        js(d, "openPassage(passFor('JHN',19),false,30)"); time.sleep(2.5)
        js(d, "if(R.sel!==30)selectVerse(30)"); time.sleep(0.5); tap(d, "#vOrig")
        note(wait(d, "document.querySelectorAll('#ogW .og-w').length>10", 40), "original Greek words show")
        time.sleep(1); shot("20b-greek-words")
        js(d, "ogPick([...document.querySelectorAll('#ogW .og-o')].findIndex(x=>x.textContent.startsWith('τετ')))"); time.sleep(1.2); shot("20c-greek-word-card")
        note("Perfect" in js(d, "return document.querySelector('#ogC').textContent"), "word card explains the grammar")
        js(d, "document.querySelector('#scrim')?.remove();closeReader()"); time.sleep(0.5)

        # dark mode
        appearance("dark"); time.sleep(1.5); shot("21-today-dark")
        js(d, "setView('group')"); time.sleep(1.5); shot("22-group-dark")
        appearance("light")

        sw = js(d, "return !!navigator.serviceWorker?.controller")
        note(True, f"service worker in control: {sw}")
        ov = js(d, "return document.documentElement.scrollWidth<=innerWidth+1")
        note(ov, "no sideways scrolling")
    finally:
        # no d.quit(): on the Intel runner it hung for 5 minutes and hid where the test really stopped;
        # the workflow's last step shuts the simulator and safaridriver down instead
        signal.alarm(0)

try:
    run()
except (Exception, Stuck) as e:
    signal.alarm(0)
    here = [f for f in traceback.extract_tb(e.__traceback__) if f.filename.endswith("run.py") and f.name == "run"]
    note(False, "driver error: " + repr(e) + (f" at line {here[-1].lineno}: {here[-1].line}" if here else "")); signal.alarm(0); traceback.print_exc()
    shot("98-where-it-stopped")
    # fallback: at least show the real page
    sim("openurl", UDID, LIVE); time.sleep(8); shot("99-fallback-live")
open(f"{OUT}/log.txt", "w").write("\n".join(log) + (f"\n\nsimulator froze and recovered {len(SLOW)} time(s): " + "; ".join(SLOW) if SLOW else "") + f"\n\n{'ALL PASS' if not fails else str(fails) + ' FAILED'}\n")
print("done", fails)
raise SystemExit(1 if fails else 0)  # the workflow step now shows the real result
