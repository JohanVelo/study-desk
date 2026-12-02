// v69: Side by side: every account of one event in columns (from the parallels box), shared words marked; accuracy: Who said it 81-120
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s84',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s84/${n}.png`})};
const rd=async(p,b,c)=>{await p.evaluate(([b,c])=>openPassage(passFor(b,c)),[b,c]);await p.waitForTimeout(2000)};
const sb=async p=>p.evaluate(()=>({tabs:[...document.querySelectorAll('#sbsT [data-sbt]')].map(b=>b.textContent+(b.getAttribute('aria-pressed')==='true'?'*':'')),cols:[...document.querySelectorAll('#sbsC [data-sbc]')].map(c=>{const r=c.getBoundingClientRect();return {h:c.querySelector('h3').textContent,t:c.querySelector('.sbs-t').innerText,m:c.querySelectorAll('mark.sbw').length,l:Math.round(r.left),r:Math.round(r.right)}}),tabsShown:getComputedStyle(document.querySelector('#sbsT')).display!=='none',sl:$('#sbsC').scrollLeft,W:innerWidth}));
const openSb=async(p,i)=>{await p.evaluate(i=>document.querySelectorAll('.gpar [data-gps]')[i].click(),i);await p.waitForTimeout(1500)};

// 1. accuracy: Who said it 81-120, each quote is in its verse in the BSB
{const bank=JSON.parse(fs.readFileSync(__dirname+'/../../lamp/fun/bank.json','utf8')).said;const n=s=>s.toLowerCase().replace(/[’']/g,"'").replace(/[^a-z' ]/g,' ').replace(/\s+/g,' ').trim();
 const bad=[];for(const [i,x] of bank.slice(80,120).entries()){const [bk,c,v]=x.ref.split('.');const t=BSB(bk)[c-1][v-1]||'';if(!n(t).includes(n(x.s)))bad.push(80+i+' '+x.ref);if(x.alt.includes(x.who)||new Set(x.alt).size!==3)bad.push(80+i+' alts')}
 ok(bank.length===120&&!bad.length,'Who said it 81-120: every quote is in its BSB verse, alternatives distinct '+bad.join('; '))}

// 2. phone and laptop, light and dark: John 6, feeding the five thousand
for(const [w,h,cs] of [[390,844,'light'],[1440,900,'dark'],[390,844,'dark'],[1440,900,'light']]){const dev=w<800?'phone':'desk',tag=dev+'-'+cs;
 const {ctx,p,errs}=await open({w,h,cs,rm:'no-preference'});
 await rd(p,'JHN',6);
 const bt=await p.evaluate(()=>[...document.querySelectorAll('.gpar [data-gps]')].map(b=>{const r=b.getBoundingClientRect();return [b.textContent.trim(),Math.round(r.height),b.getAttribute('aria-label')]}));
 ok(bt.length===2&&bt.every(x=>x[0]==='Side by side'&&x[1]>=44)&&/Feeding the five thousand/.test(bt[0][2]),tag+' a Side by side button for each event, 44 px, named for its event '+JSON.stringify(bt));
 await p.evaluate(()=>document.querySelector('.gpar').scrollIntoView({block:'center'}));await p.waitForTimeout(300);
 if(cs==='light')await shot(p,tag+'-0-box');
 await openSb(p,0);
 let s=await sb(p);
 ok(s.cols.length===4&&s.cols[0].h==='John 6:1–14'&&s.cols.map(c=>c.h).join(',')==='John 6:1–14,Matthew 14:13–21,Mark 6:30–44,Luke 9:10–17',tag+' four accounts, the one you are reading first '+s.cols.map(c=>c.h));
 ok(s.cols.every(c=>/five/i.test(c.t)&&/loaves/i.test(c.t))&&/^1/.test(s.cols[0].t)&&/14/.test(s.cols[0].t.split('\n').pop()+s.cols[0].t),tag+' each column has its verses ("five", "loaves") with numbers');
 ok(s.cols.every(c=>c.m>3),tag+' shared words are marked in every column '+s.cols.map(c=>c.m));
 const mk=await p.evaluate(()=>[...document.querySelectorAll('#sbsC .here mark.sbw')].map(m=>m.textContent.toLowerCase()));
 ok(mk.some(x=>x.startsWith('loaves'))&&!mk.some(x=>['the','and','with','they'].includes(x)),tag+' marks real words like "loaves", not little ones: '+[...new Set(mk)].slice(0,12));
 if(w<800){ok(s.tabsShown&&s.tabs[0].endsWith('*')&&s.cols[0].r<=w&&s.cols[1].l<w,tag+' phone: name tabs, first column in view and the next peeking '+JSON.stringify(s.tabs)+' '+s.cols.slice(0,2).map(c=>c.l+'-'+c.r));
   const tt=await p.evaluate(()=>[...document.querySelectorAll('#sbsT [data-sbt]')].every(b=>b.getBoundingClientRect().height>=44));ok(tt,tag+' tabs are 44 px');}
 else ok(!s.tabsShown&&s.cols.every(c=>c.l>=0&&c.r<=w)&&s.cols[3].r-s.cols[0].l>900,tag+' laptop: all four columns in view, no tabs '+s.cols.map(c=>c.l+'-'+c.r));
 const ax=await axe(p,'#scrim');ok(!ax.length,tag+' axe '+ax);
 await shot(p,tag+'-1-side-by-side');
 if(w<800){
  await p.evaluate(()=>document.querySelector('[data-sbt="2"]').click());await p.waitForTimeout(1200);s=await sb(p);
  ok(s.tabs[2].endsWith('*')&&s.cols[2].l>=0&&s.cols[2].l<40,tag+' tapping Mark scrolls to Mark and marks its tab '+JSON.stringify(s.tabs)+' '+s.cols[2].l);
  if(cs==='light')await shot(p,tag+'-2-mark');
  await p.evaluate(()=>{const C=$('#sbsC');C.scrollTo({left:C.querySelector('[data-sbc="1"]').offsetLeft-C.offsetLeft,behavior:'auto'})});await p.waitForTimeout(600);s=await sb(p);
  ok(s.tabs[1].endsWith('*'),tag+' swiping to Matthew marks the Matthew tab '+JSON.stringify(s.tabs));
 }
 // keyboard: arrows move between accounts (phones; laptops show them all)
 if(w<800){await p.focus('#sbsC');await p.keyboard.press('ArrowRight');await p.waitForTimeout(900);
 const kb=await p.evaluate(()=>[...document.querySelectorAll('#sbsT [data-sbt]')].findIndex(b=>b.getAttribute('aria-pressed')==='true'));
 ok(kb===2,tag+' arrow key moves to the next account '+kb)}
 // turn the marks off: remembered
 await p.click('#sbsM');await p.waitForTimeout(400);s=await sb(p);
 ok(s.cols.every(c=>c.m===0)&&await p.evaluate(()=>state.settings.sbsMark===false),tag+' Mark the words they share can be turned off, and is remembered');
 if(cs==='dark')await shot(p,tag+'-3-no-marks');
 await p.click('#sbsM');await p.waitForTimeout(300);
 // open another account
 await p.evaluate(()=>document.querySelector('[data-sbc="2"] [data-sbo]').click());await p.waitForTimeout(2000);
 const r=await p.evaluate(()=>({b:R.p.book,c:R.p.ch,n:new Set([...document.querySelectorAll('#scr .v.rng')].map(v=>v.dataset.vn)).size,sh:!!document.querySelector('#scrim'),back:document.querySelector('#rBack')?.textContent.trim()}));
 ok(r.b==='MRK'&&r.c===6&&r.n===15&&!r.sh&&/John 6/.test(r.back||''),tag+' Open goes to Mark 6:30-44, marked, with Back to John 6 '+JSON.stringify(r));
 ok(!errs.length,tag+' no page errors '+errs);await ctx.close()}

// 3. Old Testament: 2 Samuel 5 / 1 Chronicles 11, two columns; Close returns focus
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light'});
 await rd(p,'2SA',5);await p.evaluate(()=>document.querySelectorAll('.gpar [data-gps]')[1].scrollIntoView({block:'center'}));await p.focus('.gpar [data-gps="1"]');await p.keyboard.press('Enter');await p.waitForTimeout(1500);const s=await sb(p);
 ok(s.cols.length===2&&s.cols[0].h==='2 Samuel 5:6–10'&&s.cols[1].h==='1 Chronicles 11:4–9'&&/Jebus/.test(s.cols[0].t+s.cols[1].t)&&s.cols[0].m>3,'2 Samuel 5: David takes Jerusalem beside 1 Chronicles 11 '+s.cols.map(c=>c.h));
 const note=await txt(p,'.sbs-note');ok(/Chronicles often repeats Samuel and Kings/.test(note),'Old Testament note '+note);
 await p.click('#shX');await p.waitForTimeout(600);
 const f=await p.evaluate(()=>document.activeElement?.dataset?.gps);ok(f==='1','closing puts focus back on the Side by side button '+f);
 ok(!errs.length,'no page errors '+errs);await ctx.close()}

// 4. offline: a passage not downloaded says so
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',st:{...ST,settings:{...ST.settings,rt:'BSB'}}});
 await rd(p,'JHN',6);await ctx.route('**/bib/BSB/MAT.json',r=>r.abort());await ctx.route('**/bib/BSB/MRK.json',r=>r.abort());await openSb(p,0);
 const s=await sb(p);ok(/five/i.test(s.cols[0].t)&&/isn't available offline yet/.test(s.cols[1].t)&&/isn't available offline yet/.test(s.cols[2].t),'offline: what is saved shows, the rest says it is not available yet '+s.cols.map(c=>c.t.slice(0,30)));
 ok(!errs.length,'no page errors '+errs);await ctx.close()}

// 5. feel: page kickers sit on a frosted pill over the painted field, readable at dusk (4 sizes)
for(const [w,h,cs] of [[390,844,'light'],[1440,900,'light'],[390,844,'dark'],[1440,900,'dark']]){const tag=(w<800?'phone':'desk')+'-'+cs;
 const {ctx,p,errs}=await open({w,h,cs,now:'2026-11-23T18:10:00+02:00'});
 for(const v of ['learn','path']){await p.evaluate(v=>setView(v),v);await p.waitForTimeout(1200);
  const r=await p.evaluate(()=>{const k=document.querySelector('.view>div>.kicker:first-child'),h=document.querySelector('.page-h');const cs=getComputedStyle(k);
    const num=c=>{const m=c.match(/[\d.]+/g).map(Number);return c.startsWith('color(')?[m[0]*255,m[1]*255,m[2]*255,m[3]??1]:[m[0],m[1],m[2],m[3]??1]};
    const L=c=>{const f=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
    const fg=num(cs.color),bg=num(cs.backgroundColor);const over=sky=>bg.slice(0,3).map((v,i)=>v*bg[3]+sky[i]*(1-bg[3]));
    const cr=(a,b)=>{const x=L(a),y=L(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
    const kr=k.getBoundingClientRect(),hr=h.getBoundingClientRect();
    return {txt:k.textContent,a:bg[3],worst:Math.min(cr(fg,over([0,0,0])),cr(fg,over([255,255,255])),cr(fg,over([128,110,150]))),left:Math.round(kr.left+11-hr.left),fit:kr.right<=innerWidth,bd:cs.backdropFilter||cs.webkitBackdropFilter}});
  ok(r.a>.7&&r.worst>=4.5&&Math.abs(r.left)<=3&&r.fit&&/blur/.test(r.bd),`${tag} ${v}: the kicker "${r.txt}" is on a frosted pill, text lined up with the title, contrast at least 4.5 over any sky (${r.worst.toFixed(2)})`);
  await p.evaluate(()=>scrollTo(0,0));await shot(p,`${tag}-5-${v}-kicker`)}
 await p.evaluate(()=>{document.documentElement.classList.add('plainbg')});await p.waitForTimeout(200);
 const pl=await p.evaluate(()=>getComputedStyle(document.querySelector('.view>div>.kicker:first-child')).backgroundColor);ok(/rgba\(0, 0, 0, 0\)|transparent/.test(pl),tag+' plain background: no pill '+pl);
 ok(!errs.length,tag+' no page errors '+errs);await ctx.close()}

console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS');await b.close();process.exit(fails?1:0)})();
