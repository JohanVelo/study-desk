// v93: reading goal for the year on My path; feel: minutes in the reader; content: Who said it answer choices 81–120
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s108',{recursive:true});
const NOW='2026-11-23T07:00:00+02:00';
const BSB=c=>JSON.parse(fs.readFileSync(`${__dirname}/../../lamp/bib/BSB/${c}.json`,'utf8'));
const SEED=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now});
  S.set('gm/u_a',{joined:'2026-01-02',seen:now,rd:{'2026-11-16':true,'2026-11-17':true,'2026-11-19':true},cz:{u_me:{k:0,at:'2026-11-18T16:00:00Z'},u_b:{k:3,at:now}}});
  S.set('gm/u_b',{joined:'2026-01-03',seen:now,rd:{'2026-11-16':true},cz:{u_me:{k:5,at:'2026-11-19T05:00:00Z'}}});
  S.set('gm/u_c',{joined:'2026-01-04',seen:now,cz:{u_me:{k:2,at:'2026-11-10T06:00:00Z'}}})};
const ST={done:{1:'2026-11-17T08:00:00+02:00'},settings:{onboarded:true,welcomed:true,intro:false,hsTip:1}};
const open=async(o)=>{const ctx=await b.newContext({viewport:{width:o.w,height:o.h},colorScheme:o.cs,hasTouch:o.w<800,reducedMotion:o.rm||'reduce',locale:'en-GB',timezoneId:'Africa/Johannesburg',serviceWorkers:'block'});
  await ctx.route('**/lamp.html',async r=>{const res=await r.fetch();let t=await res.text();t='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+t;r.fulfill({response:res,body:t,headers:{...res.headers(),'content-type':'text/html'}})});
  await ctx.addInitScript(t=>{const D=Date,off=t-D.now();class FD extends D{constructor(...a){if(!a.length)super(D.now()+off);else super(...a)}static now(){return D.now()+off}};window.Date=FD},new Date(o.now||NOW).getTime());
  if(o.block)await ctx.route('**/bib/**',r=>r.abort());
  await ctx.addInitScript(st=>{if(!localStorage.getItem('lamp-state-v1'))localStorage.setItem('lamp-state-v1',JSON.stringify(st))},o.st||ST);
  await ctx.addInitScript(MOCK);await ctx.addInitScript(o.seed||SEED);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(base+(o.hash||''));await p.waitForTimeout(2000);return {ctx,p,errs}};
const txt=(p,s)=>p.evaluate(s=>document.querySelector(s)?.innerText.replace(/\n/g,' | ')||'',s);
const axe=(p,sel)=>p.evaluate(AXE+`;(async()=>{document.documentElement.lang="en";const x=await axe.run(document.querySelector(${JSON.stringify(sel)}),{resultTypes:["violations"]});return x.violations.filter(v=>["serious","critical"].includes(v.impact)).map(v=>v.id+":"+v.nodes.map(n=>n.target+" "+n.failureSummary.slice(-90)).join(";"))})()`);
const store=(p,k)=>p.evaluate(k=>window.__mock.store.get(k),k);
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s108/${n}.png`})};
const D7='2026-12-07T07:00:00+02:00';
const nz=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d"]/g,'').replace(/\s+/g,' ');
const BANK=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8'));
const vt=r=>{const [b,c,v]=r.split('.');return (BSB(b)[c-1]||[])[v-1]||''};
// state: 60 path days and 5 ticked chapters in 2026, one of each in 2025 (not counted)
const mkST=(extra)=>{const done={};for(let d=1;d<=60;d++)done[d]=new Date(Date.UTC(2026,0,1+d*4,6)).toISOString();done[61]='2025-12-20T08:00:00Z';
  const rc={'ISA.1':{u:'2026-03-01T08:00:00Z'},'ISA.2':{u:'2026-03-02T08:00:00Z'},'ISA.3':{u:'2026-04-01T08:00:00Z'},'JOB.1':{u:'2026-05-01T08:00:00Z'},'JOB.2':{u:'2026-06-01T08:00:00Z'},'JOB.3':{u:'2025-06-01T08:00:00Z'},'JOB.4':null};
  return {done,rc,settings:{onboarded:true,welcomed:true,intro:false,hsTip:1,...(extra||{})}}};
const lsRG=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('lamp-state-v1')).settings.rg||{});
const path=async p=>{await p.evaluate(()=>setView('path'));await p.waitForTimeout(600)};
const h44=(p,sel)=>p.evaluate(s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent).map(e=>Math.round(e.getBoundingClientRect().height)).filter(h=>h<44),sel);

// ---------- A. content: Who said it 81–120 ----------
{const S=BANK.said;ok(S.length===120,'120 Who said it quotes');
  const bad=S.slice(80,120).filter(x=>!nz(vt(x.ref)).includes(nz(x.s).replace(/[.!?]$/,''))).map(x=>x.ref);ok(!bad.length,'81–120: every quote is in its BSB verse '+bad.join(','));
  const dupe=S.slice(80,120).filter(x=>x.alt.includes(x.who)||new Set(x.alt).size!==3).length;ok(!dupe,'81–120: three different wrong choices, none is the speaker');
  const gone=(i,names)=>names.every(n=>!S[i-1].alt.includes(n));
  ok(gone(87,['Peter','Nathanael']),'87 Martha’s confession no longer offers Peter (Matthew 16:16) or Nathanael (John 1:49)');
  ok(gone(91,['Peter']),'91 “I have seen the Lord!” no longer offers Peter (the disciples say it in John 20:25)');
  ok(gone(93,['Martha']),'93 Peter’s confession no longer offers Martha (John 11:27)');
  ok(gone(106,['Thomas','John','Judas']),'106 “Even if I have to die…” offers no disciple (Matthew 26:35: all the others said the same)');
  ok(/all the other disciples said the same/i.test(vt('MAT.26.35'))&&/We have seen the Lord/.test(vt('JHN.20.25'))&&/the Christ, the Son of God/.test(vt('JHN.11.27')),'the BSB verses behind the swaps say so');
  ok(S[86].alt.join()==='Mary Magdalene,Joanna,Lydia'&&S[105].alt.join()==='Nicodemus,Joseph of Arimathea,Lazarus','new choices in place');}

// ---------- B. the goal card at four sizes ----------
for(const [w,h,cs,tag] of [[390,844,'light','phone-light'],[390,844,'dark','phone-dark'],[1440,900,'light','desk-light'],[1440,900,'dark','desk-dark']]){
  const {ctx,p,errs}=await open({w,h,cs,st:mkST()});
  await path(p);
  ok(/set a reading goal for 2026/i.test(await txt(p,'#rgCard')),tag+' empty card offers a goal for 2026');
  ok((await p.evaluate(()=>rgRead(2026)))===65,tag+' counts 60 path days + 5 ticked chapters in 2026, not 2025 or unticked');
  ok(!(await h44(p,'#rgCard button')).length,tag+' card buttons 44 px');
  if(tag==='phone-light'||tag==='desk-dark')await shot(p,tag+'-1-empty');
  await p.click('#rgCard [data-rg]');await p.waitForTimeout(500);
  ok(!!(await p.$('#rgS')),tag+' sheet opens');ok((await p.getAttribute('#rgGo','aria-disabled'))==='true',tag+' Save waits for a pick');
  ok(!(await h44(p,'#rgS button, #rgS input')).length,tag+' sheet targets 44 px');
  let ax=await axe(p,'#scrim');ok(!ax.length,tag+' axe sheet '+ax.join(' | '));
  await p.click('[data-rgo="104"]');await p.waitForTimeout(150);
  ok((await p.getAttribute('[data-rgo="104"]','aria-pressed'))==='true'&&/set my goal: 104 chapters in 2026/i.test(await p.textContent('#rgGo')),tag+' picking Two a week fills the button');
  if(tag==='phone-light'||tag==='desk-dark'||tag==='phone-dark')await shot(p,tag+'-2-sheet');
  await p.click('#rgGo');await p.waitForTimeout(700);
  ok(!(await p.$('#scrim')),tag+' sheet closes');
  const c=await txt(p,'#rgCard');ok(/65 of 104 chapters/i.test(c)&&/28 chapters behind/i.test(c)&&/a week from now reaches it by 31 December/i.test(c),tag+' card: 65 of 104, 28 behind pace: '+c.slice(0,160));
  ok((await lsRG(p))[2026]?.n===104,tag+' saved in settings.rg');
  ok(await p.evaluate(()=>document.activeElement?.closest?.('#rgCard')!=null),tag+' focus lands in the card');
  ax=await axe(p,'#rgCard');ok(!ax.length,tag+' axe card '+ax.join(' | '));
  ok(!(await h44(p,'#rgCard button')).length,tag+' card buttons 44 px (with goal)');
  await shot(p,tag+'-3-card');
  ok(!errs.length,tag+' no errors '+errs.join('|'));await ctx.close()}

// ---------- C. pace wording, own number, remove, won ----------
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',st:mkST()});
  const pace=n=>p.evaluate(n=>{state.settings.rg={2026:{n,at:'x'}};const P=rgPace(2026);return P.k+'|'+(P.d||'')+'|'+rgPaceTxt(P).replace(/<[^>]+>/g,'')},n);
  {const r=await pace(66);ok(/^ahead\|5\|5 chapters ahead of pace\. About 1 chapter a week keeps you there/.test(r),'66 a year: 5 chapters ahead, 1 chapter a week '+r)}
  ok(/^ahead\|2\|2 chapters ahead/.test(await pace(70)),'70: 2 chapters ahead');
  ok(/^on\|\|Right on pace/.test(await pace(73)),'73: right on pace');
  ok(/^behind\|\d+\|\d+ chapters behind/.test(await pace(365)),'365: behind');
  ok(/^won\|\|Goal reached\. You've read 65 chapters/.test(await pace(60)),'60: goal reached');
  ok(await p.evaluate(()=>{const a=new Date(2026,0,1),z=new Date(2027,0,1),f=(new Date()-a)/(z-a);const g=Math.round(65/f+0.3);state.settings.rg={2026:{n:g,at:'x'}};const P=rgPace(2026);return P.k==='on'||P.k==='ahead'&&P.d===0}),'a goal whose pace is within one chapter reads as on pace');
  await p.evaluate(()=>{state.settings.rg={};render()});await path(p);
  await p.click('#rgCard [data-rg]');await p.waitForTimeout(400);
  await p.fill('#rgOwn','0');await p.waitForTimeout(100);
  ok(/whole number from 1 to 1,189/.test(await p.textContent('#rgErr'))&&(await p.getAttribute('#rgOwn','aria-invalid'))==='true'&&(await p.getAttribute('#rgGo','aria-disabled'))==='true','own number 0 is refused with a reason');
  await p.fill('#rgOwn','1200');await p.waitForTimeout(100);ok(/1,189/.test(await p.textContent('#rgErr')),'1,200 refused');
  await p.fill('#rgOwn','12.5');await p.waitForTimeout(100);ok((await p.getAttribute('#rgGo','aria-disabled'))==='true','12.5 refused');
  await p.click('#rgGo',{force:true});await p.waitForTimeout(300);ok(!!(await p.$('#rgS'))&&/whole number/.test(await txt(p,'.toast')),'Save with a bad number keeps the sheet and says why');
  await p.fill('#rgOwn','150');await p.waitForTimeout(100);
  ok((await p.textContent('#rgErr'))===''&&/150 chapters in 2026/.test(await p.textContent('#rgGo'))&&(await p.$$eval('[data-rgo][aria-pressed="true"]',e=>e.length))===0,'150 accepted, no preset pressed');
  await p.press('#rgOwn','Enter');await p.waitForTimeout(600);
  ok(!(await p.$('#scrim'))&&(await lsRG(p))[2026]?.n===150,'Enter saves 150');
  await p.click('#rgCard [data-rg]');await p.waitForTimeout(400);
  ok((await p.inputValue('#rgOwn'))==='150','reopening keeps your own number');
  await p.click('[data-rgo="52"]');await p.waitForTimeout(100);ok((await p.inputValue('#rgOwn'))===''&&(await p.textContent('#rgErr'))==='','a preset clears your own number');
  await p.click('#rgDel');await p.waitForTimeout(150);ok(/tap again/i.test(await p.textContent('#rgDel'))&&!!(await p.$('#rgS')),'Remove asks for a second tap');
  await p.click('#rgDel');await p.waitForTimeout(600);
  ok(!(await p.$('#scrim'))&&(await lsRG(p))[2026]===null&&/set a reading goal for 2026/i.test(await txt(p,'#rgCard')),'second tap removes the goal (null, so it syncs)');
  // won
  await p.click('#rgCard [data-rg]');await p.waitForTimeout(400);await p.fill('#rgOwn','60');await p.click('#rgGo');await p.waitForTimeout(1400);
  ok(await p.evaluate(()=>document.querySelector('#rgCard').classList.contains('won'))&&/goal reached/i.test(await txt(p,'#rgCard')),'60 with 65 read: won');
  ok(/You reached your reading goal for 2026/.test(await txt(p,'.toast')),'won toast');
  ok((await p.evaluate(()=>localStorage.getItem('lamp-goal-won-2026')))==='1','won remembered on this device');
  await shot(p,'phone-light-4-won');
  await p.evaluate(()=>{document.querySelector('.toast')?.remove();setView('today')});await p.waitForTimeout(300);await path(p);await p.waitForTimeout(900);
  ok(!/You reached your reading goal/.test(await txt(p,'.toast')),'no second celebration');
  ok(/Reading goal: 65 of 60 chapters/.test(await p.evaluate(()=>yearText(yearData(2026)))),'Share my year mentions the goal');
  // synced to the server doc
  await p.waitForTimeout(1500);const doc=await store(p,'data/users/u_me/progress');ok(doc?.settings?.rg?.[2026]?.n===60,'goal reaches the account '+JSON.stringify(doc?.settings?.rg||null));
  ok(!errs.length,'C no errors '+errs.join('|'));await ctx.close()}

// ---------- D. late December: next year's goal ----------
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',st:mkST(),now:'2026-12-27T09:00:00+02:00'});
  await path(p);ok(/set a reading goal for 2027/i.test(await txt(p,'#rgCard')),'27 Dec with no goal: offers 2027');
  await p.click('#rgCard [data-rg]');await p.waitForTimeout(400);await p.click('[data-rgo="104"]');await p.click('#rgGo');await p.waitForTimeout(700);
  const c=await txt(p,'#rgCard');ok(/0 of 104/.test(c)&&/Starts on 1 January\. That's about 2 chapters a week/.test(c),'2027 goal: starts on 1 January, about 2 a week: '+c.slice(0,140));
  await shot(p,'phone-light-5-next');
  await p.evaluate(()=>{state.settings.rg={2026:{n:52,at:'x'}};render()});await path(p);
  let t=await txt(p,'#rgCard');ok(/65 of 52/.test(t)&&/Ready for 2027\?/.test(t),'with a 2026 goal: this year plus Ready for 2027?');
  await p.click('#rgCard [data-rg="2027"]');await p.waitForTimeout(400);ok(/How many chapters in 2027/.test(await txt(p,'#rgS')),'opens the 2027 sheet');
  await p.click('[data-rgo="260"]');await p.click('#rgGo');await p.waitForTimeout(700);
  t=await txt(p,'#rgCard');ok(/Your goal for 2027: 260 chapters/.test(t)&&/65 of 52/.test(t),'shows next year’s goal under this year: '+t.slice(-80));
  ok(!(await h44(p,'#rgCard button')).length,'late-December buttons 44 px');
  await shot(p,'phone-light-6-both');
  const ax=await axe(p,'#rgCard');ok(!ax.length,'axe late card '+ax.join(' | '));
  ok(!errs.length,'D no errors '+errs.join('|'));await ctx.close()}

// ---------- E. motion ----------
for(const rm of ['no-preference','reduce']){const {ctx,p,errs}=await open({w:390,h:844,cs:'light',st:mkST({rg:{2026:{n:104,at:'x'}}}),rm});
  await p.evaluate(()=>setView('path'));await p.waitForTimeout(120);
  const a=await p.evaluate(()=>({anim:document.querySelector('#rgCard .goal-p').getAnimations().length,n:document.querySelector('#rgCard .goal-n b').textContent}));
  if(rm==='reduce')ok(a.anim===0&&a.n==='65','reduced motion: ring and number still, 65 at once');
  else ok(a.anim>0&&+a.n<65,'motion: ring draws in and the number counts up ('+a.n+')');
  await p.waitForTimeout(1300);ok((await p.textContent('#rgCard .goal-n b'))==='65',rm+' ends on 65');
  ok(!errs.length,rm+' no errors '+errs.join('|'));await ctx.close()}

// ---------- F. feel: minutes in the reader ----------
for(const [w,h,cs,tag] of [[390,844,'light','phone-light'],[1440,900,'dark','desk-dark']]){
  const {ctx,p,errs}=await open({w,h,cs,rm:'no-preference'});
  await p.evaluate(()=>openPassage(PLAN[0]));await p.waitForTimeout(1800);
  const info=await p.evaluate(()=>({t:document.querySelector('#rMins')?.textContent,hid:document.querySelector('#rMins')?.hidden,w:R.words,rt:document.querySelector('.rbar .rt').textContent,ref:refName(PLAN[0])}));
  ok(!info.hid&&info.t===`About ${Math.max(1,Math.round(info.w/200))} min read`,tag+' "'+info.t+'" for '+info.w+' words');
  ok(info.rt===info.ref,tag+' reader title unchanged ('+info.rt+')');
  ok(!(await p.evaluate(()=>document.querySelector('#rMin').classList.contains('on'))),tag+' pill hidden before scrolling');
  await p.evaluate(()=>{const s=document.querySelector('#rScroll');s.scrollTop=(s.scrollHeight-s.clientHeight)*.4;s.dispatchEvent(new Event('scroll'))});await p.waitForTimeout(350);
  const m=await p.evaluate(()=>({on:document.querySelector('#rMin').classList.contains('on'),t:document.querySelector('#rMin').textContent,op:getComputedStyle(document.querySelector('#rMin')).opacity}));
  ok(m.on&&/^(\d+ min left|Under a minute left)$/.test(m.t),tag+' while scrolling: '+m.t);
  ok(await p.evaluate(()=>document.querySelector('#rMin').getAttribute('aria-hidden')==='true'),tag+' pill hidden from screen readers (the heading line says it)');
  await shot(p,tag+'-7-reader');
  await p.waitForTimeout(1700);ok(!(await p.evaluate(()=>document.querySelector('#rMin').classList.contains('on'))),tag+' pill fades after a pause');
  await p.evaluate(()=>{const s=document.querySelector('#rScroll');s.scrollTop=s.scrollHeight;s.dispatchEvent(new Event('scroll'))});await p.waitForTimeout(300);
  ok((await p.textContent('#rMin'))==='End of chapter',tag+' at the end: End of chapter');
  const ax=await axe(p,'.reader');ok(!ax.length,tag+' axe reader '+ax.join(' | '));
  ok(!errs.length,tag+' no errors '+errs.join('|'));await ctx.close()}

await b.close();console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS');process.exit(fails?1:0)})();
