// v96: Year's end with God on Today; feel: a Saved tick that draws itself in the Examens; content: quiz explanations 161-240 checked
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s111',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s111/${n}.png`})};
const D7='2026-12-07T07:00:00+02:00';
const nz=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d"]/g,'').replace(/[\u2014\u2013]/g,' ').replace(/\s+/g,' ').trim();
const BANK=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8'));
const vr=(b,c,a,z)=>BSB(b)[c-1].slice(a-1,z).join(' ');
const D29='2026-12-29T19:00:00+02:00';
const STY={done:{1:'2026-03-17T08:00:00+02:00',2:'2026-05-17T08:00:00+02:00',3:'2026-12-20T08:00:00+02:00'},settings:{onboarded:true,welcomed:true,intro:false,hsTip:1}};
const toT=async p=>{await p.evaluate(()=>setView('today'));await p.waitForTimeout(900)};
// content
{const q=BANK.q;ok(q.slice(160,240).every(x=>typeof x.f==='string'&&x.f.length>10),'content: explanations 161-240 present');
 ok(nz(vr('JHN',19,20,20)).includes('hebrew, latin, and greek')&&nz(vr('JHN',2,6,6)).includes('twenty to thirty gallons')&&nz(vr('MAT',13,44,44)).includes('in his joy'),'spot checks: John 19:20, John 2:6, Matthew 13:44')}
// verses in the year's end steps are the BSB's own words
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',now:D29,st:STY});
 const Y=await p.evaluate(()=>({ye:YE.map(x=>[x[2],x[3]]),b:YE_BLESS}));
 const src={'Psalm 103:2':vr('PSA',103,2,2),'Lamentations 3:22–23':vr('LAM',3,22,23),'Philippians 3:13–14':vr('PHP',3,13,14),'Isaiah 43:19':vr('ISA',43,19,19),'Proverbs 16:3':vr('PRO',16,3,3)};
 const bad=Y.ye.filter(([t,r])=>!src[r]||!nz(src[r]).includes(nz(t)));ok(Y.ye.length===5&&!bad.length,'all 5 verses match the BSB '+JSON.stringify(bad));
 ok(nz(vr('NUM',6,24,26)).includes(nz(Y.b))&&nz(Y.b).startsWith('may the lord bless you'),'blessing is Numbers 6:24-26 (BSB)');
 // card
 await toT(p);let t=await txt(p,'#yeGo');ok(/year's end · 5 minutes/i.test(t)&&/Look back on 2026 with God/.test(t)&&/blessing for 2027/.test(t),'Today: year\'s end card on 29 December '+t);
 const h=await p.evaluate(()=>document.querySelector('#yeGo').getBoundingClientRect().height);ok(h>=44,'card is a big tap target');
 await p.evaluate(()=>document.querySelector('#yeGo').scrollIntoView({block:'center'}));await shot(p,'phone-light-0-card');let ax=await axe(p,'#yeGo');ok(!ax.length,'axe card '+ax);
 await p.click('#yeGo');await p.waitForSelector('#yeBox #yeA');await p.waitForTimeout(300);
 t=await txt(p,'#yeBox');ok(/1 of 5/i.test(t)&&/most thankful for this year/.test(t)&&/Psalm 103:2/.test(t),'step 1 with its verse');
 ok(await p.evaluate(()=>document.activeElement?.id==='yeA'),'the answer box has focus');
 await p.keyboard.type('Megan and the group');await p.waitForTimeout(400);ok(!(await p.evaluate(()=>document.querySelector('#yeSvd').classList.contains('on'))),'no Saved tick while still typing');
 await p.waitForTimeout(700);const sv=await p.evaluate(()=>({on:document.querySelector('#yeSvd').classList.contains('on'),t:document.querySelector('#yeSvd').textContent,q:state.settings.ye?.[2026]?.q0,ls:JSON.parse(localStorage.getItem('lamp-state-v1')).settings.ye?.[2026]?.q0}));
 ok(sv.on&&/Saved to your journal/.test(sv.t)&&sv.q==='Megan and the group'&&sv.ls==='Megan and the group','after a pause: Saved tick, kept in settings.ye '+JSON.stringify(sv));
 await shot(p,'phone-light-1-step');ax=await axe(p,'.yesheet');ok(!ax.length,'axe step '+ax);
 await p.waitForTimeout(2800);ok(!(await p.evaluate(()=>document.querySelector('#yeSvd').classList.contains('on'))),'the tick fades again');
 for(let k=0;k<3;k++){await p.click('#yeN');await p.waitForTimeout(450)}
 t=await txt(p,'#yeBox');ok(/4 of 5/i.test(t)&&/grow in the new year/.test(t)&&/Isaiah 43:19/.test(t),'step 4');
 await p.click('#yeB');await p.waitForTimeout(400);ok(/3 of 5/i.test(await txt(p,'#yeBox')),'Back');
 await p.click('#yeN');await p.waitForTimeout(400);await p.click('#yeN');await p.waitForTimeout(400);ok(await txt(p,'#yeN')==='Finish','last step says Finish');
 await p.fill('#yeA','Patience');await p.click('#yeN');await p.waitForTimeout(700);
 t=await txt(p,'#yeBox');const e=await p.evaluate(()=>state.settings.ye[2026]);
 ok(/Into 2027/.test(t)&&/You read 3 chapters in 2026/.test(t)&&/May the LORD bless you and keep you/.test(t)&&/Numbers 6:24/.test(t)&&e.end===1&&e.q4==='Patience','end: blessing, chapters this year, saved '+JSON.stringify(e));
 ok(await p.evaluate(()=>!!document.querySelector('#yeGoal')&&!!document.querySelector('#yeEdit')),'offers a reading goal for 2027 and changing answers');
 await shot(p,'phone-light-2-end');ax=await axe(p,'.yesheet');ok(!ax.length,'axe end '+ax);
 await p.click('#yeGoal');await p.waitForTimeout(700);ok(await p.evaluate(()=>!!document.querySelector('#rgS')&&/2027/.test(document.querySelector('#rgS').innerText)),'Set a reading goal for 2027 opens the goal sheet');
 await p.evaluate(()=>$("#scrim")?.remove());await toT(p);
 t=await txt(p,'#yeGo');ok(/Done · read it again/i.test(t),'card says done '+t);
 await p.click('#yeGo');await p.waitForTimeout(600);t=await p.evaluate(()=>document.querySelector('#yeBox').innerText);
 ok(/Into 2027/.test(t)&&await p.evaluate(()=>!!document.querySelector('.ye-more')),'reopening shows the end with what you wrote');
 await p.click('.ye-more summary');await p.waitForTimeout(200);t=await p.evaluate(()=>document.querySelector('.ye-read').innerText);ok(/Megan and the group/.test(t)&&/Patience/.test(t),'what you wrote');
 await p.click('#yeEdit');await p.waitForTimeout(400);ok(await p.evaluate(()=>document.querySelector('#yeA').value==='Megan and the group'),'Change my answers goes back to step 1 with your words');
 await p.evaluate(()=>$("#scrim")?.remove());
 // journal
 const j=await p.evaluate(()=>{const it=jItems().find(x=>x.k==="Year's end");const D=jxData();return {it,ex:D.ex.map(x=>x.h)}});
 ok(j.it&&/Looking back on 2026/.test(j.it.t)&&/Patience/.test(j.it.x)&&j.ex.includes('Looking back on 2026'),'in journal search and in the journal copy '+JSON.stringify(j));
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
// dates
for(const [d,want,lbl] of [['2026-12-20T09:00:00+02:00',null,'20 Dec'],['2026-12-27T09:00:00+02:00','Year','27 Dec'],['2027-01-03T09:00:00+02:00','new','3 Jan'],['2027-01-08T09:00:00+02:00',null,'8 Jan']]){
 const {ctx,p,errs}=await open({w:390,h:844,cs:'light',now:d,st:STY});await toT(p);const t=await txt(p,'#yeGo');
 if(!want)ok(t==='','no card on '+lbl);else if(want==='new')ok(/a new year/i.test(t)&&/Look back on 2026/.test(t)&&await p.evaluate(()=>/’27/.test(document.querySelector('#yeGo .ye-yr').textContent)),'3 January: a new year, still about 2026 '+t);else ok(/Look back on 2026/.test(t),'card from '+lbl);
 await ctx.close()}
// 4 sizes
for(const [w,h,cs] of [[390,844,'dark'],[1440,900,'light'],[1440,900,'dark']]){const tag=`${w}-${cs}`,dev=w<800?'phone':'desk';
 const {ctx,p,errs}=await open({w,h,cs,now:D29,st:STY});await toT(p);await p.evaluate(()=>document.querySelector('#yeGo').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-0-card`);
 await p.click('#yeGo');await p.waitForSelector('#yeA');await p.fill('#yeA','A year of grace');await p.waitForTimeout(800);await shot(p,`${dev}-${cs}-1-step`);
 const ax=await axe(p,'.yesheet');ok(!ax.length,tag+' axe '+ax);
 const ov=await p.evaluate(()=>{const c=document.querySelector('.yesheet').getBoundingClientRect();return [...document.querySelectorAll('.yesheet *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>c.right+1||r.left<c.left-1)}).length});ok(ov===0,tag+' nothing sticks out');
 for(let k=0;k<5;k++){await p.click('#yeN');await p.waitForTimeout(350)}await shot(p,`${dev}-${cs}-2-end`);
 ok(await p.evaluate(()=>[...document.querySelectorAll('.yesheet button')].every(b=>b.getBoundingClientRect().height>=44)),tag+' buttons 44 px');
 ok(!errs.length,tag+' no page errors '+errs);await ctx.close()}
// feel: Saved tick in the evening Examen; reduced motion still shows it
for(const rm of ['no-preference','reduce']){const {ctx,p,errs}=await open({w:390,h:844,cs:'light',now:D29,st:STY,rm});
 await p.evaluate(()=>openExamen());await p.waitForSelector('#exA');await p.fill('#exA','The walk at sunset');await p.waitForTimeout(900);
 const r=await p.evaluate(()=>({on:document.querySelector('#exSvd').classList.contains('on'),t:document.querySelector('#exSvd').textContent,q:state.ex[hereDay()]?.q0,desc:document.querySelector('#exA').getAttribute('aria-describedby')}));
 ok(r.on&&/Saved to your journal/.test(r.t)&&r.q==='The walk at sunset'&&r.desc==='exSvd','Examen ('+rm+'): Saved tick after a pause '+JSON.stringify(r));
 if(rm==='no-preference')await shot(p,'phone-light-3-examen');
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
await b.close();console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASS');process.exit(fails?1:0)})();
