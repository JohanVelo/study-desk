const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
fs.mkdirSync(__dirname+'/s98',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s98/${n}.png`})};
const toG=async p=>{await p.evaluate(()=>setView('group'));await p.waitForTimeout(1500)};


const savePic=(pic,n)=>fs.writeFileSync(`${__dirname}/s98/${n}.png`,Buffer.from(pic.url.split(',')[1],'base64'));
// 1. accuracy: the 60 event questions
{const Q=BANK.q.filter(x=>x.c==='events');const bad=[];for(const x of Q){const [bk,c,v]=x.ref.split('.');const t=(BSB(bk)[c-1]||[])[v-1];if(!t)bad.push(x.ref)}
 ok(Q.length===60&&!bad.length,'events: all 60 refs are real BSB verses '+bad);
 const by=r=>Q.find(x=>x.ref===r),n=s=>s.toLowerCase().replace(/[’‘]/g,"'");
 const lad=by('GEN.28.12'),fire=by('1KI.18.38'),tem=by('2KI.25.9'),job=by('JOB.1.21');
 ok(lad.a[0]==='Angels going up and down a ladder to heaven'&&n(BSB('GEN')[27][11]).includes('going up and down the ladder'),'Jacob: the ladder, as in Genesis 28:12');
 ok(fire.a[0]==='The sacrifice, wood, stones and dust'&&fire.f.includes('licked up the water in the trench')&&n(BSB('1KI')[17][37]).includes('the stones, and the dust'),'Carmel: sacrifice, wood, stones and dust (1 Kings 18:38)');
 ok(tem.f.startsWith('Nebuzaradan, captain of the guard')&&n(BSB('2KI')[24][7]).includes('nebuzaradan captain of the guard'),'temple: Nebuzaradan named as in 2 Kings 25:8');
 ok(job.f==='In all this, Job did not sin or charge God with wrongdoing (1:22).'&&n(BSB('JOB')[0][21]).includes('did not sin or charge god with wrongdoing'),'Job: 1:22 in BSB words');
 ok(JSON.stringify(BANK)===JSON.stringify(JSON.parse(BANK2)),'source and deployed banks are the same')}

// 2. Share as a picture on 4 sizes
for(const [w,h,cs,rm] of [[390,844,'light','no-preference'],[390,844,'dark'],[1440,900,'light'],[1440,900,'dark','no-preference']]){const tag=`${w}-${cs}`,dev=w<800?'phone':'desk';
 const {ctx,p,errs}=await open({w,h,cs,rm});await p.evaluate(()=>{window.__gf=0;new MutationObserver(()=>{const n=document.getAnimations().filter(a=>a.id==='gyrf').length;if(n>window.__gf)window.__gf=n}).observe(document.body,{subtree:true,childList:true});setInterval(()=>{const n=document.getAnimations().filter(a=>a.id==='gyrf').length;if(n>window.__gf)window.__gf=n},30)});await toG(p);
 if(rm){const an=await p.evaluate(()=>window.__gf);ok(an===3,tag+' the faces of those who took part pop in one by one '+an);await p.waitForTimeout(1200)}
 else{await p.waitForTimeout(300);ok(await p.evaluate(()=>document.getAnimations().filter(a=>a.id==='gyrf').length===0),tag+' reduced motion: faces appear at once')}
 const bb=await p.evaluate(()=>[...document.querySelectorAll('#gYr .gyr-act .btn')].map(b=>{const r=b.getBoundingClientRect();return [b.textContent.trim(),Math.round(r.height),r.right<=innerWidth+.5,r.left>=0]}));
 ok(bb.length===3&&bb[1][0]==='Share as a picture'&&bb[2][0]==='Play our year'&&bb.every(x=>x[1]>=44&&x[2]&&x[3]),tag+' two share buttons, 44 px, fit the screen '+JSON.stringify(bb));
 await p.evaluate(()=>document.querySelector('#gYr').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-1-buttons`);
 const ax=await axe(p,'#gYr');ok(!ax.length,tag+' axe: Our year together '+ax);
 await p.focus('#gyrPic');await p.keyboard.press('Enter');await p.waitForFunction(()=>window.__pic,null,{timeout:8000});const pic=await p.evaluate(()=>window.__pic);const sh=await p.evaluate(()=>window.__sh);
 ok(pic.name==='lamp-our-2026.png'&&pic.type==='image/png'&&pic.size>30000,tag+' the picture is a PNG named lamp-our-2026.png '+pic.name+' '+pic.size);
 ok(/^Our 2026 in Lamp \(Thursday group\)/.test(sh)&&!/Sarah|Pieter|Lerato|Hidden/.test(sh),tag+' its message names nobody');
 const dim=await p.evaluate(u=>new Promise(r=>{const i=new Image();i.onload=()=>r([i.width,i.height]);i.src=u}),pic.url);ok(dim[0]===1080&&dim[1]===1350,tag+' 1080 by 1350 '+dim);
 if(w===390&&cs==='light')savePic(pic,'picture-our-year');
 ok(await p.evaluate(()=>document.activeElement?.id==='gyrPic'&&!document.querySelector('#gyrPic').hasAttribute('aria-busy')),tag+' focus stays on the button and it is ready again');
 if(w===390&&cs==='light'){await p.evaluate(()=>{window.__pic=null});await p.evaluate(()=>shareMilestone({n:12,unit:'chapters read',t:'My Lamp story'}));const m=await p.evaluate(()=>window.__pic);
  ok(m&&m.name==='lamp-milestone.png'&&m.size>30000,'the old milestone picture still works '+(m&&m.name));savePic(m,'picture-milestone')}
 ok(!errs.length,tag+' no page errors '+errs.join(' | '));await ctx.close()}

{const {ctx,p,errs}=await open({w:390,h:844,cs:'light'});await toG(p);await p.evaluate(()=>{G.meta.name='The Wednesday evening young adults Bible study group of Pinelands';window.__pic=null});
 await p.evaluate(()=>shareMilestone(gyrPic(gyrData(2026))));const m=await p.evaluate(()=>window.__pic);savePic(m,'picture-long-name');ok(m&&m.size>30000,'a long group name still makes a picture');ok(!errs.length,'no page errors');await ctx.close()}
await b.close();console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS')})();
