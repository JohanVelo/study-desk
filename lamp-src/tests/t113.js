// v98: Thank-you list in Journal > Prayers (jar, search, journal copy, ACTS, sync); feel: new items land with a gold glow; content: Psalm 103:2 and 107:1 checked
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s113',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s113/${n}.png`})};
const nz=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d"]/g,'').replace(/[\u2014\u2013]/g,' ').replace(/\u2026/g,'').replace(/[.,;:!?]/g,'').replace(/\s+/g,' ').trim();
const toPl=async p=>{await p.evaluate(()=>{jTab='pray';setView('journal')});await p.waitForTimeout(700)};
const add=async(p,t)=>{await p.fill('#thxT',t);await p.press('#thxT','Enter');await p.waitForTimeout(150)};
// content: the verses quoted are the BSB's words
{const v1=BSB('PSA')[102][1],v2=BSB('PSA')[106][0];const {ctx,p,errs}=await open({w:390,h:844,cs:'light'});
 const g=await p.evaluate(()=>GR_V);ok(nz(v1).includes(nz(g[0]))&&g[1]==='Psalm 103:2','Psalm 103:2 in BSB words '+g[0]);
 ok(nz(v2).includes(nz('Give thanks to the LORD, for He is good')),'Psalm 107:1 words used in the milestone toast are BSB');
 ok(await p.evaluate(()=>{const s=grSlots;return s.length===GR_JAR&&new Set(s.map(x=>x.join())).size===s.length}),'jar has 33 separate places for lights');
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
for(const [dev,w,h] of [['phone',390,844],['desk',1440,900]])for(const cs of ['light','dark']){const tag=`${dev}-${cs}`;
 const {ctx,p,errs}=await open({w,h,cs,rm:'no-preference'});await toPl(p);
 ok(await p.evaluate(()=>!!document.querySelector('#thx')&&document.querySelectorAll('#thx .thx-d').length===0),tag+' card, empty jar');
 ok(/0\s*things/.test(await txt(p,'#thx .thx-n'))&&/Small things count/.test(await txt(p,'#thx')),tag+' empty state words');
 await p.evaluate(()=>document.querySelector('#thx').scrollIntoView({block:'center'}));await shot(p,`${tag}-0-empty`);
 let v=await axe(p,'#thx');ok(!v.length,tag+' axe empty '+v);
 await p.click('#thxF button');ok(/Write something first/.test(await txt(p,'#thxC'))&&!Object.keys(await p.evaluate(()=>state.gr||{})).length,tag+' empty Add says write something first');
 const items=['A good chat with Dad','Rain on the garden','Sarah’s exam went well','A safe trip home','Coffee with the group','My church family','Sunshine after a cold week'];
 for(const t of items)await add(p,t);
 ok(await p.evaluate(()=>document.activeElement?.id==='thxT'),tag+' focus stays in the box for the next one');
 ok(await p.evaluate(()=>document.querySelector('#thx li[data-gr]').classList.contains('new-glow')),tag+' feel: the newest one glows');
 const r=await p.evaluate(()=>({n:document.querySelectorAll('#thx .thx-d').length,li:document.querySelectorAll('#thx li[data-gr]').length,first:document.querySelector('#thx li p').textContent,more:document.querySelector('#thxMore')?.textContent,cnt:document.querySelector('#thx .thx-n').textContent,st:Object.values(state.gr).filter(Boolean).length}));
 ok(r.n===7&&r.li===5&&r.first==='Sunshine after a cold week'&&/Show all 7/.test(r.more)&&/7 things/.test(r.cnt)&&r.st===7,tag+' 7 lights, 5 shown newest first '+JSON.stringify(r));
 ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('lamp-state-v1')).gr&&Object.keys(JSON.parse(localStorage.getItem('lamp-state-v1')).gr).length===7),tag+' kept on the device');
 await p.waitForTimeout(1900);await shot(p,`${tag}-1-full`);
 v=await axe(p,'#thx');ok(!v.length,tag+' axe full '+v);
 await p.click('#thxMore');ok(await p.evaluate(()=>document.querySelectorAll('#thx li[data-gr]').length===7&&document.querySelector('#thxMore').getAttribute('aria-expanded')==='true'&&document.activeElement?.id==='thxMore'),tag+' Show all, focus kept');
 const k0=await p.evaluate(()=>document.querySelectorAll('#thx [data-grx]')[1].dataset.grx);await p.click(`[data-grx="${k0}"]`);await p.waitForTimeout(200);
 ok(await p.evaluate(k=>state.gr[k]===null&&document.querySelectorAll('#thx li[data-gr]').length===6&&!!document.activeElement?.dataset?.grx,k0),tag+' remove one, focus moves to the next remove button');
 {const sm=await p.evaluate(()=>[...document.querySelectorAll('#thx button,#thx input')].filter(b=>b.getBoundingClientRect().height<44).map(b=>(b.id||b.className)+':'+Math.round(b.getBoundingClientRect().height)));ok(!sm.length,tag+' 44 px controls '+sm.join(' '))}
 ok(await p.evaluate(()=>{const c=document.querySelector('#thx').getBoundingClientRect();return [...document.querySelectorAll('#thx *')].every(e=>{const r=e.getBoundingClientRect();return !r.width||(r.right<=c.right+1&&r.left>=c.left-1)})}),tag+' nothing sticks out sideways');
 for(const t of ['Four','Five','Six','Seven'])await add(p,t);
 ok(await p.evaluate(()=>/10 things to thank God for/.test(document.querySelector('.toast')?.textContent||'')),tag+' 10th one celebrates');
 // feel on the prayer list too
 await p.fill('#plT','Mum’s health');await p.press('#plT','Enter');await p.waitForTimeout(150);
 ok(await p.evaluate(()=>!!document.querySelector('.plc.new-glow')),tag+' feel: a new prayer glows where it landed');
 ok(!errs.length,tag+' no page errors '+errs);await ctx.close()}
// search, journal copy, ACTS, sync merge, reduced motion
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light'});await toPl(p);
 for(const t of ['A good chat with Dad','Rain on the garden'])await add(p,t);
 ok(await p.evaluate(()=>[...document.querySelectorAll('#thx .thx-d')].every(d=>getComputedStyle(d).animationName==='none')),'reduced motion: lights stay still');
 await p.evaluate(()=>{jTab='notes';setView('journal')});await p.waitForTimeout(500);
 await p.fill('#jq','dad');await p.waitForTimeout(400);ok(/Thanks/i.test(await txt(p,'#jRes'))&&/good chat with Dad/.test(await txt(p,'#jRes')),'journal search finds it '+(await txt(p,'#jRes')).slice(0,120));
 await p.click('#jRes [data-jgo],#jRes button,#jRes a').catch(()=>{});await p.waitForTimeout(700);
 ok(await p.evaluate(()=>!!document.querySelector('#thx [data-gr].js-flash')),'opening the result lands on it');
 await p.evaluate(()=>openJx());await p.waitForTimeout(500);ok(await p.evaluate(()=>{const b=document.querySelector('[data-jxk="gr"]');return !!b&&/2/.test(b.textContent)&&/Thank-you list/.test(b.textContent)}),'Keep a copy offers the thank-you list');
 ok(await p.evaluate(()=>{const o=jxPick(jxData(),['gr'],'a');return /Thank-you list/.test(jxDoc(o,'a'))&&/Rain on the garden/.test(jxDoc(o,'a'))}),'the copy includes them');
 await p.evaluate(()=>$('#scrim')?.remove());await p.waitForTimeout(400);
 await p.evaluate(()=>{openActs();actsGo(1);actsGo(1);actsGo(1)});await p.waitForTimeout(500);ok(/Rain on the garden/.test(await txt(p,'#acts')),'Pray with ACTS: Thank step remembers them');
 await p.evaluate(()=>closeActs());await p.waitForTimeout(400);
 await p.evaluate(()=>{const now=new Date(Date.now()+1000).toISOString();merge({gr:{gphone:{t:'From my phone',at:now,u:now}}})});
 ok(await p.evaluate(()=>state.gr.gphone?.t==='From my phone'),'sync: another device\'s item merges in');
 await p.evaluate(()=>{merge({gr:{gphone:null}})});ok(await p.evaluate(()=>state.gr.gphone===null),'sync: a removal merges in');
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
await b.close();console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASS');process.exit(fails?1:0)})();
