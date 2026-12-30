const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
fs.mkdirSync(__dirname+'/s99',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s99/${n}.png`})};
const ST0={done:{1:'2026-12-10T08:00:00+02:00'},settings:{onboarded:true,welcomed:true,intro:false,hsTip:1}};
const srch=async(p,q)=>{await p.fill('#srchQ',q);await p.waitForFunction(()=>!document.querySelector('#sres .wbprog')&&document.querySelector('#sres .grp,#sres p'),null,{timeout:30000});await p.waitForTimeout(500)};
const toAll=async p=>{await p.locator('[data-search]:visible').first().click();await p.waitForTimeout(400);await p.click('[data-scope="all"]');await p.waitForTimeout(400)};
// truth: count verses with "jabez" and "melchizedek" straight from the files
const BOOKS="GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV".split(' ');
const ALL={};BOOKS.forEach(c=>ALL[c]=BSB(c));
const count=w=>{const r={};let n=0;BOOKS.forEach(c=>ALL[c].forEach(ch=>ch.forEach(v=>{if((v||'').toLowerCase().replace(/[‘’]/g,"'").includes(w)){n++;r[c]=(r[c]||0)+1}})));return [n,r]};

// 1. accuracy: the 37 book questions
{const Q=BANK.q.filter(x=>x.c==='books');const bad=[];for(const x of Q){const [bk,c,v]=x.ref.split('.');if(!(BSB(bk)[c-1]||[])[v-1])bad.push(x.ref)}
 ok(Q.length===37&&!bad.length,'books: all 37 refs are real BSB verses '+bad);
 const by=r=>Q.find(x=>x.ref===r),n=s=>s.toLowerCase().replace(/[‘’]/g,"'");
 ok(by('NUM.6.24').q.includes("'May the LORD bless you and keep you'")&&n(BSB('NUM')[5][23]).includes('may the lord bless you and keep you'),'blessing quoted in BSB words');
 ok(by('JOB.1.1').f.includes('out of the whirlwind (38:1)')&&n(BSB('JOB')[37][0]).includes('answered job out of the whirlwind'),'Job: the whirlwind, 38:1');
 ok(by('JOS.21.43').f.includes('Most of the tribes')&&n(BSB('JOS')[13][1]).includes('by lot for the nine and a half tribes'),'Joshua: most tribes by lot (14:2)');
 ok(/Greek word meaning 'origin'/.test(by('GEN.1.1').f)&&/often count seven/.test(by('JHN.6.35').f),'Genesis name and the seven I am sayings are hedged');
 ok(Q.every(x=>x.a.length===4&&new Set(x.a).size===4),'each book question has 4 different choices');
 ok(JSON.stringify(BANK)===JSON.stringify(JSON.parse(BANK2)),'source and deployed banks are the same')}

// 2. whole-Bible search on 4 sizes
const [nJ,rJ]=count('jabez'),[nM,rM]=count('melchizedek'),[nL]=count("lord's");
for(const [w,h,cs,rm] of [[390,844,'light','no-preference'],[390,844,'dark'],[1440,900,'light'],[1440,900,'dark','no-preference']]){const tag=`${w}-${cs}`,dev=w<800?'phone':'desk';
 const {ctx,p,errs}=await open({w,h,cs,rm,st:ST0});
 await p.locator('[data-search]:visible').first().click();await p.waitForTimeout(500);
 const sw=await p.evaluate(()=>[...document.querySelectorAll('.sscope [data-scope]')].map(b=>{const r=b.getBoundingClientRect();return [b.textContent,b.getAttribute('aria-pressed'),Math.round(r.height)]}));
 ok(sw.length===2&&sw[0][1]==='true'&&sw[1][0]==='Whole Bible'&&sw.every(x=>x[2]>=44),tag+' switch: Reading path first and on, both 44 px '+JSON.stringify(sw));
 // path mode unchanged: Melchizedek is not in the reading path's index, but shepherd is
 await p.fill('#srchQ','shepherd');await p.waitForTimeout(1500);
 ok(await p.evaluate(()=>!!document.querySelector('#sres [data-sday][data-sv]')&&!document.querySelector('#sres [data-wb]')),tag+' reading path search works as before');
 if(rm){await p.evaluate(()=>{window.__ind=[];const i=document.querySelector('.sscope i');window.__ind0=i.getBoundingClientRect().left})}
 await p.click('[data-scope="all"]');
 if(rm){/* v97: sample every frame for 0.6 s (one sample at 120 ms missed the slide when the whole-Bible load was busy) */const mid=await p.evaluate(()=>new Promise(res=>{const i=document.querySelector('.sscope i'),x0=window.__ind0,L=[],t0=performance.now();const f=()=>{L.push(i.getBoundingClientRect().left);if(performance.now()-t0<600)requestAnimationFrame(f);else{const e=L[L.length-1],m=L.find(v=>v>x0+2&&v<e-2);res([m??L[0],x0])}};f()}));await p.waitForTimeout(100);const end=await p.evaluate(()=>{const i=document.querySelector('.sscope i').getBoundingClientRect(),b=document.querySelector('[data-scope="all"]').getBoundingClientRect();return [i.left,b.left,i.width,b.width]});
  ok(mid[0]>mid[1]+2&&mid[0]<end[0]-2&&Math.abs(end[0]-end[1])<1.5&&Math.abs(end[2]-end[3])<1.5,tag+' the pill slides across to Whole Bible '+JSON.stringify([mid,end]))}
 await p.waitForFunction(()=>!document.querySelector('#sres .wbprog'),null,{timeout:30000});await p.waitForTimeout(500);
 ok(await p.evaluate(()=>localStorage.getItem('lamp-srch-all')==='1'&&/every verse/.test(document.querySelector('#srchQ').placeholder)),tag+' choice remembered and placeholder says every verse');
 const sh=await txt(p,'#sres .grp');ok(sh.toLowerCase().startsWith('verses · '+count('shepherd')[0]+' in'),tag+' shepherd: count matches the BSB files '+sh+' vs '+count('shepherd')[0]);
 await srch(p,'Jabez');
 const g=await txt(p,'#sres .grp');const items=await p.evaluate(()=>[...document.querySelectorAll('#sres [data-wb]')].map(b=>b.dataset.wb));
 ok(g===`Verses · ${nJ} in ${Object.keys(rJ).length} book${Object.keys(rJ).length>1?'s':''}`.toUpperCase()||g.toLowerCase()===`verses · ${nJ} in ${Object.keys(rJ).length} book${Object.keys(rJ).length>1?'s':''}`,tag+' Jabez: '+g+' (files say '+nJ+')');
 ok(items.length===nJ&&items.includes('1CH.4.10')&&items.every(x=>x.startsWith('1CH.')),tag+' Jabez results are the 1 Chronicles verses '+items);
 ok(await p.evaluate(()=>[...document.querySelectorAll('#sres [data-wb] mark')].every(m=>m.textContent.toLowerCase()==='jabez')),tag+' the word is highlighted');
 await srch(p,'melchizedek');
 const chips=await p.evaluate(()=>[...document.querySelectorAll('#sres .wbchips button')].map(b=>{const r=b.getBoundingClientRect();return [b.textContent.trim(),b.getAttribute('aria-pressed'),Math.round(r.height),r.right<=innerWidth+.5]}));
 ok(chips[0][0]==='All'&&chips[0][1]==='true'&&chips.length===Math.min(6,Object.keys(rM).length)+1&&chips.every(c=>c[2]>=44&&c[3]),tag+' book chips: All plus the top books, 44 px, on screen '+JSON.stringify(chips));
 ok(chips.some(c=>c[0]==='Hebrews '+rM.HEB),tag+' Hebrews chip shows '+rM.HEB);
 await shot(p,`${dev}-${cs}-1-melchizedek`);
 const ax=await axe(p,'#scrim');ok(!ax.length,tag+' axe: whole-Bible search '+ax);
 await p.click('#sres .wbchips button[data-wbb="HEB"]');await p.waitForTimeout(700);
 const heb=await p.evaluate(()=>[...document.querySelectorAll('#sres [data-wb]')].map(b=>b.dataset.wb));
 ok(heb.length===rM.HEB&&heb.every(x=>x.startsWith('HEB.'))&&await p.evaluate(()=>document.querySelector('[data-wbb="HEB"]').getAttribute('aria-pressed')==='true'),tag+' Hebrews chip shows only its '+rM.HEB+' verses');
 if(w===390&&cs==='light'){await shot(p,'phone-light-2-hebrews');
  await srch(p,"lord's");const gl=await txt(p,'#sres .grp');ok(gl.toLowerCase().startsWith('verses · '+nL+' in')&&gl.toLowerCase().includes('showing 100')&&await p.evaluate(()=>document.querySelectorAll('#sres [data-wb]').length===100),"curly apostrophes match: lord's finds "+gl+' (files '+nL+')');
  await srch(p,'1 john 4:8');ok(await p.evaluate(()=>!!document.querySelector('#sres [data-jump="1JN.4.8"]')),'a reference still offers Go to');
  await srch(p,'zzqqx');ok((await txt(p,'#sres')).includes('Nothing in the whole Bible for "zzqqx"'),'nothing found says so');
  await srch(p,'melchizedek');await p.click('#sres [data-wb="GEN.14.18"]');await p.waitForTimeout(1800);
  const rd=await p.evaluate(()=>({sheet:!!document.querySelector('#srchQ'),txt:document.body.innerText.includes('Genesis 14')}));ok(!rd.sheet&&rd.txt,'tapping Genesis 14:18 opens that chapter '+JSON.stringify(rd));
  await shot(p,'phone-light-3-opened')}
 if(rm){await p.evaluate(()=>{document.querySelector('#scrim')?.remove()});await p.evaluate(()=>openSearch());await p.waitForTimeout(300);await p.evaluate(()=>{window.__srin=0;new MutationObserver(()=>{const n=document.getAnimations().filter(a=>a.id==='srin').length;if(n>window.__srin)window.__srin=n}).observe(document.querySelector('#sres'),{childList:true})});
  await p.fill('#srchQ','bethlehem');await p.waitForTimeout(900);const n=await p.evaluate(()=>window.__srin);ok(n>=8&&n<=14,tag+' results rise in one after another '+n)}
 else{await srch(p,'bethlehem');ok(await p.evaluate(()=>document.getAnimations().filter(a=>a.id==='srin').length===0),tag+' reduced motion: results appear at once')}
 ok(!errs.length,tag+' no page errors '+errs.join(' | '));await ctx.close()}

// 3. offline: books that can't load
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',st:ST0});
 await ctx.route(/bib\/BSB\/(REV|JUD|MAL)\.json/,r=>r.abort());
 await toAll(p);await srch(p,'jerusalem');
 const t=await txt(p,'#sres');ok(t.includes("3 of 66 books aren't on this phone yet")&&!(await p.evaluate(()=>[...document.querySelectorAll('#sres [data-wb]')].some(b=>/^(REV|JUD|MAL)\./.test(b.dataset.wb)))),'3 missing books: a clear note, and the others still searched');
 await shot(p,'phone-light-4-offline');
 await ctx.unroute(/bib\/BSB\/(REV|JUD|MAL)\.json/);await p.fill('#srchQ','');await p.waitForTimeout(300);await srch(p,'jerusalem');
 ok(!(await txt(p,'#sres')).includes("aren't on this phone")&&await p.evaluate(()=>[...document.querySelectorAll('#sres .wbchips button')].length>0),'back online: the missing books load on the next search');
 // switching back to the path keeps the old search
 await p.click('[data-scope="path"]');await p.waitForTimeout(1500);ok(await p.evaluate(()=>localStorage.getItem('lamp-srch-all')==='0'&&!document.querySelector('#sres [data-wb]')&&!!document.querySelector('#sres [data-sv]')),'back to Reading path: path results again');
 ok(!errs.length,'offline: no page errors '+errs.join(' | '));await ctx.close()}

console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASS');await b.close();process.exit(fails?1:0)})();
