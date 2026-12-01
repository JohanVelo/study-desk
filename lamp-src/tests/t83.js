// v68: Old Testament parallels at the end of Samuel, Kings, Chronicles, Isaiah, Jeremiah and Psalms chapters; Back returns to the spot you left
// accuracy: 37 events, every range in bounds and sharing wording with its partner in the BSB
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s83',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s83/${n}.png`})};
const rd=async(p,b,c)=>{await p.evaluate(([b,c])=>openPassage(passFor(b,c)),[b,c]);await p.waitForTimeout(2000)};
const g4=t=>{const w=t.toLowerCase().replace(/[^a-z ]/g,' ').split(/\s+/).filter(Boolean);const s=new Set();for(let i=0;i+3<w.length;i++)s.add(w.slice(i,i+4).join(' '));return s};
const rtext=r=>{const [b,c,v]=r.split('.');const [a,z]=v.split('-').map(Number);const ch=BSB(b)[c-1];return {ok:!!ch&&z<=ch.length&&a>=1&&a<=z,t:(ch||[]).slice(a-1,z).join(' ')}};

// 1. accuracy: every range is in its chapter and shares wording with the first account
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light'});
 const OP=await p.evaluate(()=>OPAR);
 ok(OP.length===37,'37 Old Testament events: '+OP.length);
 const bad=[];for(const [t,rs] of OP){if(rs.length<2||new Set(rs).size!==rs.length)bad.push(t+' too few');const f=rtext(rs[0]);const g=g4(f.t);
   for(const r of rs){const x=rtext(r);if(!x.ok){bad.push(r+' out of range');continue}if(r===rs[0])continue;const n=[...g4(x.t)].filter(s=>g.has(s)).length;if(n<4)bad.push(r+' shares only '+n)}}
 ok(!bad.length,'every range is real and repeats wording from its partner: '+bad.join('; '));
 const KEY=[['1CH.10.1-12','Gilboa'],['1CH.11.4-9','Jebus'],['1CH.13.5-14','Obed-edom'],['1CH.15.25-29','Michal looked down'],['2CH.1.3-13','Gibeon'],['2CH.24.4-14','repair'],['2CH.32.1-19','Sennacherib'],['2CH.32.20-23','angel'],['2CH.32.24-26','mortally ill'],['2CH.35.1-19','Passover'],['2CH.35.20-24','Megiddo'],['2CH.36.17-21','Chaldeans'],['ISA.38.1-8','ten steps'],['JER.52.4-27','Zedekiah'],['PSA.18.1-50','my rock'],['PSA.105.1-15','Abraham']];
 for(const [r,w] of KEY)ok(rtext(r).t.includes(w),`${r} says "${w}"`);
 ok(!errs.length,'no page errors');await ctx.close()}

// 2. the box in the reader, 4 sizes
for(const [w,h,cs] of [[390,844,'light'],[1440,900,'dark'],[390,844,'dark'],[1440,900,'light']]){const dev=w<800?'phone':'desk',tag=dev+'-'+cs;
 const {ctx,p,errs}=await open({w,h,cs,rm:'no-preference'});
 await rd(p,'2SA',5);
 const t=await txt(p,'.gpar');
 ok(/Also told in other books/i.test(t)&&/David made king over all Israel.*verses 1–3.*1 Chronicles 11:1–3/.test(t)&&/David takes Jerusalem.*verses 6–10.*1 Chronicles 11:4–9/.test(t)&&/David defeats the Philistines.*verses 17–25.*1 Chronicles 14:8–17/.test(t)&&/Chronicles retells much of Samuel and Kings/.test(t),tag+' 2 Samuel 5: four events with Chronicles, in verse order: '+t.slice(0,160));
 const ch=await p.evaluate(()=>[...document.querySelectorAll('.gpar [data-gpo]')].map(b=>{const r=b.getBoundingClientRect();return r.height>=44&&r.right<=innerWidth}));ok(ch.length===4&&ch.every(Boolean),tag+' 4 links, 44 px, on screen');
 await p.evaluate(()=>document.querySelector('.gpar').scrollIntoView({block:'center'}));await p.waitForTimeout(300);
 const ax=await axe(p,'.gpar');ok(!ax.length,tag+' axe '+ax);
 await shot(p,tag+'-1-box');
 // go and come back
 const y0=await p.evaluate(()=>$('#rScroll').scrollTop);
 await p.focus('[data-gpo="1CH.14.8-17"]');await p.keyboard.press('Enter');await p.waitForTimeout(2000);
 const r=await p.evaluate(()=>({b:R.p.book,c:R.p.ch,n:document.querySelectorAll('#scr .v.rng').length,back:document.querySelector('#rBack')?.textContent.trim()}));
 ok(r.b==='1CH'&&r.c===14&&r.n===10&&/2 Samuel 5/.test(r.back||''),tag+' the link opens 1 Chronicles 14 with verses 8–17 marked and a Back to 2 Samuel 5 '+JSON.stringify(r));
 if(cs==='light'&&w<800)await shot(p,tag+'-2-other');
 await p.click('#rBack');await p.waitForTimeout(1800);
 const bk=await p.evaluate(()=>{const g=document.querySelector('#gpar').getBoundingClientRect();return {b:R.p.book,c:R.p.ch,y:$('#rScroll').scrollTop,vis:g.top<innerHeight&&g.bottom>0,res:!!document.querySelector('#rRes')}});
 ok(bk.b==='2SA'&&bk.c===5&&Math.abs(bk.y-y0)<30&&bk.vis&&!bk.res,tag+` Back returns to the same spot (${y0} → ${bk.y}), box in view, no 'pick up' offer`);
 ok(!errs.length,tag+' no page errors '+errs.join(';'));await ctx.close()}

// 3. other chapters
{const {ctx,p,errs}=await open({w:1440,h:900,cs:'light'});
 await rd(p,'PSA',18);let t=await txt(p,'.gpar');ok(/David's song of deliverance/.test(t)&&/2 Samuel 22:1–51/.test(t),'Psalm 18 points to 2 Samuel 22: '+t.slice(0,90));
 await rd(p,'PSA',14);t=await txt(p,'.gpar');ok(/Psalm 53:1–6/.test(t),'Psalm 14 points to Psalm 53 (called Psalm, not Psalms)');
 await rd(p,'2KI',18);t=await txt(p,'.gpar');ok(/Isaiah 36:1–22/.test(t)&&/2 Chronicles 32:1–19/.test(t),'2 Kings 18 points to Isaiah 36 and 2 Chronicles 32');
 await rd(p,'2CH',32);ok((await p.$$eval('.gpar li',l=>l.length))===3,'2 Chronicles 32: three events');
 await rd(p,'JER',52);ok(/Jerusalem falls/.test(await txt(p,'.gpar')),'Jeremiah 52: Jerusalem falls');
 await rd(p,'2SA',9);ok(!(await p.$('.gpar')),'2 Samuel 9: nothing shared, no box');
 await rd(p,'GEN',1);ok(!(await p.$('.gpar')),'Genesis 1: no box');
 await rd(p,'MRK',6);ok(/Also told in the other Gospels/i.test(await txt(p,'.gpar')),'the Gospels keep their own heading');
 // two steps deep, two Backs
 await rd(p,'2KI',19);await p.evaluate(()=>{$('#rScroll').scrollTop=600});await p.waitForTimeout(200);const ya=await p.evaluate(()=>$('#rScroll').scrollTop);
 await p.evaluate(()=>document.querySelector('[data-gpo="ISA.37.1-38"]').click());await p.waitForTimeout(1800);await p.evaluate(()=>{$('#rScroll').scrollTop=300});await p.waitForTimeout(200);const yb=await p.evaluate(()=>$('#rScroll').scrollTop);
 await p.evaluate(()=>document.querySelector('.gpar [data-gpo="2CH.32.20-23"]').click());await p.waitForTimeout(1800);
 ok(await p.evaluate(()=>R.p.book==='2CH'&&R.stack.length===2&&R.ys.length===2),'two links deep: two places remembered');
 await p.click('#rBack');await p.waitForTimeout(1600);const b1=await p.evaluate(()=>[R.p.book,$('#rScroll').scrollTop]);
 await p.click('#rBack');await p.waitForTimeout(1600);const b2=await p.evaluate(()=>[R.p.book,$('#rScroll').scrollTop]);
 ok(b1[0]==='ISA'&&Math.abs(b1[1]-yb)<30&&b2[0]==='2KI'&&Math.abs(b2[1]-ya)<30,`each Back lands where you were (${yb}/${b1[1]}, ${ya}/${b2[1]})`);
 // next chapter after a link: no stale spot
 await p.evaluate(()=>document.querySelector('[data-gpo="ISA.37.1-38"]').click());await p.waitForTimeout(1800);
 ok(await p.evaluate(()=>R.ys.length===R.stack.length),'places and Back stack stay in step');
 ok(!errs.length,'no page errors '+errs.join(';'));await ctx.close()}
console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASSED');await b.close();process.exit(fails?1:0)})();
