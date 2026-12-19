const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
fs.mkdirSync(__dirname+'/s101',{recursive:true});
const NOW='2026-12-14T19:00:00+02:00';
const BANK=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8')),BANK2=fs.readFileSync(__dirname+'/../../lamp/fun/bank.json','utf8');
const BSB=c=>JSON.parse(fs.readFileSync(`${__dirname}/../../lamp/bib/BSB/${c}.json`,'utf8'));
const SEED=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now,ans:{w7:{q1:'God keeps his promises',q2:'Trust him'}},aat:{w7:{q1:'2026-10-20T10:00:00Z',q2:'2026-10-20T10:05:00Z'}}});
  S.set('gm/u_a',{joined:'2026-01-02',seen:now,ans:{w7:{q1:'He is faithful'},w8:{q1:'Pray more'},w3:{q1:'Old one'}},aat:{w7:{q1:'2026-10-21T10:00:00Z'},w8:{q1:'2026-10-28T10:00:00Z'},w3:{q1:'2025-11-02T10:00:00Z'}},
    pr:{p1:{t:'My mother in hospital',at:'2026-03-02T10:00:00Z',ans:'2026-05-01T10:00:00Z',an:'She is home'},p0:{t:'New job',at:'2025-12-20T10:00:00Z',ans:'2026-01-10T10:00:00Z'}},pz:{'u_b:p2':'2026-06-20T10:00:00Z'},praying:{'u_b:p2':true}});
  S.set('gm/u_b',{joined:'2026-01-03',seen:now,ans:{w7:{q3:'Live it out',q4:''}},aat:{w7:{q3:'2026-10-22T10:00:00Z',q4:'2026-10-22T10:00:00Z'}},pr:{p2:{t:'Exams',at:'2026-06-01T10:00:00Z',ans:'2026-06-19T10:00:00Z',an:'Passed'}}});
  S.set('gm/u_c',{joined:'2026-01-04',seen:now,pr:{p9:{t:'Hidden',at:'2026-04-01T10:00:00Z',anon:true},p8:{t:'Private',at:'2025-02-01T10:00:00Z',anon:true}}})};
const SEED1=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now,ans:{w7:{q1:'Alone'}},aat:{w7:{q1:'2026-10-20T10:00:00Z'}}})};
const ST={done:{1:'2026-12-10T08:00:00+02:00'},settings:{onboarded:true,welcomed:true,intro:false,hsTip:1}};
const open=async(o)=>{const ctx=await b.newContext({viewport:{width:o.w,height:o.h},colorScheme:o.cs,hasTouch:o.w<800,reducedMotion:o.rm||'reduce',locale:'en-GB',timezoneId:'Africa/Johannesburg',serviceWorkers:'block'});
  await ctx.route('**/lamp.html',async r=>{const res=await r.fetch();let t=await res.text();t='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+t;r.fulfill({response:res,body:t,headers:{...res.headers(),'content-type':'text/html'}})});
  await ctx.addInitScript(t=>{const D=Date,off=t-D.now();class FD extends D{constructor(...a){if(!a.length)super(D.now()+off);else super(...a)}static now(){return D.now()+off}};window.Date=FD},new Date(o.now||NOW).getTime());
  await ctx.addInitScript(st=>{if(!localStorage.getItem('lamp-state-v1'))localStorage.setItem('lamp-state-v1',JSON.stringify(st))},o.st||ST);
  await ctx.addInitScript(()=>{Object.defineProperty(navigator,'canShare',{value:()=>true,configurable:true});Object.defineProperty(navigator,'share',{value:async o=>{window.__sh=o.text;if(o.files){const f=o.files[0];window.__pic=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r({name:f.name,type:f.type,size:f.size,url:fr.result});fr.readAsDataURL(f)})}},configurable:true})});
  await ctx.addInitScript(MOCK);await ctx.addInitScript(o.seed||SEED);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(base+(o.hash||''));await p.waitForTimeout(2000);return {ctx,p,errs}};
const txt=(p,s)=>p.evaluate(s=>document.querySelector(s)?.innerText.replace(/\n/g,' | ')||'',s);
const axe=(p,sel)=>p.evaluate(AXE+`;(async()=>{document.documentElement.lang="en";const x=await axe.run(document.querySelector(${JSON.stringify(sel)}),{resultTypes:["violations"]});return x.violations.filter(v=>["serious","critical"].includes(v.impact)).map(v=>v.id+":"+v.nodes.map(n=>n.target+" "+n.failureSummary.slice(-90)).join(";"))})()`);
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s101/${n}.png`})};
const POLL={id:'p1',q:'Which day suits you for our year-end braai?',o:['Friday','Saturday','Sunday after church'],end:'2026-12-20',at:'2026-12-13T10:00:00Z'};
const SEEDP=(poll)=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now,poll});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now});S.set('gm/u_a',{joined:'2026-01-02',seen:now,pv:{p1:0}});S.set('gm/u_b',{joined:'2026-01-03',seen:now,pv:{p1:1,p0:2}});S.set('gm/u_c',{joined:'2026-01-04',seen:now,pv:{p1:1}})};
const seedWith=poll=>new Function(`(${SEEDP.toString()})(${JSON.stringify(poll)})`);
const toG=async p=>{await p.evaluate(()=>setView('group'));await p.waitForTimeout(1500)};
const counts=p=>p.evaluate(()=>[...document.querySelectorAll('#gPoll .po-n')].map(n=>+n.firstChild.textContent));
const pressed=p=>p.evaluate(()=>[...document.querySelectorAll('#gPoll [data-po]')].map(b=>b.getAttribute('aria-pressed')==='true'));
const store=(p,k)=>p.evaluate(k=>window.__mock.store.get(k),k);

// 1. accuracy: the 62 wisdom questions
{const Q=BANK.q.filter(x=>x.c==='wisdom');const bad=[];for(const x of Q){const [bk,c,v]=x.ref.split('.');if(!(BSB(bk)[c-1]||[])[v-1])bad.push(x.ref)}
 ok(Q.length===62&&!bad.length,'wisdom: all 62 refs are real BSB verses '+bad);
 const n=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'");
 ok(n(BSB('PRO')[5][6]).includes('without a commander, without an overseer or ruler')&&n(BSB('PRO')[5][7]).includes('gathers its food at harvest')&&Q[3].f.includes('commander, overseer or ruler'),'the ant: Proverbs 6:7–8 words');
 ok(n(BSB('ECC')[11][0]).includes('days of adversity')&&Q[15].f.includes('adversity'),'Ecclesiastes 12:1: adversity');
 ok(n(BSB('PSA')[50][0]).includes('when nathan the prophet came to him')&&/title/.test(Q[22].f),'Psalm 51: linked to Nathan through its title');
 ok(n(BSB('PSA')[138][12]).includes("knit me together in my mother's womb")&&Q[20].f.includes('knit him together'),'Psalm 139:13 words');
 ok(n(BSB('MIC')[6][17]).includes('who pardons iniquity')&&n(BSB('2CO')[8][5]).includes('sows generously will also reap generously')&&n(BSB('1JN')[0][7]).includes('we deceive ourselves'),'new explanations quote Micah 7:18, 2 Corinthians 9:6, 1 John 1:8');
 ok(Q.every(x=>x.f&&x.f.length>8),'every wisdom question now has an explanation');
 ok(Q.every(x=>x.a.length===4&&new Set(x.a).size===4),'each question has 4 different choices');
 ok(JSON.stringify(BANK)===JSON.stringify(JSON.parse(BANK2)),'source and deployed banks are the same')}

// 2. answering a poll on 4 sizes
for(const [w,h,cs,rm] of [[390,844,'light','no-preference'],[390,844,'dark'],[1440,900,'light'],[1440,900,'dark','no-preference']]){const tag=`${w}-${cs}`,dev=w<800?'phone':'desk';
 const {ctx,p,errs}=await open({w,h,cs,rm,seed:seedWith(POLL)});await toG(p);
 const t0=await txt(p,'#gPoll');ok(/Group poll/i.test(t0)&&t0.includes('Which day suits you for our year-end braai?'),tag+' the poll shows on the Group page');
 ok(JSON.stringify(await counts(p))==='[1,2,0]'&&(await pressed(p)).every(x=>!x),tag+' counts 1, 2, 0 and nothing chosen by me');
 ok(/3 of 4 people have answered · closes Sun 20 December\. Tap an answer to choose it\./.test(await txt(p,'#gPoll .po-sub')),tag+' "3 of 4 people have answered · closes …" '+await txt(p,'#gPoll .po-sub'));
 const sz=await p.evaluate(()=>[...document.querySelectorAll('#gPoll [data-po]')].map(b=>{const r=b.getBoundingClientRect();return [Math.round(r.height),r.left>=0,r.right<=innerWidth+.5]}));ok(sz.every(x=>x[0]>=44&&x[1]&&x[2]),tag+' answers are 44 px or more and fit '+JSON.stringify(sz));
 const sr=await p.evaluate(()=>document.querySelector('#gPoll [data-po="1"] .po-n').textContent);ok(/2 answers: Pieter du Toit, Lerato Khumalo/.test(sr),tag+' screen readers hear who chose Saturday: '+sr);
 await p.evaluate(()=>document.querySelector('#gPoll').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-1-poll`);
 const ax=await axe(p,'#gPoll');ok(!ax.length,tag+' axe: poll '+ax);
 if(w<800)await p.tap('#gPoll [data-po="0"]');else{await p.focus('#gPoll [data-po="0"]');await p.keyboard.press('Enter')}
 await p.waitForTimeout(1200);
 ok(JSON.stringify(await counts(p))==='[2,2,0]'&&(await pressed(p))[0]&&await p.evaluate(()=>document.activeElement?.dataset.po==='0'),tag+' choosing Friday: 2, 2, 0, pressed, focus stays');
 ok((await store(p,'gm/u_me'))?.pv?.p1===0,tag+' my answer is saved on my group doc');
 if(rm)ok(await p.evaluate(()=>document.querySelector('#gPoll [data-po="0"]').classList.contains('po-pop')),tag+' the tick pops');
 await shot(p,`${dev}-${cs}-2-voted`);
 await p.click('#gPoll [data-po="2"]');await p.waitForTimeout(1000);ok(JSON.stringify(await counts(p))==='[1,2,1]'&&(await store(p,'gm/u_me')).pv.p1===2,tag+' changing to Sunday moves my answer');
 await p.click('#gPoll [data-po="2"]');await p.waitForTimeout(1000);ok(JSON.stringify(await counts(p))==='[1,2,0]'&&(await store(p,'gm/u_me')).pv.p1===null&&/take it back|choose it/.test(await txt(p,'#gPoll .po-sub')),tag+' tapping it again takes it back');
 ok(!errs.length,tag+' no page errors '+errs.join(' | '));await ctx.close()}

// 3. the leader asks a new poll
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',seed:seedWith(null)});await toG(p);
 ok(!(await txt(p,'#gPoll')),'no poll, no card');
 await p.click('#gLead');await p.waitForTimeout(700);
 await p.evaluate(()=>document.querySelector('.pof').scrollIntoView({block:'center'}));await shot(p,'phone-light-3-leader-form');
 const axl=await axe(p,'.pof');ok(!axl.length,'axe: leader poll form '+axl);
 await p.click('#poGo');await p.waitForTimeout(400);ok(/Write the question first/.test(await txt(p,'.toast')),'empty question is refused');
 await p.fill('#poQi','Who can bring a salad?');await p.fill('[data-poi="0"]','Me');await p.click('#poGo');await p.waitForTimeout(400);ok(/at least two answers/.test(await txt(p,'.toast')),'one answer is refused');
 await p.fill('[data-poi="1"]','me');await p.click('#poGo');await p.waitForTimeout(400);ok(/Two answers are the same/.test(await txt(p,'.toast')),'duplicate answers are refused');
 await p.fill('[data-poi="1"]','Not this time');await p.click('#poGo');await p.waitForTimeout(1500);
 const m=await store(p,'group/meta');ok(m.poll&&m.poll.q==='Who can bring a salad?'&&JSON.stringify(m.poll.o)==='["Me","Not this time"]'&&m.poll.end==='2026-12-20'&&/^p/.test(m.poll.id)&&m.week==='w7',' the poll is saved for everyone (closes in 6 days), the rest of the meta kept');
 ok((await txt(p,'#gPoll')).includes('Who can bring a salad?')&&JSON.stringify(await counts(p))==='[0,0]','the new poll shows with no answers');
 // old votes for another poll id don't count
 await p.click('#gLead');await p.waitForTimeout(700);ok(/Asking now: “Who can bring a salad\?”/.test(await txt(p,'.pof')),'leader tools say which poll is running');
 await p.click('#poEnd');await p.waitForTimeout(200);ok((await txt(p,'#poEnd'))==='Tap again to end it','ending needs a second tap');await p.click('#poEnd');await p.waitForTimeout(1500);
 ok((await store(p,'group/meta')).poll.end==='2026-12-13'&&/Group poll · closed/i.test(await txt(p,'#gPoll'))&&await p.evaluate(()=>[...document.querySelectorAll('#gPoll [data-po]')].every(b=>b.disabled)),'ended: closed, answers locked');
 await shot(p,'phone-light-4-closed');
 ok(!errs.length,'leader: no page errors '+errs.join(' | '));await ctx.close()}

// 4. closed more than 3 days ago: gone; read-only members see results only
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',seed:seedWith({...POLL,end:'2026-12-10'})});await toG(p);ok(!(await txt(p,'#gPoll')),'a poll that closed over 3 days ago is gone');await ctx.close()}
{const {ctx,p,errs}=await open({w:390,h:844,cs:'dark',seed:seedWith(POLL)});await toG(p);await p.evaluate(()=>{G.ro=true;document.querySelector('#gPoll').dataset.sig='';paintPoll()});
 ok(await p.evaluate(()=>[...document.querySelectorAll('#gPoll [data-po]')].every(b=>b.disabled))&&/needs edit access/.test(await txt(p,'#gPoll .po-sub')),'read-only: results only, with a note');
 ok(!errs.length,'read-only: no page errors');await ctx.close()}

// 5. skip link and reduced transparency
for(const [w,cs] of [[1440,'light'],[390,'dark']]){const {ctx,p,errs}=await open({w,h:w<800?844:900,cs});
 await p.keyboard.press('Tab');const f=await p.evaluate(()=>{const a=document.activeElement,r=a.getBoundingClientRect();return [a.id,a.textContent,r.top>=0&&r.bottom<=innerHeight]});
 ok(f[0]==='skipMain'&&f[1]==='Skip to main content'&&f[2],w+' first Tab shows "Skip to main content" '+f);
 await p.waitForTimeout(300);await shot(p,`${w<800?'phone':'desk'}-${cs}-5-skiplink`);
 await p.keyboard.press('Enter');await p.waitForTimeout(300);ok(await p.evaluate(()=>document.activeElement?.matches('#view h1')),w+' Enter moves focus to the page title');
 ok(await p.evaluate(()=>{const r=document.querySelector('#skipMain').getBoundingClientRect();return r.bottom<=0}),w+' the link hides again');
 const rt=await p.evaluate(()=>{for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}for(const r of rs)if(r.conditionText&&/reduced-transparency/.test(r.conditionText))return r.cssText}return ''});
 ok(/\.topbar/.test(rt)&&/backdrop-filter: none/.test(rt)&&/\.tabbar/.test(rt),w+' reduced transparency turns off the frosted glass on the bars');
 ok(!errs.length,w+' no page errors '+errs.join(' | '));await ctx.close()}

console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASS');await b.close();process.exit(fails?1:0)})();
