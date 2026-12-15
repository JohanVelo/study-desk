const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
fs.mkdirSync(__dirname+'/s97',{recursive:true});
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
  await ctx.addInitScript(()=>{Object.defineProperty(navigator,'share',{value:t=>{window.__sh=t.text;return Promise.resolve()},configurable:true})});
  await ctx.addInitScript(MOCK);await ctx.addInitScript(o.seed||SEED);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(base+(o.hash||''));await p.waitForTimeout(2000);return {ctx,p,errs}};
const txt=(p,s)=>p.evaluate(s=>document.querySelector(s)?.innerText.replace(/\n/g,' | ')||'',s);
const axe=(p,sel)=>p.evaluate(AXE+`;(async()=>{document.documentElement.lang="en";const x=await axe.run(document.querySelector(${JSON.stringify(sel)}),{resultTypes:["violations"]});return x.violations.filter(v=>["serious","critical"].includes(v.impact)).map(v=>v.id+":"+v.nodes.map(n=>n.target+" "+n.failureSummary.slice(-90)).join(";"))})()`);
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s97/${n}.png`})};
const toG=async p=>{await p.evaluate(()=>setView('group'));await p.waitForTimeout(1500)};

// 1. accuracy: all 54 place questions
{const Q=BANK.q.filter(x=>x.c==='places');const bad=[];const n=s=>s.toLowerCase().replace(/[’‘]/g,"'");
 for(const x of Q){const [bk,c,v]=x.ref.split('.');const t=n(BSB(bk)[c-1][v-1]);
  if(x.ref==='JOS.6.20'){if(!n(BSB('JOS')[5][0]).includes('jericho'))bad.push('JOS.6.1');continue}
  if(x.a[0]==='Micah'){if(bk!=='MIC')bad.push(x.ref);continue}
  const ws=n(x.a[0]).replace(/^the /,'').split(/\s+/).filter(w=>!['and','to','of','the'].includes(w)).map(w=>w.replace(/s$/,''));for(const w of ws)if(!t.includes(w))bad.push(x.ref+' '+w)}
 ok(Q.length===54&&!bad.length,'places: all 54 answers are in their BSB verse '+bad.join(', '));
 const F=Q.map(x=>x.f).join(' ');
 ok(F.includes('Herod asks the chief priests where the Christ will be born (Matthew 2:4 to 6)')&&!F.includes('wise men ask where Christ')&&F.includes('requiring a three-day journey')&&F.includes("as Jacob said of the place (28:17)")&&Q.some(x=>x.q==="Which city's walls collapsed after Israel marched around it?")&&F.includes("'Just like clay in the potter's hand, so are you in My hand' (18:6)"),'places: the four explanations now follow the BSB');
 ok(JSON.stringify(BANK)===JSON.stringify(JSON.parse(BANK2)),'source and deployed banks are the same')}

// 2. Our year together on 4 sizes
const WANT=/Our year together/i;
for(const [w,h,cs,rm] of [[390,844,'light','no-preference'],[390,844,'dark'],[1440,900,'light'],[1440,900,'dark','no-preference']]){const tag=`${w}-${cs}`,dev=w<800?'phone':'desk';
 const {ctx,p,errs}=await open({w,h,cs,rm});await toG(p);await p.waitForTimeout(1200);
 const t=await txt(p,'#gYr');const W=await p.evaluate(()=>{const w=ALLW.find(x=>x.id==='w7');return [w.ref,w.title]});
 ok(WANT.test(t)&&/What we shared in 2026 \| so far|What we shared in 2026 so far/.test(t),tag+' card shows in December with the year '+t.slice(0,90));
 const st=await p.evaluate(()=>[...document.querySelectorAll('#gYr .mr-stats div')].map(d=>d.querySelector('b').textContent+' '+d.querySelector('span').textContent).join(', '));
 ok(st==='2 Weeks studied, 5 Answers shared, 3 Prayer requests, 3 Prayers answered',tag+' totals count only 2026 and only real answers '+st);
 ok(t.includes('3 of you took part')&&t.includes(`Your fullest week was ${W[0]}, “${W[1]}”, with 4 answers.`),tag+' who took part and the fullest week '+t);
 ok(t.includes('3 prayers were marked answered, 2 with news of how God answered, and the group praised God with them once.'),tag+' answered prayers line');
 ok(t.includes('The LORD has done great things for us; we are filled with joy.')&&t.includes('Psalm 126:3'),tag+' Psalm 126:3 in BSB words');
 const sr=await p.evaluate(()=>[...document.querySelectorAll('#gYr .advg-f .sr')].map(s=>s.textContent).join());
 ok(sr==='You,Sarah Mokoena,Pieter du Toit',tag+' faces of those who took part (not someone with only a name-hidden request), named for screen readers '+sr);
 const bh=await p.evaluate(()=>{const r=document.querySelector('#gyrShare').getBoundingClientRect();return [r.height,r.right<=innerWidth]});ok(bh[0]>=44&&bh[1],tag+' Share button is 44 px and fits '+bh);
 await p.evaluate(()=>document.querySelector('#gYr').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-1-year`);
 const ax=await axe(p,'#gYr');ok(!ax.length,tag+' axe: Our year together '+ax);
 await p.focus('#gyrShare');await p.keyboard.press('Enter');await p.waitForTimeout(300);const sh=await p.evaluate(()=>window.__sh||'');
 ok(/^Our 2026 in Lamp \(Thursday group\): 2 weeks studied together, 5 answers shared, 3 prayer requests and 3 answered prayers\./.test(sh)&&!/Sarah|Pieter|Lerato|mother|Exams|Hidden/.test(sh)&&sh.includes('Psalm 126:3'),tag+' Share our year names nobody '+sh);
 const h0=await p.evaluate(()=>document.querySelector('#gYr')._h.length);await p.evaluate(()=>paintRing());ok(await p.evaluate(()=>document.activeElement?.id==='gyrShare'),tag+' repaint keeps focus on Share');
 if(rm){// feel: months arrive one after another in Every day
  await p.evaluate(()=>{localStorage.setItem('lamp-yr-view','m');setView('path')});await p.waitForTimeout(1500);
  await p.evaluate(()=>document.querySelector('#yrCard').scrollIntoView({block:'center'}));await p.click('#yrCard [data-yrs="d"]');await p.waitForTimeout(60);
  const an=await p.evaluate(()=>document.getAnimations().filter(a=>a.id==='ydin').map(a=>a.effect.getTiming().delay));
  ok(an.length===12&&an[11]>an[0],tag+' Every day: the 12 months arrive one after another '+an.length);
  await p.waitForTimeout(900);ok(await p.evaluate(()=>document.getAnimations().filter(a=>a.id==='ydin').length===0&&getComputedStyle(document.querySelector('.yd-m')).opacity==='1'),tag+' and settle fully visible')}
 ok(!errs.length,tag+' no page errors '+errs.join(' | '));await ctx.close()}

// 3. reduced motion: no month animation
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light'});await p.evaluate(()=>{localStorage.setItem('lamp-yr-view','m');setView('path')});await p.waitForTimeout(1500);
 await p.evaluate(()=>document.querySelector('#yrCard').scrollIntoView({block:'center'}));await p.click('#yrCard [data-yrs="d"]');await p.waitForTimeout(60);
 ok(await p.evaluate(()=>document.getAnimations().filter(a=>a.id==='ydin').length===0),'reduced motion: months appear at once');ok(!errs.length,'no page errors');await ctx.close()}

// 4. when it does not show, and January
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',now:'2026-11-20T10:00:00+02:00'});await toG(p);ok(!(await txt(p,'#gYr')),'November: no year card');await ctx.close()}
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',now:'2027-01-10T10:00:00+02:00'});await toG(p);const t=await txt(p,'#gYr');
 ok(/What we shared in 2026/.test(t)&&!/so far/.test(t)&&/5\s*\|?\s*Answers shared/.test(t),'10 January: last year, without "so far" '+t.slice(0,120));await shot(p,'phone-light-2-january');ok(!errs.length,'no page errors');await ctx.close()}
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',now:'2027-01-15T10:00:00+02:00'});await toG(p);ok(!(await txt(p,'#gYr')),'15 January: gone');await ctx.close()}
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',seed:SEED1});await toG(p);ok(!(await txt(p,'#gYr')),'a group of one: no card');ok(!errs.length,'no page errors');await ctx.close()}

await b.close();console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS')})();
