// v76: Your week (a weekly look back on Today, Sunday afternoon and Monday), today's empty dot in the week strip calls gently
// accuracy: Connections groups 41-60 checked against the BSB, with lists of other words that fit each group
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s91',{recursive:true});
const NOW='2026-11-23T07:00:00+02:00';
const BSB=c=>JSON.parse(fs.readFileSync(`${__dirname}/../../lamp/bib/BSB/${c}.json`,'utf8'));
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s91/${n}.png`})};
const rd=async(p,b,c)=>{await p.evaluate(([b,c])=>openPassage(passFor(b,c)),[b,c]);await p.waitForTimeout(2000)};
const openSb=async(p,i)=>{await p.evaluate(i=>document.querySelectorAll('.gpar [data-gps]')[i].click(),i);await p.waitForTimeout(1600)};

const SEED=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});S.set('gm/u_me',{joined:'2026-01-01',seen:now})};
const W={1:'2026-11-16T08:00:00+02:00',2:'2026-11-17T08:00:00+02:00',3:'2026-11-19T07:30:00+02:00',4:'2026-11-21T09:00:00+02:00',5:'2026-11-22T09:00:00+02:00'};
const STW={done:W,qt:{'2026-11-18':{a:'quiet'},'2026-11-10':{a:'q'},'2026-11-12':{a:'q'}},notes:{1:{at:'2026-11-16T09:00:00+02:00',a:'He is faithful'},3:{at:'2026-11-19T08:00:00+02:00',a:'Light'}},
  pl:{p1:{t:'Gran in hospital',at:'2026-11-01T08:00:00Z',last:'2026-11-20T06:00:00+02:00'},p2:{t:'Work',at:'2026-11-01T08:00:00Z',last:'2026-11-02T06:00:00+02:00'}},ex:{'2026-11-20':{q0:'Grateful',at:'2026-11-20T20:00:00+02:00'}},
  settings:{onboarded:true,welcomed:true,intro:false,hsTip:1,weekGoal:4,ms:{r7:'x',d7:'x'}}};
const card=p=>txt(p,'#wkRev');
// 1. Sunday afternoon (week so far) and Monday (the week just gone), 4 sizes
for(const [w,h,cs,when,tag0] of [[390,844,'light','2026-11-22T15:00:00+02:00','sun'],[1440,900,'dark','2026-11-23T07:00:00+02:00','mon'],[390,844,'dark','2026-11-23T07:00:00+02:00','mon'],[1440,900,'light','2026-11-22T15:00:00+02:00','sun']]){const dev=w<800?'phone':'desk',tag=dev+'-'+cs+'-'+tag0;
 const {ctx,p,errs}=await open({w,h,cs,st:STW,now:when,rm:'no-preference'});await p.evaluate(()=>document.querySelector('#wkRev')?.scrollIntoView({block:'center'}));await p.waitForTimeout(1200);const t=await card(p);
 ok(new RegExp(tag0==='sun'?'^Your week so far':'^Your week \\|','i').test(t),tag+' kicker '+t.slice(0,40));
 ok(/6 reading days/.test(t)&&/16–22 November/.test(t),tag+' 6 reading days, 16–22 November');
 ok(/5 \| Chapters/.test(t)&&/1 \| Quiet time/.test(t)&&/1 \| Prayer prayed for/.test(t)&&/2 \| Notes written/.test(t)&&!/Examen/.test(t),tag+' stats: 5 chapters, 1 quiet time, 1 prayer, 2 notes (4 at most) '+t.slice(40,200));
 ok(/Weekly goal met: 6 of 4 days/.test(t)&&/4 more reading days than the week before/.test(t),tag+' goal met and up on the week before');
 ok(/So teach us to number our days, that we may present a heart of wisdom\.[ |]+Psalm 90:12/.test(t),tag+' Psalm 90:12');
 const dots=await p.evaluate(()=>[...document.querySelectorAll('#wkRev .wkr-dots li')].map(l=>l.className.replace(/\s/g,'')));ok(dots.join()==='on,on,wq,on,,on,on',tag+' dots: chapter, quiet-time-only and missed days '+dots);
 ok(await p.evaluate(()=>/Read on Monday, Tuesday, Wednesday, Thursday, Saturday and Sunday/.test(document.querySelector('#wkRev .wkr-dots').getAttribute('aria-label'))),tag+' dots described for screen readers');
 const lay=await p.evaluate(()=>{const c=document.querySelector('#wkRev').getBoundingClientRect(),els=[...document.querySelectorAll('#wkRev *')].filter(e=>e.children.length===0&&e.textContent.trim());return {sx:scrollX,over:els.filter(e=>{const r=e.getBoundingClientRect();return r.right>c.right+1||r.left<c.left-1}).map(e=>e.textContent.slice(0,20)),x:document.querySelector('#wkrX').getBoundingClientRect().height,sh:document.querySelector('#wkrShare').getBoundingClientRect().height}});
 ok(lay.sx===0&&!lay.over.length&&lay.x>=40&&lay.sh>=(w<800?44:30),tag+' nothing spills out; buttons big enough '+JSON.stringify(lay));
 const ax=await axe(p,'#wkRev');ok(!ax.length,tag+' axe '+ax);
 ok(await p.evaluate(()=>document.querySelector('#wkRev .wkr-dots i').getAnimations().length>0||document.querySelector('#wkRev').classList.contains('wkr-in')),tag+' dots pop in');
 await shot(p,tag+'-1-week');
 if(w>800){await p.focus('#wkrX');await p.keyboard.press('Enter')}else await p.tap('#wkrX');await p.waitForFunction(()=>!document.querySelector('#wkRev'),null,{timeout:2500}).catch(()=>{});
 ok(!(await p.$('#wkRev'))&&(await p.evaluate(()=>localStorage.getItem('lamp-wkr-x')))==='2026-11-16',tag+' X hides it for that week');
 await p.reload();await p.waitForTimeout(2000);ok(!(await p.$('#wkRev')),tag+' still hidden after a reload');
 ok(!errs.length,tag+' no errors '+errs.join(' / '));await ctx.close()}
// 2. when it does not show
for(const [when,why,st] of [['2026-11-22T11:00:00+02:00','Sunday morning'],['2026-11-21T15:00:00+02:00','Saturday'],['2026-11-24T08:00:00+02:00','Tuesday'],['2026-11-23T07:00:00+02:00','an empty week',{done:{},settings:{onboarded:true,welcomed:true,intro:false,hsTip:1}}],['2026-12-07T07:00:00+02:00','the month nudge is up',{...STW,done:{...W,6:'2026-11-30T08:00:00+02:00',7:'2026-12-02T08:00:00+02:00'}}]]){
 const {ctx,p,errs}=await open({w:390,h:844,cs:'light',st:st||STW,now:when});ok(!(await p.$('#wkRev')),'not shown on '+why);if(why==='the month nudge is up')ok(!!(await p.$('#mTeaser')),'the month nudge is there instead');ok(!errs.length,'no errors '+errs.join(' / '));await ctx.close()}
// 3. a week below the goal, and Share
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',now:'2026-11-23T07:00:00+02:00',st:{...STW,done:{1:W[1],2:W[2]},qt:{},notes:{},pl:{},ex:{}}});const t=await card(p);
 ok(/2 reading days/.test(t)&&/2 \| Chapters/.test(t)&&/2 of your 4 days\. This is a fresh week\./.test(t)&&!/more reading day/.test(t)&&!/Quiet time/.test(t),'below the goal: kind words, no empty stats '+t.slice(0,160));
 await p.evaluate(()=>{navigator.share=async o=>{window.__sh=o.text}});await p.tap('#wkrShare');await p.waitForTimeout(300);
 ok(/^My week in Lamp \(16–22 November\): 2 chapters on 2 days\. http/.test(await p.evaluate(()=>window.__sh||'')),'Share sends a short line '+(await p.evaluate(()=>window.__sh)));
 ok(!errs.length,'no errors '+errs.join(' / '));await ctx.close()}
// 4. feel: today's empty dot calls gently (motion on), not once read, not with reduced motion
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',now:'2026-11-24T08:00:00+02:00',st:STW,rm:'no-preference'});await p.waitForTimeout(300);
 const a=await p.evaluate(()=>{const i=document.querySelector('.wks-d li.now i');return {n:i.getAnimations().filter(x=>x.animationName==='wksCall').length,it:getComputedStyle(i).animationIterationCount}});
 ok(a.n===1&&a.it==='3',"today's empty dot pulses 3 times "+JSON.stringify(a));await ctx.close()}
{const {ctx,p}=await open({w:390,h:844,cs:'light',now:'2026-11-24T08:00:00+02:00',st:STW,rm:'reduce'});ok(await p.evaluate(()=>getComputedStyle(document.querySelector('.wks-d li.now i')).animationName)==='none','no pulse with reduced motion');await ctx.close()}
{const {ctx,p}=await open({w:390,h:844,cs:'light',now:'2026-11-22T15:00:00+02:00',st:STW,rm:'no-preference'});ok(await p.evaluate(()=>getComputedStyle(document.querySelector('.wks-d li.now i')).animationName)==='none','no pulse once today is read');await ctx.close()}
// 5. accuracy: Connections 41-60
{const C=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8')).conn;
 const T=["Elijah's story|Ravens|Zarephath|Broom tree|Whirlwind","Jonah's story|Tarshish|Joppa|Great fish|Nineveh","Noah's story|Gopher wood|Rainbow|Olive leaf|Flood","The birth of Jesus|Manger|Shepherds|Magi|Star","On the day Jesus was crucified|Thorns|Sour wine|Spear|Purple robe","The Last Supper|Cup|Basin|Towel|Upper room","Blessed are the...|Meek|Merciful|Peacemakers|Persecuted","Foundation stones of the new Jerusalem|Jasper|Sapphire|Emerald|Topaz","Gates in Nehemiah's wall|Sheep Gate|Fish Gate|Valley Gate|Dung Gate","Jesus' early years|Bethlehem|Egypt|Nazareth|Temple","Gifts for the prodigal son|Robe|Ring|Sandals|Fattened calf","Parables in Matthew 13|Mustard seed|Leaven|Pearl|Net","Sons of David|Absalom|Amnon|Solomon|Adonijah","Saul's children|Jonathan|Michal|Merab|Ish-bosheth","Sons of Aaron|Nadab|Abihu|Eleazar|Ithamar","Led the return from exile|Ezra|Nehemiah|Zerubbabel|Jeshua","Gifts of the Spirit in 1 Corinthians 12|Healing|Miracles|Prophecy|Tongues","Joseph's story|Pit|Silver cup|Dreams|Potiphar","Places Paul visited|Lystra|Derbe|Berea|Athens","Moses' family|Jochebed|Amram|Zipporah|Gershom"];
 ok(T.every((x,i)=>[C[40+i].t,...C[40+i].w].join('|')===x),'Connections 41-60 titles and words as checked');
 const V=[['1KI.17.4','ravens'],['1KI.17.9','Zarephath'],['1KI.19.4','broom tree'],['2KI.2.11','whirlwind'],['JON.1.3','Tarshish'],['JON.1.3','Joppa'],['JON.1.17','great fish'],['JON.1.2','Nineveh'],['GEN.6.14','gopher wood'],['GEN.9.13','rainbow'],['GEN.8.11','olive leaf'],['GEN.7.6','floodwaters'],['LUK.2.7','manger'],['LUK.2.8','shepherds'],['MAT.2.1','Magi'],['MAT.2.2','star'],['MAT.27.29','thorns'],['MAT.27.48','sour wine'],['JHN.19.34','spear'],['JHN.19.2','purple robe'],['LUK.22.20','cup'],['JHN.13.5','basin'],['JHN.13.4','towel'],['LUK.22.12','upper room'],['MAT.5.5','meek'],['MAT.5.7','merciful'],['MAT.5.9','peacemakers'],['MAT.5.10','persecuted'],['REV.21.19','jasper'],['REV.21.19','sapphire'],['REV.21.19','emerald'],['REV.21.20','topaz'],['NEH.3.1','Sheep Gate'],['NEH.3.3','Fish Gate'],['NEH.3.13','Valley Gate'],['NEH.3.14','Dung Gate'],['MAT.2.1','Bethlehem'],['MAT.2.14','Egypt'],['MAT.2.23','Nazareth'],['LUK.2.46','temple'],['LUK.15.22','robe'],['LUK.15.22','ring'],['LUK.15.22','sandals'],['LUK.15.23','fattened calf'],['MAT.13.31','mustard seed'],['MAT.13.33','leaven'],['MAT.13.46','pearl'],['MAT.13.47','net'],['2SA.3.2','Amnon'],['2SA.3.3','Absalom'],['2SA.3.4','Adonijah'],['1SA.14.49','Jonathan'],['1SA.14.49','Michal'],['1SA.14.49','Merab'],['2SA.2.8','Ish-bosheth'],['EXO.6.23','Nadab and Abihu, Eleazar and Ithamar'],['EZR.3.2','Jeshua'],['EZR.3.2','Zerubbabel'],['EZR.7.1','Ezra'],['1CO.12.9','healing'],['1CO.12.10','miracles'],['1CO.12.10','prophecy'],['1CO.12.10','tongues'],['GEN.37.24','pit'],['GEN.44.2','cup, the silver one'],['GEN.37.5','dream'],['GEN.39.1','Potiphar'],['ACT.14.6','Lystra and Derbe'],['ACT.17.10','Berea'],['ACT.17.15','Athens'],['EXO.6.20','Amram married his father’s sister Jochebed'],['EXO.2.21','Zipporah'],['EXO.2.22','Gershom'],['JON.4.6','appointed a vine'],['GEN.37.3','robe of many colors'],['MRK.15.23','myrrh'],['MAT.27.45','darkness'],['1KI.18.19','Mount Carmel']];
 const bad=V.filter(([r,k])=>{const [b,c,v]=r.split('.');return !(BSB(b)[c-1]?.[v-1]||'').includes(k)}).map(x=>x.join(' '));ok(!bad.length,`${V.length} facts read in the BSB `+bad.join(' / '));
 ok(C.slice(40,60).filter((g,i)=>i!==14).every(g=>Array.isArray(g.x)&&g.x.length),'groups 41-60 list other words that also fit (except the sons of Aaron)')}
{const {ctx,p,errs}=await open({w:1440,h:900,cs:'light'});
 const r=await p.evaluate(async()=>{const F=await loadFun(),lw=a=>(a||[]).map(w=>w.toLowerCase());let bad=[],seen=new Set();
  for(let d=0;d<4000;d++){const G=cnPick(F.conn,rngFor('conn-'+d));if(G.length!==4)bad.push(d+' has '+G.length);G.forEach(g=>seen.add(g.t));
   for(const a of G)for(const b of G)if(a!==b){const hit=lw(a.w).filter(w=>lw(b.w).includes(w)||lw(b.x).includes(w));if(hit.length)bad.push(d+': '+a.t+' / '+b.t+' '+hit)}}
  const pair=(t1,t2)=>{for(let d=0;d<4000;d++){const T=cnPick(F.conn,rngFor('conn-'+d)).map(g=>g.t);if(T.includes(t1)&&T.includes(t2))return d}return -1};
  return {bad:bad.slice(0,5),n:bad.length,seen:seen.size,all:F.conn.length,a:pair("Noah's story","In the tabernacle"),b:pair("Jonah's story","Jesus said 'I am the...'"),c:pair("Joseph's story","Gifts for the prodigal son"),d:pair("Elijah's story","Mountains"),e:pair("The birth of Jesus","Fragrant spices and perfumes"),f:pair("Moses' family","Called prophetesses")}});
 ok(!r.n,'4000 days: every grid has 4 groups and no word fits two of them '+r.bad.join(' / '));ok(r.seen===r.all,`every group still turns up (${r.seen} of ${r.all})`);
 ok([r.a,r.b,r.c,r.d,r.e,r.f].every(x=>x<0),'Ark, Vine, Robe, Carmel, Myrrh and Miriam never sit on a grid with a second group they fit '+JSON.stringify(r));
 ok(!errs.length,'no errors '+errs.join(' / '));await ctx.close()}
console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS');await b.close();process.exit(fails?1:0)})();
