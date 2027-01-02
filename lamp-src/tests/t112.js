// v97: Lists by heart in Learn > Library; feel: a tick or cross on picked answers (not colour alone); content: every list line checked against the BSB
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s112',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s112/${n}.png`})};
const nz=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d"]/g,'').replace(/[\u2014\u2013]/g,' ').replace(/\u2026/g,'').replace(/\s+/g,' ').trim();
const lib=async p=>{await p.evaluate(()=>{setView('learn');setLtab('library')});await p.waitForTimeout(700)};
const step=async p=>p.evaluate(()=>{const m=/^(\d+) of (\d+)$/.exec(document.querySelector('#lbh .fun-hd .kicker')?.textContent||'');return m?[+m[1]-1,+m[2]]:null});
const answer=async(p,wrongAt)=>{for(let g=0;g<20;g++){const s=await step(p);if(!s)break;const [i]=s;
  if(i===wrongAt){await p.click(`#lbh [data-lbo]:not([data-lbo="${i}"])`)}else await p.click(`#lbh [data-lbo="${i}"]`);
  await p.waitForFunction(i=>{const m=/^(\d+) of \d+$/.exec(document.querySelector('#lbh .fun-hd .kicker')?.textContent||'');return !m||+m[1]-1!==i},i,{timeout:6000})}};
// 1. content: every quoted line is in the BSB verse it cites, and labels are in order
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light'});
 const L=await p.evaluate(()=>LBH);ok(L.length===9,'9 lists (v100: plagues and churches added) '+L.length);
 let bad=[];for(const l of L)for(const [lab,ref,q] of l.it){const m=/^(\w+) (\d+):(\d+)(?:\u2013(\d+))?$/.exec(ref);if(!m){bad.push('ref '+ref);continue}
   const t=BSB(m[1])[+m[2]-1].slice(+m[3]-1,+(m[4]||m[3])).join(' ');for(const part of q.split('\u2026').map(nz).filter(Boolean))if(!nz(t).includes(part))bad.push(ref+' '+part)}
 ok(!bad.length,'every quote matches the BSB '+bad.join(' / '));
 const cnt=Object.fromEntries(L.map(l=>[l.k,l.it.length]));ok(cnt.cmd===10&&cnt.apo===12&&cnt.fru===9&&cnt.bea===8&&cnt.arm===6&&cnt.iam===7&&cnt.day===7&&cnt.plg===10&&cnt.chu===7,'list lengths '+JSON.stringify(cnt));
 ok(L.every(l=>l.it.every(x=>x[0].length<=48)),'labels short enough');
 ok(L.every(l=>new Set(l.it.map(x=>x[0])).size===l.it.length),'no duplicate labels in a list');
 // options: 4 distinct, include the right one, every position
 const ob=await p.evaluate(()=>{const b=[];for(const l of LBH)for(let i=0;i<l.it.length;i++)for(let r=0;r<20;r++){const o=lbhOpts(l,i);if(o.length!==4||new Set(o).size!==4||!o.includes(i)||o.some(x=>x<0||x>=l.it.length))b.push(l.k+i)}return b});
 ok(!ob.length,'options always 4 distinct with the answer '+ob.slice(0,5));
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
// 2. a clean round, a missed round, keyboard, Read, look in every size and theme
for(const [dev,w,h] of [['phone',390,844],['desk',1440,900]])for(const cs of ['light','dark']){const tag=`${dev}-${cs}`;
 const {ctx,p,errs}=await open({w,h,cs,rm:'no-preference'});await lib(p);
 ok(await p.evaluate(()=>document.querySelectorAll('#lbhC [data-lbh]').length===9),tag+' card with 9 lists');
 ok(/0\D*of 9 learnt/.test(await txt(p,'#lbhC .b66c-n')),tag+' 0 of 7 learnt');
 await p.evaluate(()=>document.querySelector('#lbhC').scrollIntoView({block:'center'}));await shot(p,`${tag}-0-card`);
 await p.click('[data-lbh="cmd"]');await p.waitForSelector('#lbhGo');await p.waitForTimeout(700);
 ok(await p.evaluate(()=>document.querySelectorAll('#lbh .lbh-l li').length===10),tag+' look: 10 commandments listed');
 ok(/Catholic and Lutheran/.test(await txt(p,'#lbh')),tag+' numbering hedge shown');
 if(dev==='phone'||cs==='dark')await shot(p,`${tag}-1-look`);
 let v=await axe(p,'#scrim');ok(!v.length,tag+' axe look '+v);
 await p.click('#lbhGo');await p.waitForSelector('#lbh [data-lbo]');
 ok(/What comes first\?/.test(await txt(p,'#lbh .b66-q')),tag+' first question');
 v=await axe(p,'#scrim');ok(!v.length,tag+' axe question '+v);
 await answer(p,-1);await p.waitForSelector('#lbhAgain',{timeout:5000}).catch(async()=>{console.log('DBG',await txt(p,'#lbh'))});
 ok(await p.evaluate(()=>LAMP_BUSY()),tag+' counts as busy (no silent update mid-round)');
 ok(/all in order/i.test(await txt(p,'#lbh .fun-hd')),tag+' clean round: All in order');
 ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('lamp-lbh')).cmd.ok===1),tag+' saved as learnt');
 ok(/Next: The twelve apostles/.test(await txt(p,'#lbhNext')),tag+' next list offered');
 await p.click('#lbh .lbh-v summary');await p.waitForTimeout(300);ok(await p.evaluate(()=>document.querySelectorAll('#lbh .lbh-v li').length===10&&/Exodus 20:3/.test(document.querySelector('#lbh .lbh-v').innerText)),tag+' the verses with references');
 v=await axe(p,'#scrim');ok(!v.length,tag+' axe end '+v);
 await shot(p,`${tag}-3-end`);
 ok(await p.evaluate(()=>[...document.querySelectorAll('#lbh button,#lbh summary')].every(b=>b.getBoundingClientRect().height>=44)),tag+' buttons 44 px');
 ok(await p.evaluate(()=>{const c=document.querySelector('#lbh').getBoundingClientRect();return [...document.querySelectorAll('#lbh *')].every(e=>{const r=e.getBoundingClientRect();return !r.width||(r.right<=c.right+1&&r.left>=c.left-1)})}),tag+' nothing sticks out sideways');
 await p.click('#lbhDone,#lbhNext').catch(()=>{});await p.evaluate(()=>$('#scrim')?.remove());await p.waitForTimeout(400);
 ok(/1\D*of 9 learnt/.test(await txt(p,'#lbhC .b66c-n'))&&await p.evaluate(()=>!!document.querySelector('[data-lbh="cmd"].ok .b66r-ok')),tag+' card shows 1 learnt with a tick');
 // missed round: Fruit of the Spirit, wrong on the 3rd
 await p.click('[data-lbh="fru"]');await p.waitForSelector('#lbhGo');await p.click('#lbhGo');await p.waitForSelector('#lbh [data-lbo]');
 await answer(p,-1).catch(()=>{});
 await p.click('#lbhAgain');await p.waitForSelector('#lbh [data-lbo]');
 for(let i=0;i<2;i++){await p.click(`#lbh [data-lbo="${i}"]`);await p.waitForTimeout(900)}
 await p.click('#lbh [data-lbo]:not([data-lbo="2"])');await p.waitForTimeout(250);
 const fx=await p.evaluate(()=>{const r=document.querySelector('#lbh .qo.right'),w=document.querySelector('#lbh .qo.wrong');const a=e=>getComputedStyle(e,'::after');return {r:a(r).content,rw:a(r).width,w:a(w).content,ww:a(w).width,st:document.querySelector('#lbh .b66-s').textContent,now:document.querySelector('#lbh .b66p.miss')?.textContent}});
 ok(fx.r!=='none'&&fx.w!=='none'&&fx.rw==='7px'&&fx.ww==='14px','feel '+tag+': tick on the right answer, cross on the wrong one '+JSON.stringify(fx));
 ok(/Not quite\. After .Joy. comes .Peace.\./.test(fx.st)&&fx.now==='Peace',tag+' miss explained '+fx.st);
 if(dev==='phone'||cs==='dark')await shot(p,`${tag}-2-miss`);
 await p.waitForTimeout(2300);await answer(p,-1);await p.waitForSelector('#lbhAgain');
 ok(/8 of 9 first time/i.test(await txt(p,'#lbh .fun-hd')),tag+' missed round: 8 of 9 '+await txt(p,'#lbh .fun-hd'));
 ok(await p.evaluate(()=>!!document.querySelector('#lbh .b66-t.end .b66p.miss')&&!!document.querySelector('#lbhDone')),tag+' missed one in amber, Done offered');
 ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('lamp-lbh')).fru.ok===1),tag+' a clean replay still counts as learnt');
 ok(!errs.length,tag+' no page errors '+errs);await ctx.close()}
// 3. days of creation wording, keyboard, a not-learnt round stays not learnt, Read opens the reader
{const {ctx,p,errs}=await open({w:1440,h:900,cs:'light'});await lib(p);
 await p.click('[data-lbh="day"]');await p.waitForSelector('#lbhGo');await p.click('#lbhGo');await p.waitForSelector('#lbh [data-lbo]');
 ok(/Day 1: what did God make\?/.test(await txt(p,'#lbh .b66-q')),'days: question by day');
 for(let i=0;i<6;i++){const k=await p.evaluate(i=>[...document.querySelectorAll('#lbh [data-lbo]')].findIndex(b=>+b.dataset.lbo===i)+1,i);await p.keyboard.press(String(k));await p.waitForTimeout(400)}
 ok(/Day 7: what did God do\?/.test(await txt(p,'#lbh .b66-q')),'days: day 7 asks what God did');
 await p.click('#lbh [data-lbo]:not([data-lbo="6"])');await p.waitForTimeout(200);ok(/Day 7: God rested \(Genesis 2:2\)/.test(await txt(p,'#lbh .b66-s')),'days: miss names the day and verse');
 await p.waitForSelector('#lbhAgain',{timeout:6000});ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('lamp-lbh')).day.ok===0),'a missed first round is not learnt');
 await p.click('#lbhAgain');await p.waitForSelector('#lbhRead');await p.click('#lbhRead');await p.waitForTimeout(1500);
 ok(await p.evaluate(()=>!!document.querySelector('.reader')&&R&&R.p&&R.p.book==='GEN'),'Read opens Genesis in the reader '+await p.evaluate(()=>R&&JSON.stringify(R.p).slice(0,80)));
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
// 4. the tick also appears in other quizzes (coloured options) and the Learn-the-books round still works
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light'});await lib(p);
 await p.click('[data-b66="law"]');await p.waitForSelector('#b66Go');await p.click('#b66Go');await p.waitForSelector('[data-b6]');
 await p.click('[data-b6="0"]');await p.waitForTimeout(100);ok(await p.evaluate(()=>getComputedStyle(document.querySelector('#b66 .qo.right'),'::after').content!=='none'),'Learn the books: tick on the right answer');
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
await b.close();console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASS');process.exit(fails?1:0)})();
