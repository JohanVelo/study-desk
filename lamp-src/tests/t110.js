// v95: our reading goal on the Group page; feel: light/dark switch spreads in a circle; content: quiz explanations 81-160 checked
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s110',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s110/${n}.png`})};
const D7='2026-12-07T07:00:00+02:00';
const nz=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d"]/g,'').replace(/\s+/g,' ');
const BANK=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8'));
const toG=async p=>{await p.evaluate(()=>setView('group'));await p.waitForTimeout(1500)};
const gTxt=p=>txt(p,'#gGoal');
const SEEDN=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now});S.set('gm/u_a',{joined:'2026-01-02',seen:now});S.set('gm/u_b',{joined:'2026-01-03',seen:now});S.set('gm/u_c',{joined:'2026-01-04',seen:now})};
const SEEDG=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now});S.set('gm/u_a',{joined:'2026-01-02',seen:now,rg:{'2026':{n:104,r:90}}});
  S.set('gm/u_b',{joined:'2026-01-03',seen:now,rg:{'2026':{n:52,r:60}}});S.set('gm/u_c',{joined:'2026-01-04',seen:now,rg:{'2025':{n:300,r:10}}})};
const done10={};for(let i=1;i<=10;i++)done10[i]=`2026-0${1+(i%9)}-1${i%9}T08:00:00+02:00`;
const STG={done:done10,settings:{onboarded:true,welcomed:true,intro:false,hsTip:1,rg:{'2026':{n:52,at:'2026-01-01T00:00:00Z'}}}};
// content
{const q=BANK.q;ok(q.slice(80,160).every(x=>typeof x.f==='string'&&x.f.length>10),'content: explanations 81-160 present');
 const v=r=>{const [b,c,x]=r.split('.');return nz(BSB(b)[c-1][x-1])};
 ok(v('LUK.24.13').includes('about seven miles')&&/seven miles/.test(q[98].f),'Emmaus: about seven miles (Luke 24:13)');
 ok(v('JOS.10.13').includes('about a full day')&&/full day/.test(q[124].f),'Joshua 10:13: about a full day');
 ok(v('NUM.34.11').includes('sea of chinnereth')&&/Chinnereth/.test(q[97].f),'Sea of Chinnereth is in the BSB');
 ok(v('2KI.6.5').includes('it was borrowed')&&v('EST.8.2').includes('estate of haman')&&v('1KI.18.34').includes('a third time'),'borrowed axe, Haman\'s estate, water three times')}
// 1. invite when nobody has a goal
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',seed:SEEDN});await toG(p);
 const t=await gTxt(p);ok(/Our reading goal · 2026/i.test(t)&&/Read together in 2026/.test(t)&&/Set my goal for 2026/.test(t),'invite when nobody has a goal '+t.slice(0,140));
 await p.evaluate(()=>document.querySelector('#gGoal').scrollIntoView({block:'center'}));await shot(p,'phone-light-0-invite');
 const ax=await axe(p,'#gGoal');ok(!ax.length,'axe invite '+ax);
 await p.click('#gGoal [data-rg]');await p.waitForSelector('#rgS');await p.click('#rgS [data-rgo="104"]');await p.click('#rgGo');await p.waitForTimeout(1600);
 const t2=await gTxt(p),me=await store(p,'gm/u_me');ok(/1 of 104 chapters together/.test(t2)&&me.rg&&me.rg['2026']&&me.rg['2026'].n===104&&me.rg['2026'].r===1,'setting a goal from the card adds it and shares two numbers '+JSON.stringify(me.rg)+' '+t2.slice(0,120));
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
// 2. totals, rows, sharing, pace on 4 sizes
for(const [w,h,cs] of [[390,844,'light'],[390,844,'dark'],[1440,900,'light'],[1440,900,'dark']]){const tag=`${w}-${cs}`,dev=w<800?'phone':'desk';
 const {ctx,p,errs}=await open({w,h,cs,seed:SEEDG,st:STG,rm:'no-preference'});await toG(p);await p.waitForTimeout(900);
 const t=await gTxt(p);
 // me 10/52, a 90/104, b 60/52 (counts 52), c last year only
 ok(/152 of 208 chapters together/.test(t),tag+' total: capped reads 10+90+52 of 52+104+52 '+t.slice(0,160));
 const rows=await p.evaluate(()=>[...document.querySelectorAll('#gGoal .gg-list li')].map(li=>li.querySelector('b').textContent+':'+li.lastElementChild.previousElementSibling.textContent+(li.classList.contains('won')?'*':'')+(li.classList.contains('me')?'!':'')));
 ok(rows.length===3&&/:60 of 52 chapters\*$/.test(rows[0])&&/You:10 of 52 chapters!$/.test(rows[2]),tag+' rows: most on track first, reached marked, me last '+rows);
 const a=new Date(2026,0,1),z=new Date(2027,0,1),now=new Date('2026-11-23T07:00:00+02:00'),d=152-208*((now-a)/(z-a));
 ok(new RegExp(d>=1?`${Math.floor(d)} chapters? ahead`:d>-1?'right on pace':`${Math.ceil(-d)} chapters? behind`).test(t),tag+' group pace '+d.toFixed(1));
 if(w===390&&cs==='light'){await p.waitForTimeout(1200);const me=await store(p,'gm/u_me');ok(me.rg&&me.rg['2026']&&me.rg['2026'].n===52&&me.rg['2026'].r===10,'my two numbers are shared '+JSON.stringify(me.rg))}
 ok(await p.evaluate(()=>[...document.querySelectorAll('#gGoal button')].every(b=>b.getBoundingClientRect().height>=44)),tag+' buttons 44 px');
 const ov=await p.evaluate(()=>{const c=document.querySelector('#gGoal .card').getBoundingClientRect();return [...document.querySelectorAll('#gGoal .card *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>c.right+1||r.left<c.left-1)}).length});ok(ov===0,tag+' nothing sticks out of the card');
 await p.evaluate(()=>document.querySelector('#gGoal').scrollIntoView({block:'center'}));await p.waitForTimeout(1300);await shot(p,`${dev}-${cs}-1-goal`);
 const ax=await axe(p,'#gGoal');ok(!ax.length,tag+' axe '+ax);
 ok(!errs.length,tag+' no page errors '+errs);await ctx.close()}
// 3. private reading days: mine is taken back and not counted
{const st={...STG,settings:{...STG.settings,shareRead:false}};const seed=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now,rg:{'2026':{n:52,r:5}}});S.set('gm/u_a',{joined:'2026-01-02',seen:now,rg:{'2026':{n:104,r:90}}});S.set('gm/u_b',{joined:'2026-01-03',seen:now})};
 const {ctx,p,errs}=await open({w:390,h:844,cs:'light',seed,st});await toG(p);await p.waitForTimeout(1500);
 const t=await gTxt(p),me=await store(p,'gm/u_me');ok(/90 of 104 chapters together/.test(t)&&/reading days are private/.test(t)&&!(me.rg&&me.rg['2026']),'private: not counted, note shown, shared numbers removed '+JSON.stringify(me.rg));
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
// 4. late December shows next year; everyone reached it; one member only hides it
{const seed=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now});S.set('gm/u_a',{joined:'2026-01-02',seen:now,rg:{'2027':{n:365,r:0}}});S.set('gm/u_b',{joined:'2026-01-03',seen:now,rg:{'2026':{n:52,r:52}}})};
 const {ctx,p,errs}=await open({w:390,h:844,cs:'dark',seed,now:'2026-12-28T07:00:00+02:00'});await toG(p);
 const t=await gTxt(p);ok(/Our reading goal · 2027/i.test(t)&&/0 of 365 chapters together/.test(t)&&/Starts on 1 January/.test(t)&&/7 chapters a week/.test(t)&&/Set my goal for 2027/.test(t),'28 Dec: next year, starts on 1 January '+t.slice(0,200));
 await p.evaluate(()=>document.querySelector('#gGoal').scrollIntoView({block:'center'}));await shot(p,'phone-dark-2-next-year');
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
{const seed=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now});S.set('gm/u_a',{joined:'2026-01-02',seen:now,rg:{'2026':{n:52,r:80}}});S.set('gm/u_b',{joined:'2026-01-03',seen:now,rg:{'2026':{n:10,r:10}}})};
 const {ctx,p,errs}=await open({w:390,h:844,cs:'light',seed,rm:'no-preference'});const toasts=[];await p.exposeFunction('__t',m=>toasts.push(m));
 await p.evaluate(()=>{const o=window.toast;window.toast=m=>{window.__t(m);return o(m)}});await toG(p);await p.waitForTimeout(1500);
 const t=await gTxt(p);ok(/62 of 62 chapters together/.test(t)&&/reached it together/.test(t)&&await p.evaluate(()=>!!document.querySelector('#gGoal .ggoal.won')),'everyone reached it '+t.slice(0,120));
 ok(toasts.some(m=>/group reached its reading goal for 2026/.test(m)),'celebrates once '+toasts);
 toasts.length=0;await p.evaluate(()=>{setView('today')});await p.waitForTimeout(500);await toG(p);await p.waitForTimeout(1200);ok(!toasts.some(m=>/reading goal/.test(m)),'not again on the same device');
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
{const seed=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});S.set('gm/u_me',{joined:'2026-01-01',seen:now})};
 const {ctx,p,errs}=await open({w:390,h:844,cs:'light',seed,st:STG});await toG(p);ok((await gTxt(p))==='','a group of one shows no group goal');await ctx.close()}
// 5. reading a chapter updates the shared count
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',seed:SEEDG,st:STG});await toG(p);await p.waitForTimeout(1200);
 await p.evaluate(()=>{const k='JHN.21';state.rc[k]={u:new Date().toISOString()};queue({rc:{[k]:state.rc[k]}})});await p.waitForTimeout(2200);
 const me=await store(p,'gm/u_me');ok(me.rg['2026'].r===11,'a chapter read later updates the shared count '+JSON.stringify(me.rg));await ctx.close()}
// 6. feel: light and dark spread in a circle
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',rm:'no-preference'});await p.evaluate(()=>openSettings());await p.waitForTimeout(800);
 await p.evaluate(()=>{window.__cp=[];const o=Element.prototype.animate;Element.prototype.animate=function(k,op){if(op&&op.pseudoElement)window.__cp.push(JSON.stringify(k));return o.call(this,k,op)}});
 await p.click('[data-theme-opt="dark"]');await p.waitForTimeout(1000);
 let r=await p.evaluate(()=>({tv:window.LAMP_TV||0,th:document.documentElement.getAttribute('data-theme'),dark:isDark(),vt:document.documentElement.classList.contains('vt-theme'),cp:window.__cp[0]||'',pr:document.querySelector('[data-theme-opt="dark"]').getAttribute('aria-pressed'),set:state.settings.theme}));
 ok(r.tv===1&&r.dark&&!r.vt&&/circle\(0px at/.test(r.cp)&&r.pr==='true'&&r.set==='dark','Dark: circle grows from the button, then cleans up '+JSON.stringify(r));
 await shot(p,'phone-dark-3-settings');
 await p.click('[data-theme-opt="dark"]');await p.waitForTimeout(500);ok(await p.evaluate(()=>window.LAMP_TV)===1,'tapping the same look again: no transition');
 await p.click('[data-theme-opt="system"]');await p.waitForTimeout(1000);r=await p.evaluate(()=>({tv:window.LAMP_TV,dark:isDark(),set:state.settings.theme}));ok(r.tv===2&&!r.dark&&r.set==='system','Match device (light) goes back with the circle '+JSON.stringify(r));
 await p.click('[data-theme-opt="light"]');await p.waitForTimeout(600);ok(await p.evaluate(()=>window.LAMP_TV===2&&state.settings.theme==='light'),'system light to Light: no change in look, no transition');
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
{const {ctx,p,errs}=await open({w:1440,h:900,cs:'light',rm:'reduce'});await p.evaluate(()=>openSettings());await p.waitForTimeout(800);await p.click('[data-theme-opt="dark"]');await p.waitForTimeout(500);
 const r=await p.evaluate(()=>({tv:window.LAMP_TV||0,dark:isDark()}));ok(r.tv===0&&r.dark,'reduced motion: switches at once '+JSON.stringify(r));await shot(p,'desk-dark-3-settings');
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
await b.close();console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASS');process.exit(fails?1:0)})();
