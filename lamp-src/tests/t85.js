// v70: Play your year (the Lamp story for one calendar year, from the Year in review card and the December nudge), the tab you tap springs, accuracy: Who am I Abraham to Gideon (15 people)
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s85',{recursive:true});
const BSB=c=>JSON.parse(fs.readFileSync(`${__dirname}/../../lamp/bib/BSB/${c}.json`,'utf8'));
const open=async(o)=>{const ctx=await b.newContext({viewport:{width:o.w,height:o.h},colorScheme:o.cs,hasTouch:o.w<800,reducedMotion:o.rm||'reduce',locale:'en-GB',timezoneId:'Africa/Johannesburg',serviceWorkers:'block'});
  await ctx.route('**/lamp.html',async r=>{const res=await r.fetch();let t=await res.text();t='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+t;r.fulfill({response:res,body:t,headers:{...res.headers(),'content-type':'text/html'}})});
  await ctx.addInitScript(t=>{const D=Date,off=t-D.now();class FD extends D{constructor(...a){if(!a.length)super(D.now()+off);else super(...a)}static now(){return D.now()+off}};window.Date=FD},new Date(o.now).getTime());
  await ctx.addInitScript(st=>{if(!localStorage.getItem('lamp-state-v1'))localStorage.setItem('lamp-state-v1',JSON.stringify(st))},o.st);
  await ctx.addInitScript(MOCK);await ctx.addInitScript(()=>{});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(base);await p.waitForTimeout(2000);return {ctx,p,errs}};
const txt=(p,s)=>p.evaluate(s=>document.querySelector(s)?.innerText.replace(/\n/g,' | ')||'',s);
const axe=(p,sel)=>p.evaluate(AXE+`;(async()=>{document.documentElement.lang="en";const x=await axe.run(document.querySelector(${JSON.stringify(sel)}),{resultTypes:["violations"]});return x.violations.filter(v=>["serious","critical"].includes(v.impact)).map(v=>v.id+":"+v.nodes.map(n=>n.target+" "+n.failureSummary.slice(-90)).join(";"))})()`);
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s85/${n}.png`})};
const D=(d)=>d+'T08:00:00+02:00';
const done={};let n=1;const add=(ds)=>ds.forEach(x=>done[n++]=D(x));
add(['2026-01-05','2026-01-06','2026-01-07']);
add(['2026-03-10','2026-03-11','2026-03-12','2026-03-13','2026-03-14','2026-03-15']);
add(Array.from({length:12},(_,i)=>'2026-10-'+String(i+1).padStart(2,'0')));
add(['2026-11-02','2026-11-03','2026-11-20','2026-11-21','2026-11-22']);
add(['2025-12-30','2025-12-31']);
const YST={done,qt:{'2026-11-24':{a:'x',at:'2026-11-24T07:00:00+02:00'}},saved:{'JHN.3.16':{ref:'John 3:16',text:'For God so loved the world',tr:'BSB',at:'2026-10-02T08:00:00+02:00',m:1}},settings:{onboarded:true,welcomed:true,intro:false,hsTip:1}};
const path=async p=>{await p.evaluate(()=>setView('path'));await p.waitForTimeout(900);await p.$eval('#yrCard',e=>e.scrollIntoView({block:'center'}));await p.waitForTimeout(300)};
const slide=p=>p.evaluate(()=>({k:document.querySelector('.st-k')?.textContent,n:document.querySelector('.st-n')?.dataset.n,h:document.querySelector('.st-s h2')?.textContent,p:document.querySelector('.st-s p')?.textContent||'',cls:document.querySelector('#lstory')?.className,bars:document.querySelectorAll('.st-bars i').length,yb:document.querySelectorAll('.st-yb span').length,top:document.querySelector('.st-yb .top')?.textContent,chips:[...document.querySelectorAll('.st-chips span')].map(s=>s.textContent)}));
const walk=async p=>{const out=[];for(let i=0;i<12;i++){out.push(await slide(p));if(await p.$('#stDone'))break;await p.keyboard.press('ArrowRight');await p.waitForTimeout(150)}return out};

// 1. accuracy: Who am I, Abraham to Gideon, every clue backed by its verse
{const who=JSON.parse(fs.readFileSync(__dirname+'/../../lamp/fun/bank.json','utf8')).who;const nz=s=>s.toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ');
 const K={Abraham:[['GEN.11.27','Terah became the father of Abram, Nahor, and Haran'],['GEN.12.4','seventy-five years old when he left Haran'],['GEN.17.5','father of many nations'],['GEN.22.2','land of Moriah']],
  Sarah:[['GEN.16.3','Egyptian maidservant Hagar'],['GEN.17.15','do not call her Sarai'],['GEN.18.12','she laughed'],['GEN.21.3','the son Sarah bore to him']],
  Noah:[['GEN.5.29','comfort us'],['GEN.8.7','sent out a raven'],['GEN.6.10','Shem, Ham, and Japheth'],['GEN.6.14','ark']],
  Joseph:[['GEN.40.2','the chief cupbearer and the chief baker'],['GEN.37.3','born to him in his old age'],['GEN.37.28','twenty shekels of silver'],['GEN.41.41','over all the land of Egypt']],
  Moses:[['EXO.2.21','his daughter Zipporah'],['EXO.2.15','fled from Pharaoh and settled in the land of Midian'],['EXO.2.3','placed the child in the basket and set it among the reeds along the bank of the Nile'],['EXO.3.4','from within the bush']],
  Ruth:[['RUT.4.10',"Mahlon's widow"],['RUT.2.17','ephah of barley'],['RUT.1.16','your God will be my God'],['RUT.4.17','the father of Jesse, the father of David']],
  David:[['1SA.19.12','Michal lowered David from the window'],['1SA.16.23','pick up his harp and play'],['1SA.16.11','tending the sheep'],['1SA.17.50','a sling and a stone']],
  Solomon:[['2SA.12.24','they named him Solomon'],['1KI.3.5','at Gibeon the LORD appeared to Solomon in a dream'],['1KI.6.1','build the house of the LORD'],['1KI.3.9','understanding heart to judge Your people']],
  Elijah:[['1KI.17.1','the Tishbite'],['1KI.17.6','ravens would bring him bread'],['1KI.18.38','the fire of the LORD fell'],['2KI.2.11','went up into heaven in a whirlwind']],
  Elisha:[['1KI.19.19','twelve teams of oxen'],['2KI.6.6','made the iron float'],['2KI.5.10','seven times in the Jordan'],['2KI.2.9','a double portion of your spirit']],
  Daniel:[['DAN.1.7','Belteshazzar'],['DAN.1.8',"would not defile himself with the king's food"],['DAN.5.25','MENE, MENE, TEKEL'],['DAN.6.22','shut the mouths of the lions']],
  Esther:[['EST.2.7','Hadassah'],['EST.2.7','taken her in as his own daughter'],['EST.2.17','made her queen'],['EST.4.16','if I perish, I perish']],
  Jonah:[['JON.1.1','Jonah son of Amittai'],['JON.4.7','a worm that attacked the plant'],['JON.1.15','cast him into the sea'],['JON.1.17','three days and three nights in the belly of the fish']],
  Samson:[['JDG.13.5','no razor shall come over his head'],['JDG.14.6','tore the lion apart with his bare hands'],['JDG.16.18','revealed to her all that was in his heart'],['JDG.16.19','his strength left him']],
  Gideon:[['JDG.6.11','threshing wheat in a winepress'],['JDG.6.37','fleece'],['JDG.7.7','three hundred men'],['JDG.7.20','blew their horns and shattered their jars']]};
 const W=who.filter(w=>K[w.n]);const bad=[];
 for(const w of W){if(w.clues.length!==4||!w.ref||w.alt.includes(w.n)||new Set(w.alt).size!==3)bad.push(w.n+' shape');
  for(const [r,ph] of K[w.n]){const [bk,c,v]=r.split('.');const t=BSB(bk)[c-1][v-1]||'';if(!nz(t).includes(nz(ph)))bad.push(w.n+' '+r)}
  const [bk,c,v]=w.ref.split('.');if(!BSB(bk)[c-1][v-1])bad.push(w.n+' ref')}
 ok(W.length===15&&!bad.length,'Who am I: Abraham to Gideon (15 people), every clue backed by its verse '+bad.join(' / '));
 const cl=nm=>who.find(w=>w.n===nm).clues.join(' | ');
 ok(/put in a basket among the reeds along the Nile/.test(cl('Moses'))&&/angry when a worm/.test(cl('Jonah'))&&/understanding heart to judge His people/.test(cl('Solomon'))&&!/sulked|wisdom to govern/.test(cl('Jonah')+cl('Solomon')),'three clues reworded to say what the verses say (Moses, Jonah, Solomon)');
 const lam=BSB('LAM')[2][22];ok(lam==='They are new every morning; great is Your faithfulness!','the story\'s last slide quotes Lamentations 3:23 word for word')}

// 2. My path: Play your year, 26 Nov 2026, phone and laptop, light and dark
for(const [w,h,cs] of [[390,844,'light'],[1440,900,'dark'],[390,844,'dark'],[1440,900,'light']]){const dev=w<800?'phone':'desk',tag=dev+'-'+cs;
 const {ctx,p,errs}=await open({w,h,cs,st:YST,now:'2026-11-26T09:00:00+02:00'});
 await path(p);
 const bt=await p.evaluate(()=>[...document.querySelectorAll('#yrCard .yr-act .btn')].map(b=>{const r=b.getBoundingClientRect();return [b.textContent.trim(),Math.round(r.height),Math.round(r.right)]}));
 ok(bt.length===2&&bt[0][0]==='Play your year'&&bt[1][0]==='Share my year'&&bt.every(x=>x[1]>=44&&x[2]<=w),tag+': Year in review has Play your year and Share my year, 44 px, inside the screen '+JSON.stringify(bt));
 if(cs==='light'||dev==='desk')await shot(p,tag+'-0-card');
 await p.click('#yrPlay');await p.waitForTimeout(600);
 ok(await p.evaluate(()=>document.querySelector('#lstory')?.getAttribute('aria-label'))==='Your 2026 with Lamp',tag+': the story opens for 2026');
 ok(await p.evaluate(()=>document.activeElement?.id==='lstory'),tag+': focus moves into the story');
 const S=await walk(p);
 if(tag==='phone-light'){
  ok(S.length===9&&S[0].bars===9,'nine slides with nine progress bars (v78 adds the verse of the year): '+S.map(s=>s.k).join(' / '));
  ok(S[0].k==='Your 2026 with Lamp'&&S[0].h==='Your year so far'&&/4 months with time in God's word so far/.test(S[0].p),'opening: '+S[0].h+' · '+S[0].p);
  ok(S[1].k==='Chapters read in 2026'&&S[1].n==='26'&&/About 1 hours|About 2 hours|About 104 minutes/.test(S[1].h),'chapters: '+S[1].n+' · '+S[1].h);
  ok(S[2].k==='Days with the Bible'&&S[2].n==='27'&&S[2].h==='Your longest run: 12 days in a row','days: '+S[2].n+' · '+S[2].h);
  ok(S[3].k==='Your fullest month'&&S[3].h==='October'&&/12 reading days/.test(S[3].p)&&S[3].yb===12&&S[3].top==='O'&&/s9/.test(S[3].cls),'fullest month: '+S[3].h+' · '+S[3].p+' · bars '+S[3].yb+' top '+S[3].top);
  const bk=S[4];ok(bk.k==='Books you read in'&&+bk.n>=1&&/Most of all|All in/.test(bk.h),'books: '+bk.n+' · '+bk.h+' · '+bk.p);
  ok(S[5].k==='When you read'&&S[5].h==='You were a morning reader'&&/100% of this year's chapters were read before noon/.test(S[5].p),'when: '+S[5].h+' · '+S[5].p);
  ok(S[6].k==='Your verse of 2026'&&S[6].h==='The verse you practised most','verse of the year (t93 checks it): '+S[6].h);
  ok(S[7].k==='What you kept'&&S[7].chips.join(',')==='1 quiet time,1 verse saved','kept: '+S[7].chips.join(', '));
  ok(S[8].k==='Keep walking'&&S[8].h==='They are new every morning; great is Your faithfulness!'&&S[8].p==='Lamentations 3:23','last slide: '+S[8].k+' · '+S[8].h+' · '+S[8].p);
 }
 // screenshots of three slides
 if(tag==='phone-light'||tag==='desk-dark'||tag==='phone-dark'){await p.keyboard.press('Escape');await p.waitForTimeout(300);await p.click('#yrPlay');await p.waitForTimeout(500);
  const names=['1-open','2-chapters','3-days','4-month','5-books','6-when','6b-verse','7-kept','8-end'];
  for(let i=0;i<9;i++){const ax=await axe(p,'#lstory');if(ax.length)ok(false,tag+' axe slide '+i+': '+ax.join(' | '));
   if([0,3,4,6,7,8].includes(i)||tag==='phone-light')await shot(p,tag+'-'+names[i]);if(i<8){await p.keyboard.press('ArrowRight');await p.waitForTimeout(200)}}
  ok(true,tag+': every slide checked with axe');
  await p.evaluate(()=>{window.__sh=null;navigator.canShare=()=>true;navigator.share=async o=>{window.__sh=o}});
  await p.click('#stShare');await p.waitForTimeout(2500);
  const sh=await p.evaluate(()=>window.__sh&&{t:window.__sh.text,f:window.__sh.files?.[0]?.name,s:window.__sh.files?.[0]?.size});
  ok(sh&&/^My 2026 in Lamp: 26 chapters on 27 days in 2 books of the Bible, and a run of 12 days in a row\. My verse of the year: John 3:16\. http/.test(sh.t)&&sh.f==='lamp-milestone.png'&&sh.s>20000,tag+': Share makes a picture of the year '+JSON.stringify(sh));
  await p.click('#stDone');await p.waitForTimeout(300);ok(!(await p.$('#lstory'))&&!(await p.evaluate(()=>document.documentElement.classList.contains('meeting'))),tag+': Done closes the story')}
 else{await p.keyboard.press('Escape');await p.waitForTimeout(300);ok(!(await p.$('#lstory')),tag+': Escape closes the story')}
 ok(errs.length===0,tag+': no page errors '+errs.join(';'));await ctx.close()}

// 3. the year before: 2025 has two chapters, no month or when slides
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',st:YST,now:'2026-11-26T09:00:00+02:00'});
 await path(p);await p.click('#yrPrev');await p.waitForTimeout(400);
 await p.click('#yrPlay');await p.waitForTimeout(500);const S=await walk(p);
 ok(S.length===5&&S[0].k==='Your 2025 with Lamp'&&S[0].h==='A year with the Bible'&&S[1].n==='2'&&!S.some(s=>/fullest|When you read/.test(s.k))&&S[S.length-1].k==='Into 2026','2025: '+S.map(s=>s.k+(s.n?' '+s.n:'')).join(' / '));
 ok(S[3].h==='All in '+S[3].h.replace('All in ','')&&S[3].p==='','one book: '+S[3].h);
 await p.keyboard.press('Escape');await p.waitForTimeout(300);
 ok(await p.evaluate(()=>document.activeElement?.closest?.('#yrCard')!=null||document.activeElement===document.body),'focus is back on the page after closing');
 ok(errs.length===0,'2025: no page errors '+errs.join(';'));await ctx.close()}

// 4. a year with nothing read has no Play button; the all-time story still works
{const {ctx,p}=await open({w:390,h:844,cs:'light',st:{done:{1:D('2026-02-02')},settings:{onboarded:true,welcomed:true,intro:false,hsTip:1}},now:'2027-03-01T09:00:00+02:00'});
 await path(p);ok(!(await p.$('#yrPlay'))&&/Nothing yet this year/.test(await txt(p,'#yrCard')),'no Play your year in a year with nothing read');
 await p.click('#yrPrev');await p.waitForTimeout(400);ok(!!(await p.$('#yrPlay')),'last year has the button');
 await p.evaluate(()=>document.querySelector('#storyGo').click());await p.waitForTimeout(400);
 ok(await p.evaluate(()=>document.querySelector('#lstory')?.getAttribute('aria-label'))==='Your Lamp story'&&(await slide(p)).k==='Your Lamp story'&&!/yst/.test((await slide(p)).cls),'Your Lamp story (all time) is unchanged');
 await ctx.close()}

// 5. Today nudge in December: Play your year
for(const [w,h,cs] of [[390,844,'light'],[1440,900,'dark'],[390,844,'dark'],[1440,900,'light']]){const tag=(w<800?'phone':'desk')+'-'+cs;
 const {ctx,p,errs}=await open({w,h,cs,st:YST,now:'2026-12-10T09:00:00+02:00'});
 const bt=await p.evaluate(()=>[...document.querySelectorAll('#yTeaser .mt-act .btn')].map(b=>{const r=b.getBoundingClientRect();return [b.textContent.trim(),Math.round(r.height),Math.round(r.right),Math.round(r.top)]}));
 ok(bt.map(x=>x[0]).join('|')==='Play your year|See the numbers|Not now'&&bt.every(x=>x[1]>=44&&x[2]<=w),tag+': December nudge buttons '+JSON.stringify(bt));
 ok((await axe(p,'#yTeaser')).length===0,tag+': axe nudge');
 await p.$eval('#yTeaser',e=>e.scrollIntoView({block:'center'}));await shot(p,tag+'-9-nudge');
 if(tag==='phone-light'){await p.click('#ytPlay');await p.waitForTimeout(500);const S=await walk(p);
  ok(S[0].k==='Your 2026 with Lamp'&&S[0].h==='A year with the Bible'&&S[S.length-1].k==='Into 2027','in December the story says A year with the Bible and ends Into 2027');
  await shot(p,tag+'-9-end-december');
  ok(await p.evaluate(()=>localStorage.getItem('lamp-yr-seen-2026'))==='1'&&!(await p.$('#yTeaser')),'Play your year remembers the nudge and removes it');
  await p.keyboard.press('Escape')}
 ok(errs.length===0,tag+': no page errors '+errs.join(';'));await ctx.close()}

// 6. feel: the tapped tab's icon springs (motion on only), laptop sidebar too
for(const [w,h,rm] of [[390,844,'no-preference'],[1440,900,'no-preference'],[390,844,'reduce']]){const tag=(w<800?'phone':'desk')+' '+rm;
 const {ctx,p,errs}=await open({w,h,cs:'light',st:YST,now:'2026-11-26T09:00:00+02:00',rm});
 const bar=w<800?'#tabBtns':'#navBtns';
 // record every animation started, so a slow machine that finishes the 540 ms spring before we look still counts it
 await p.evaluate(()=>{const o=Element.prototype.animate;window.__an=[];Element.prototype.animate=function(...x){const a=o.apply(this,x);window.__an.push([this,a]);return a}});
 await p.click(`${bar} [data-v="learn"]`);await p.waitForTimeout(120);
 // the spring waits for the new screen; on a busy machine that can take longer than 120 ms, so wait up to 1.5 s for it to start
 if(rm!=='reduce')await p.waitForFunction(b=>{const s=document.querySelector(`${b} [data-v="learn"] svg`);return s&&window.__an.some(([e,x])=>e===s&&x.id==='tb')},bar,{timeout:1500}).catch(()=>{});
 const a=await p.evaluate(b=>{const s=document.querySelector(`${b} [data-v="learn"] svg`);return s?window.__an.filter(([e,x])=>e===s&&x.id==='tb').length:-1},bar);
 const cur=await p.evaluate(b=>document.querySelector(`${b} [aria-current]`)?.dataset.v,bar);
 if(rm==='reduce')ok(a===0&&cur==='learn',tag+': no spring with reduced motion, tab still changes');
 else{ok(a===1&&cur==='learn',tag+': the tapped tab\'s icon springs once ('+a+')');
  await p.waitForTimeout(700);const tf=await p.evaluate(b=>getComputedStyle(document.querySelector(`${b} [data-v="learn"] svg`)).transform,bar);
  ok(w<800?/matrix\(1, 0, 0, 1, 0, -1\)/.test(tf):tf==='none',tag+': the icon settles back where it was ('+tf+')');
  await p.evaluate(()=>scrollTo(0,400));await p.click(`${bar} [data-v="learn"]`);await p.waitForTimeout(80);
  const a2=await p.evaluate(b=>document.querySelector(`${b} [data-v="learn"] svg`).getAnimations().filter(x=>x.id==='tb').map(x=>x.effect.getTiming().duration),bar);
  ok(a2.length===1&&a2[0]===380,tag+': tapping the tab you are on gives a softer spring '+JSON.stringify(a2));}
 ok(errs.length===0,tag+': no page errors '+errs.join(';'));await ctx.close()}

console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS');await b.close();process.exit(fails?1:0)})();
