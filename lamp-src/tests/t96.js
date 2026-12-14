// v81: Year in review "Every day" view (12 small months, a dot per day, tap a month to open it in Month in review with a glow);
// accuracy: the 42 parable questions
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s96',{recursive:true});
const NOW='2026-12-14T10:00:00+02:00';
const BSB=c=>JSON.parse(fs.readFileSync(`${__dirname}/../../lamp/bib/BSB/${c}.json`,'utf8'));
const D=['2026-01-05','2026-01-06','2026-03-02','2026-03-03','2026-03-10','2026-05-20','2026-08-01','2026-08-02','2026-08-03','2026-08-04','2026-12-01','2026-12-08','2026-12-14'];
const done={};D.forEach((d,i)=>done[i+1]=d+'T06:00:00+02:00');
const ST={done,qt:{'2026-03-20':true,'2026-08-09':true},settings:{onboarded:true,welcomed:true,intro:false,hsTip:1}};
const open=async(o)=>{const ctx=await b.newContext({viewport:{width:o.w,height:o.h},colorScheme:o.cs,hasTouch:o.w<800,reducedMotion:o.rm||'reduce',locale:'en-GB',timezoneId:'Africa/Johannesburg',serviceWorkers:'block'});
  await ctx.route('**/lamp.html',async r=>{const res=await r.fetch();let t=await res.text();t='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+t;r.fulfill({response:res,body:t,headers:{...res.headers(),'content-type':'text/html'}})});
  await ctx.addInitScript(t=>{const D=Date,off=t-D.now();class FD extends D{constructor(...a){if(!a.length)super(D.now()+off);else super(...a)}static now(){return D.now()+off}};window.Date=FD},new Date(o.now||NOW).getTime());
  await ctx.addInitScript(st=>{if(!localStorage.getItem('lamp-state-v1'))localStorage.setItem('lamp-state-v1',JSON.stringify(st))},ST);
  await ctx.addInitScript(MOCK);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(base);await p.waitForTimeout(1800);
  await p.evaluate(()=>setView('path'));await p.waitForTimeout(900);return {ctx,p,errs}};
const axe=(p,sel)=>p.evaluate(AXE+`;(async()=>{document.documentElement.lang="en";const x=await axe.run(document.querySelector(${JSON.stringify(sel)}),{resultTypes:["violations"]});return x.violations.filter(v=>["serious","critical"].includes(v.impact)).map(v=>v.id+":"+v.nodes.map(n=>n.target+" "+n.failureSummary.slice(-90)).join(";"))})()`);
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s96/${n}.png`})};
const days=p=>p.evaluate(()=>[...document.querySelectorAll('#yrCard .yd-m')].map(m=>({ym:m.dataset.yrm,dis:m.disabled,l:m.textContent,r:m.querySelectorAll('.ydr').length,q:m.querySelectorAll('.ydq').length,n:m.querySelectorAll('i:not(.ydp)').length,now:m.querySelectorAll('.ydn').length,h:Math.round(m.getBoundingClientRect().height),fit:m.getBoundingClientRect().right<=innerWidth})));

// 1. accuracy: the 42 parable questions point at real BSB verses; two explanations now use the BSB's words
{const M=JSON.parse(fs.readFileSync(__dirname+'/../../lamp/fun/bank.json','utf8')).q.filter(x=>x.c==='parables');
 const bad=M.filter(x=>{const [bk,c,v]=x.ref.split('.');return !((BSB(bk)[c-1]||[])[v-1])});
 ok(M.length===42&&!bad.length,'42 parable questions, every reference is a real BSB verse '+bad.map(x=>x.ref));
 const v=r=>{const [bk,c,n]=r.split('.');return BSB(bk)[c-1][n-1]};const f=t=>M.find(x=>x.q.includes(t)).f;
 ok(/made the last ones equal to them \(20:12\)/.test(f('vineyard worker'))&&/you have made them equal to us/.test(v('MAT.20.12')),'vineyard workers: what they grumbled, as Matthew 20:12 says it');
 ok(/because of the man's persistence/.test(f('at midnight'))&&/because of the man’s persistence/.test(v('LUK.11.8')),'friend at midnight: "persistence", the BSB word (Luke 11:8)');
 ok(fs.readFileSync(__dirname+'/../../lamp/fun/bank.json','utf8')===fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8'),'installed app has the same bank')}

// 2. Every day view on every size and theme
for(const [w,h,cs,tag,rm] of [[390,844,'light','phone-light','no-preference'],[390,844,'dark','phone-dark','reduce'],[1440,900,'light','desk-light','reduce'],[1440,900,'dark','desk-dark','no-preference']]){
 const {ctx,p,errs}=await open({w,h,cs,rm});
 const s0=await p.evaluate(()=>({bars:!!document.querySelector('#yrCard .yr-bars'),seg:[...document.querySelectorAll('#yrCard [data-yrs]')].map(b=>b.textContent+':'+b.getAttribute('aria-pressed')).join(','),lbl:document.querySelector('#yrCard .yr-seg')?.getAttribute('aria-label')}));
 ok(s0.bars&&s0.seg==='Months:true,Every day:false'&&s0.lbl==='Show the year as',tag+' the year opens on Months with a two-way switch '+JSON.stringify(s0));
 await p.$eval('#yrCard',e=>e.scrollIntoView({block:'start'}));
 await p.click('#yrCard [data-yrs="d"]');await p.waitForTimeout(500);
 const d=await days(p);
 ok(d.length===12&&d.every(m=>!m.dis)&&d.map(m=>m.n).join()==='31,28,31,30,31,30,31,31,30,31,30,31',tag+' 12 months, each with its own number of days');
 const by=Object.fromEntries(d.map(m=>[m.ym,m]));
 ok(by['2026-03'].r===3&&by['2026-03'].q===1&&by['2026-08'].r===4&&by['2026-08'].q===1&&by['2026-01'].r===2&&by['2026-12'].r===3&&by['2026-12'].now===1&&by['2026-02'].r===0,tag+' chapter days and quiet-time days land on the right months, today is marked');
 ok(by['2026-03'].l==='Mar, 4 reading days. Open in Month in review'&&by['2026-02'].l==='Feb, 0 reading days. Open in Month in review',tag+' each month says its reading days '+by['2026-03'].l);
 ok(d.every(m=>m.h>=44&&m.fit),tag+' every month is a 44 px target on screen');
 const st=await p.evaluate(()=>({f:document.activeElement?.dataset?.yrs,pr:document.querySelector('[data-yrs="d"]').getAttribute('aria-pressed'),k:localStorage.getItem('lamp-yr-view'),key:document.querySelector('#yrCard .yd-key')?.innerText.replace(/\s+/g,' ')}));
 ok(st.f==='d'&&st.pr==='true'&&st.k==='d'&&/Chapter read/.test(st.key)&&/Quiet time/.test(st.key),tag+' the switch keeps focus, is pressed and is remembered; a key explains the colours');
 const ax=await axe(p,'#yrCard');ok(!ax.length,tag+' axe every-day view '+ax);
 await p.$eval('#yrCard .yr-vis',e=>e.scrollIntoView({block:'center'}));await shot(p,tag+'-1-every-day');
 // open a month
 await p.click('[data-yrm="2026-03"]');await p.waitForTimeout(rm==='reduce'?300:900);
 const m=await p.evaluate(()=>({h:document.querySelector('#mrH')?.textContent,f:document.activeElement?.id,land:document.querySelector('#monCard').classList.contains('mr-land'),top:Math.round(document.querySelector('#monCard').getBoundingClientRect().top)}));
 ok(/^March 2026/.test(m.h)&&m.f==='mrH'&&m.top>=-5&&m.top<200,tag+' tapping March opens March in Month in review, in view, with focus on its title '+JSON.stringify(m));
 ok(rm==='reduce'?!m.land:m.land,tag+(rm==='reduce'?' no glow with reduced motion':' the month card glows as it arrives'));
 if(tag==='phone-light'){await shot(p,'phone-light-2-march');
  await p.reload();await p.waitForTimeout(1800);await p.evaluate(()=>setView('path'));await p.waitForTimeout(900);
  ok(await p.evaluate(()=>!!document.querySelector('#yrCard .yr-days')),'Every day is remembered after a reload');
  await p.focus('[data-yrs="m"]');await p.keyboard.press('Enter');await p.waitForTimeout(400);
  ok(await p.evaluate(()=>!!document.querySelector('#yrCard .yr-bars')&&document.activeElement?.dataset?.yrs==='m'&&localStorage.getItem('lamp-yr-view')==='m'),'back to Months from the keyboard, focus stays on the switch');
}
 ok(!errs.length,tag+' no page errors '+errs.join(';'));await ctx.close()}

// 3. mid-year: months still to come are greyed and not buttons you can use
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',now:'2026-06-10T10:00:00+02:00'});
 await p.evaluate(()=>localStorage.setItem('lamp-yr-view','d'));await p.evaluate(()=>{document.querySelector('#yrCard').outerHTML=yearCard();wireYear()});await p.waitForTimeout(300);
 const d=await days(p);ok(d.filter(m=>m.dis).map(m=>m.ym).join()==='2026-07,2026-08,2026-09,2026-10,2026-11,2026-12'&&d[6].l==='Jul, still to come',' June: July to December are still to come '+d[6].l);
 ok(d[5].now===1&&d[5].r===0,'June has today marked');
 await p.$eval('#yrCard .yr-vis',e=>e.scrollIntoView({block:'center'}));await shot(p,'phone-light-3-june');
 ok(!errs.length,'mid-year: no page errors '+errs.join(';'));await ctx.close()}

await b.close();console.log(log.filter(l=>l!=='PASS ').join('\n'));console.log(fails?fails+' FAILED':'ALL PASS');process.exit(fails?1:0)})();
