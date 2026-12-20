// v78: your verse of the year (Year in review card, Play your year, share text), Lamp word's verse always from the BSB, highlighter sweep on the found word
// accuracy: all 400 daily words are in their BSB verse
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s93',{recursive:true});
const NOW='2026-12-11T07:00:00+02:00';
const BSB=c=>JSON.parse(fs.readFileSync(`${__dirname}/../../lamp/bib/BSB/${c}.json`,'utf8'));
const SEED=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});S.set('gm/u_me',{joined:'2026-01-01',seen:now})};
const done={};for(let i=1;i<=40;i++)done[i]=new Date(Date.UTC(2026,2+Math.floor(i/8),1+(i%8)*3,6)).toISOString();
const SAVED={'JHN.3.16':{ref:'John 3:16',text:'For God so loved the world that He gave His one and only Son, that everyone who believes in Him shall not perish but have eternal life.',tr:'BSB',v:16,at:'2026-02-03T06:00:00Z',m:3,s:9,d:5,r:4,l:0,lr:'2026-11-01',due:'2026-12-20'},
 'PSA.23.1':{ref:'Psalm 23:1',text:'The LORD is my shepherd; I shall not want.',tr:'BSB',v:1,at:'2026-05-10T06:00:00Z',m:3,r:9,s:20,d:4,l:0,lr:'2026-12-01',due:'2026-12-30'},
 'ROM.8.28':{ref:'Romans 8:28',text:'And we know that God works all things together for the good of those who love Him, who are called according to His purpose.',tr:'BSB',v:28,at:'2025-06-01T06:00:00Z',m:3,r:30},
 'PHP.4.6':{ref:'Philippians 4:6',text:'Be anxious for nothing.',tr:'BSB',v:6,at:'2026-07-01T06:00:00Z',m:1}};
const ST=(saved,rt)=>({done,saved,settings:{onboarded:true,welcomed:true,intro:false,hsTip:1,...(rt?{rt}:{})}});
const open=async(o)=>{const ctx=await b.newContext({viewport:{width:o.w,height:o.h},colorScheme:o.cs,hasTouch:o.w<800,reducedMotion:o.rm||'reduce',locale:'en-GB',timezoneId:'Africa/Johannesburg',serviceWorkers:'block'});
  await ctx.route('**/lamp.html',async r=>{const res=await r.fetch();let t=await res.text();t='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+t;r.fulfill({response:res,body:t,headers:{...res.headers(),'content-type':'text/html'}})});
  await ctx.addInitScript(t=>{const D=Date,off=t-D.now();class FD extends D{constructor(...a){if(!a.length)super(D.now()+off);else super(...a)}static now(){return D.now()+off}};window.Date=FD},new Date(o.now||NOW).getTime());
  await ctx.addInitScript(st=>{if(!localStorage.getItem('lamp-state-v1'))localStorage.setItem('lamp-state-v1',JSON.stringify(st))},o.st||ST(SAVED));
  await ctx.addInitScript(MOCK);await ctx.addInitScript(SEED);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(base);await p.waitForTimeout(2000);return {ctx,p,errs}};
const txt=(p,s)=>p.evaluate(s=>document.querySelector(s)?.innerText.replace(/\n/g,' | ')||'',s);
const axe=(p,sel)=>p.evaluate(AXE+`;(async()=>{document.documentElement.lang="en";const x=await axe.run(document.querySelector(${JSON.stringify(sel)}),{resultTypes:["violations"]});return x.violations.filter(v=>["serious","critical"].includes(v.impact)).map(v=>v.id+":"+v.nodes.map(n=>n.target+" "+n.failureSummary.slice(-90)).join(";"))})()`);
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s93/${n}.png`})};
const path=async p=>{await p.evaluate(()=>setView('path'));await p.waitForTimeout(900)};

// 1. accuracy: every daily word is a word of its BSB verse
{const W=JSON.parse(fs.readFileSync(__dirname+'/../../lamp/fun/bank.json','utf8')).words;
 const bad=W.filter(x=>{const [bk,c,v]=x.ref.split('.');const t=(BSB(bk)[c-1]||[])[v-1]||'';return !(t.toUpperCase().match(/[A-Z]+/g)||[]).includes(x.w)});
 ok(W.length===400&&!bad.length,'all 400 daily words are in their BSB verse: '+bad.map(x=>x.w+' '+x.ref).join(', '));
 ok(new Set(W.map(x=>x.w)).size===400&&W.every(x=>/^[A-Z]{5}$/.test(x.w)),'400 different five-letter words');
 const KJV=c=>JSON.parse(fs.readFileSync(`${__dirname}/../../lamp/bib/KJV/${c}.json`,'utf8'));
 const km=W.filter(x=>{const [bk,c,v]=x.ref.split('.');const t=(KJV(bk)[c-1]||[])[v-1]||'';return !(t.toUpperCase().match(/[A-Z]+/g)||[]).includes(x.w)}).length;
 ok(km>100,'why the fix matters: '+km+' of the words are not in the KJV wording of their verse')}

// 2. Lamp word: the verse is the BSB's even for a KJV reader, the word is marked and swept in
for(const [w,h,cs,tag,rm] of [[390,844,'light','phone-light','no-preference'],[390,844,'dark','phone-dark','reduce'],[1440,900,'light','desk-light','reduce'],[1440,900,'dark','desk-dark','reduce']]){
 const {ctx,p,errs}=await open({w,h,cs,rm,st:ST(SAVED,'KJV')});
 const ans=await p.evaluate(async()=>{const F=await loadFun();return shufR(F.words,rngFor("words-v1"))[funDay()%F.words.length]});
 await p.evaluate(()=>{for(const k of Object.keys(localStorage))if(k.startsWith('lamp-d-word'))localStorage.removeItem(k);openPlay('word')});await p.waitForTimeout(900);
 for(const c of ans.w)await p.click(`[data-k="${c}"]`);await p.click('[data-k="⏎"]');await p.waitForSelector('.wverse mark',{timeout:8000});await p.waitForTimeout(rm==='reduce'?600:150);
 const [bk,c,v]=ans.ref.split('.');const want=BSB(bk)[c-1][v-1];
 const got=await p.evaluate(()=>({t:document.querySelector('.wverse p')?.textContent||'',m:document.querySelector('.wverse mark')?.textContent||'',btn:document.querySelector('#wRead')?.textContent||'',an:[...(document.querySelector('.wverse mark')?.getAnimations()||[])].map(a=>a.animationName).join(','),bg:getComputedStyle(document.querySelector('.wverse mark')).backgroundSize}));
 ok(got.t==='“'+want+'”'&&got.m.toUpperCase()===ans.w&&/· BSB/.test(got.btn),tag+' KJV reader: the word\'s verse is the BSB\'s and the word is marked '+JSON.stringify(got).slice(0,200));
 ok(rm==='reduce'?!got.an&&!/0%/.test(got.bg):/wvSweep/.test(got.an),tag+(rm==='reduce'?' reduced motion: marked at once, no sweep':' the highlighter sweeps in'));
 const ax=await axe(p,'#fun');ok(!ax.length,tag+' axe word end '+ax);
 await p.evaluate(()=>document.querySelector('.wverse').scrollIntoView({block:'center'}));await shot(p,tag+'-1-word');
 if(tag==='phone-light'){await p.waitForTimeout(1200);const bg=await p.evaluate(()=>getComputedStyle(document.querySelector('.wverse mark')).backgroundSize);ok(/^100%/.test(bg),'after the sweep the word is fully highlighted '+bg)}
 ok(!errs.length,tag+' no page errors '+errs.join(';'));await ctx.close()}

// 3. Your verse of the year
for(const [w,h,cs,tag] of [[390,844,'light','phone-light'],[390,844,'dark','phone-dark'],[1440,900,'light','desk-light'],[1440,900,'dark','desk-dark']]){
 const {ctx,p,errs}=await open({w,h,cs});await path(p);
 const t=await txt(p,'#yrV');
 ok(/Your verse of 2026/i.test(t)&&/The LORD is my shepherd; I shall not want/.test(t)&&/Psalm 23:1/.test(t)&&/Saved on 10 May\. You practised it 12 times\./.test(t),tag+' the 2026 verse is the one practised most (Psalm 23:1, 12 times), not the 2025 one '+t);
 const lb=await p.evaluate(()=>{const r=document.querySelector('#yrV [data-yrv]').getBoundingClientRect();return r.height>=44&&r.right<=innerWidth});ok(lb,tag+' its button is 44 px and on screen');
 const ax=await axe(p,'#yrCard');ok(!ax.length,tag+' axe year card '+ax);
 await p.$eval('#yrV',e=>e.scrollIntoView({block:'center'}));await shot(p,tag+'-2-year-verse');
 if(tag==='phone-light'){
  const sh=await p.evaluate(()=>yearText(yearData(2026)));ok(/My verse of the year: Psalm 23:1\./.test(sh),'Share my year names the verse');
  const t25=await p.evaluate(()=>yrVHtml(2025));ok(/Your verse of 2025/.test(t25)&&/Romans 8:28/.test(t25),'2025 has its own verse (Romans 8:28)');
  await p.click('#yrV [data-yrv]');await p.waitForTimeout(1500);ok(await p.evaluate(()=>R?.p?.book==='PSA'&&R.p.ch===23),'the verse button opens Psalm 23');
  await p.keyboard.press('Escape');await p.waitForTimeout(400);
  await p.evaluate(()=>openStory(2026));await p.waitForTimeout(700);
  let found=null;for(let i=0;i<10;i++){const s=await p.evaluate(()=>({k:document.querySelector('.st-k')?.textContent,q:document.querySelector('#stStage blockquote')?.innerText||'',c:document.querySelector('#lstory').className}));if(/verse of 2026/i.test(s.k)){found=s;break}await p.click('#stN');await p.waitForTimeout(300)}
  ok(found&&/The LORD is my shepherd/.test(found.q)&&/Psalm 23:1/.test(found.q)&&/s10/.test(found.c),'Play your year has a verse-of-the-year slide '+JSON.stringify(found));
  await shot(p,'phone-light-3-story-verse');const ax2=await axe(p,'#lstory');ok(!ax2.length,'axe story slide '+ax2)}
 ok(!errs.length,tag+' no page errors '+errs.join(';'));await ctx.close()}

// 4. edge cases: no saved verse this year = nothing shown; saved but never practised = first kept; ties = earliest
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',st:ST({'ROM.8.28':SAVED['ROM.8.28']})});await path(p);
 ok(!(await p.$('#yrV')),'no verse saved this year: no verse block');
 const r=await p.evaluate(()=>{state.saved={'A.1.1':{ref:'Genesis 1:1',text:'In the beginning',at:'2026-03-01T06:00:00Z'},'A.1.2':{ref:'Genesis 1:2',text:'Now the earth',at:'2026-01-05T06:00:00Z'},'A.1.3':{ref:'Genesis 1:3',text:'gone',at:'2026-01-01T06:00:00Z',m:5},'A.1.4':null};state.saved['A.1.3'].text='';const v=yrVerse(2026);return {ref:v.ref,line:yrVLine(v)}});
 ok(r.ref==='Genesis 1:2'&&/The first verse you kept this year, saved on 5 January/.test(r.line),'never practised: the earliest kept verse; removed or empty ones skipped '+JSON.stringify(r));
 ok(!errs.length,'no page errors '+errs.join(';'));await ctx.close()}

await b.close();console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS');process.exit(fails?1:0)})();
