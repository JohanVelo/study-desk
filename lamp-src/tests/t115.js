// v100: Play our year (the group year as a story); feel: swipe a story down to close or sideways to move; content: plagues of Egypt and seven churches added to Lists by heart
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
fs.mkdirSync(__dirname+'/s115',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s115/${n}.png`})};
const nz=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d"]/g,'').replace(/\u2026/g,'').replace(/[.,;:!?]/g,'').replace(/\s+/g,' ').trim();
const toG=async p=>{await p.evaluate(()=>setView('group'));await p.waitForTimeout(1500)};
const J2='2027-01-02T19:00:00+02:00';
const slide=p=>p.evaluate(()=>document.querySelector('#stStage')?.innerText.replace(/\n/g,' | ')||'');
const spy=p=>p.evaluate(()=>{window.__sm=null;window.shareMilestone=m=>{window.__sm=m;return Promise.resolve()}});
// 1. Play our year on 4 sizes (January: last year's story)
for(const [w,h,cs] of [[390,844,'light'],[390,844,'dark'],[1440,900,'light'],[1440,900,'dark']]){const tag=`${w}-${cs}`,dev=w<800?'phone':'desk';
 const {ctx,p,errs}=await open({w,h,cs,now:J2});await toG(p);
 const bb=await p.evaluate(()=>{const b=document.querySelector('#gyrPlay');if(!b)return null;const r=b.getBoundingClientRect();return [b.textContent.trim(),r.height,r.right<=innerWidth+.5,r.left>=0]});
 ok(bb&&bb[0]==='Play our year'&&bb[1]>=44&&bb[2]&&bb[3],tag+' Play our year button, 44 px, fits '+JSON.stringify(bb));
 await p.evaluate(()=>document.querySelector('#gYr').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-0-card`);let ax=await axe(p,'#gYr');ok(!ax.length,tag+' axe card '+ax);
 await p.click('#gyrPlay');await p.waitForSelector('#lstory');
 ok(await p.evaluate(()=>document.querySelector('#lstory').getAttribute('aria-label'))==='Our 2026 together',tag+' story is labelled Our 2026 together');
 const n=await p.evaluate(()=>document.querySelectorAll('#lstory .st-bars i').length);ok(n===7,tag+' 7 slides '+n);
 const T=[];for(let i=0;i<n;i++){await p.waitForTimeout(150);T.push(await slide(p));if(i===0)await shot(p,`${dev}-${cs}-1-open`);if(i===5){await shot(p,`${dev}-${cs}-2-who`);ok(await p.evaluate(()=>document.querySelectorAll('#stStage .st-faces li').length)===3,tag+' three faces')}if(i<n-1)await p.keyboard.press('ArrowRight')}
 ok(/Our 2026 together/i.test(T[0])&&/Thursday group/.test(T[0])&&/3 of you took part\./.test(T[0])&&!/so far/.test(T[0]),tag+' opening '+T[0]);
 ok(/Weeks we studied/i.test(T[1])&&/\b2\b/.test(T[1])&&/The fullest was/.test(T[1])&&/4 answers/.test(T[1]),tag+' weeks '+T[1]);
 ok(/Answers shared/i.test(T[2])&&/\b5\b/.test(T[2]),tag+' answers '+T[2]);
 ok(/Prayer requests/i.test(T[3])&&/\b3\b/.test(T[3])&&/3 were marked answered, 2 with news of how God answered\./.test(T[3]),tag+' prayers '+T[3]);
 ok(/Praise/i.test(T[4])&&/Once you praised God with each other/.test(T[4]),tag+' praise '+T[4]);
 ok(/Who took part/i.test(T[5])&&/^You, /m.test(T[5].split(' | ').find(x=>/^You/.test(x))||'')&&!/Private|Hidden/.test(T[5]),tag+' who took part (no one who only sent name-hidden requests) '+T[5]);
 ok(/Into 2027 together/i.test(T[6])&&/The LORD has done great things for us; we are filled with joy\./.test(T[6])&&/Psalm 126:3/.test(T[6]),tag+' end with Psalm 126:3 '+T[6]);
 ax=await axe(p,'#lstory');ok(!ax.length,tag+' axe story end '+ax);await shot(p,`${dev}-${cs}-3-end`);
 await spy(p);await p.click('#stShare');await p.waitForTimeout(200);const m=await p.evaluate(()=>window.__sm);ok(m&&m.rows&&/Our year together . 2026/.test(m.k)&&m.t==='Thursday group',tag+' Share makes the group picture '+JSON.stringify(m&&{k:m.k,t:m.t}));
 await p.click('#stDone');await p.waitForTimeout(300);ok(!(await p.$('#lstory')),tag+' Done closes it');
 ok(!errs.length,tag+' no page errors '+errs.join(' | '));await ctx.close()}
// 2. December; and the personal story is unchanged
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light'});await toG(p);await p.click('#gyrPlay');await p.waitForSelector('#lstory');
 ok(/3 of you took part\./.test(await slide(p)),'December: 3 of you took part (like Play your year, no "so far" in December)');for(let i=0;i<6;i++)await p.keyboard.press('ArrowRight');ok(/Into 2027 together/i.test(await slide(p)),'December end looks to 2027');
 await p.keyboard.press('Escape');await p.waitForTimeout(200);ok(!(await p.$('#lstory')),'Escape closes');
 await p.evaluate(()=>openStory(2026));ok(await p.evaluate(()=>document.querySelector('#lstory').getAttribute('aria-label'))==='Your 2026 with Lamp'&&!(await p.evaluate(()=>ST.g)),'Play your year still plays your own year');
 await p.evaluate(()=>closeStory());ok(!errs.length,'no page errors '+errs);await ctx.close()}
// 3. feel: swipe with motion on
{const {ctx,p,errs}=await open({w:390,h:844,cs:'dark',now:J2,rm:'no-preference'});await toG(p);await p.evaluate(()=>openStory(2026,true));await p.waitForTimeout(700);
 const sw=async(x0,y0,x1,y1,hold)=>{await p.mouse.move(x0,y0);await p.mouse.down();for(let k=1;k<=8;k++){await p.mouse.move(x0+(x1-x0)*k/8,y0+(y1-y0)*k/8);await p.waitForTimeout(16)}if(hold)await hold();await p.mouse.up()};
 await sw(350,450,270,455);await p.waitForTimeout(300);ok(await p.evaluate(()=>ST.i)===1,'swipe left moves on exactly one slide');
 await sw(120,450,260,450);await p.waitForTimeout(300);ok(await p.evaluate(()=>ST.i)===0,'swipe right goes back');
 await p.mouse.click(300,450);await p.waitForTimeout(300);ok(await p.evaluate(()=>ST.i)===1,'a tap on the right still moves on');
 await p.waitForTimeout(400);
 let mid=null;await sw(200,300,205,520,async()=>{mid=await p.evaluate(()=>{const e=document.querySelector('#lstory');return [e.classList.contains('st-drag'),e.style.transform,+e.style.opacity]})});
 ok(mid&&mid[0]&&/translateY\(1\d\dpx\)/.test(mid[1])&&mid[2]<1,'the story follows the finger down '+JSON.stringify(mid));
 ok(await p.evaluate(()=>!!document.getAnimations().find(a=>a.id==='stout')),'and slides away');await p.waitForTimeout(500);ok(!(await p.$('#lstory')),'swipe down closes the story');
 await p.evaluate(()=>openStory(2026,true));await p.waitForTimeout(500);await sw(200,300,205,350);await p.waitForTimeout(500);
 ok(await p.evaluate(()=>{const e=document.querySelector('#lstory');return !!e&&!e.classList.contains('st-drag')&&e.style.transform===''}),'a short pull springs back and keeps it open');
 await p.evaluate(()=>closeStory());ok(!errs.length,'no page errors '+errs);await ctx.close()}
// 4. reduced motion: no following, swipe down still closes at once
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',now:J2});await toG(p);await p.evaluate(()=>openStory(2026,true));await p.waitForTimeout(300);
 await p.mouse.move(200,300);await p.mouse.down();for(let k=1;k<=8;k++)await p.mouse.move(202,300+k*28);
 ok(await p.evaluate(()=>document.querySelector('#lstory').style.transform==='') ,'reduced motion: the story does not follow the finger');
 await p.mouse.up();await p.waitForTimeout(100);ok(!(await p.$('#lstory')),'reduced motion: swipe down closes at once');
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
// 5. content: two new lists by heart
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light'});
 const L=await p.evaluate(()=>LBH.filter(l=>l.k==='plg'||l.k==='chu'));ok(L.length===2&&L[0].it.length===10&&L[1].it.length===7,'plagues (10) and churches (7)');
 const bad=[];for(const l of L)for(const [lab,ref,q] of l.it){const m=/^(\w+) (\d+):(\d+)$/.exec(ref);const t=BSB(m[1])[+m[2]-1][+m[3]-1];for(const part of q.split('\u2026').map(nz).filter(Boolean))if(!nz(t).includes(part))bad.push(ref);
  if(l.k==='chu'&&!t.includes(lab))bad.push(ref+' does not name '+lab)}
 ok(!bad.length,'every line is in its BSB verse, and each church is named in its verse '+bad.join(' / '));
 const KEY={'Water turned to blood':'blood','Frogs':'frogs','Gnats':'gnats','Flies':'flies','The livestock die':'livestock','Boils':'boils','Hail':'hail','Locusts':'locusts','Darkness':'darkness','Death of the firstborn':'firstborn'};
 ok(L[0].it.every(([lab,,q])=>nz(q).includes(KEY[lab])),'each plague line says its plague');
 ok(JSON.stringify(L[0].it.map(x=>x[1]))===JSON.stringify(['EXO 7:20','EXO 8:6','EXO 8:17','EXO 8:24','EXO 9:6','EXO 9:10','EXO 9:23','EXO 10:13','EXO 10:22','EXO 12:29']),'plagues in Exodus order');
 await p.evaluate(()=>{setView('learn');setLtab('library')});await p.waitForTimeout(700);ok(await p.evaluate(()=>document.querySelectorAll('#lbhC [data-lbh]').length)===9,'9 lists on the card');
 await p.evaluate(()=>openLBH('chu'));await p.waitForTimeout(500);const t=await txt(p,'#lbh');ok(/seven churches/i.test(t)&&/Laodicea/.test(t)&&/western Turkey/.test(t),'churches sheet shows the list '+t.slice(0,160));
 await shot(p,'phone-light-4-churches');const ax=await axe(p,'#lbh');ok(!ax.length,'axe churches '+ax);
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASS');await b.close();process.exit(fails?1:0)})();
