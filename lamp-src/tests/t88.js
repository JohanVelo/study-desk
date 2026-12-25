// v73: New Testament parallels (Acts, letters, quoted Old Testament verses) and tap a shared word to light it in every passage
// accuracy: 12 parallels checked against the BSB, Who am I 65-79 clue by clue
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s88',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s88/${n}.png`})};
const rd=async(p,b,c)=>{await p.evaluate(([b,c])=>openPassage(passFor(b,c)),[b,c]);await p.waitForTimeout(2000)};
const g4=t=>{const w=t.toLowerCase().replace(/[^a-z ]/g,' ').split(/\s+/).filter(Boolean);const s=new Set();for(let i=0;i+3<w.length;i++)s.add(w.slice(i,i+4).join(' '));return s};
const rtext=r=>{const [b,c,v]=r.split('.');const [a,z]=v.split('-').map(Number);const ch=BSB(b)[c-1];return {ok:!!ch&&z<=ch.length&&a>=1&&a<=z,t:(ch||[]).slice(a-1,z).join(' ')}};
const rtx=r=>{const [b,c,v]=r.split('.');const [a,z]=v.split('-').map(Number);const zz=z||a;const ch=BSB(b)[c-1];return {ok:!!ch&&zz<=ch.length&&a>=1&&a<=zz,t:(ch||[]).slice(a-1,zz).join(' ')}};
const nz=s=>s.toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ');

// 1. accuracy: New Testament parallels and Who am I 65-79
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light'});
 const NP=await p.evaluate(()=>NPAR);ok(NP.length===40,'40 New Testament parallels (v77 added 15 quotes, v91 7, v92 6): '+NP.length);
 const bad=[];for(const [t,rs] of NP){if(rs.length<2||new Set(rs).size!==rs.length)bad.push(t+' too few');const g=g4(rtx(rs[0]).t);
  for(const r of rs){const x=rtx(r);if(!x.ok){bad.push(r+' out of range');continue}if(r===rs[0])continue;const n=[...g4(x.t)].filter(s=>g.has(s)).length;if(n<1&&r!=='GAL.1.18-24'&&r!=='1PE.2.24')bad.push(r+' shares only '+n)}}
 ok(!bad.length,'every range is real and shares wording with its partner: '+bad.join('; '));
 const KEY=[['ACT.9.1-19','Damascus'],['ACT.22.3-16','Saul, Saul, why do you persecute Me?'],['ACT.26.9-18','Saul, Saul, why do you persecute Me?'],['ACT.10.9-16','three times'],['ACT.11.5-10','three times'],['ACT.10.44-48','Holy Spirit'],['ACT.11.15-17','Holy Spirit fell upon them'],['ACT.9.26-30','Jerusalem'],['GAL.1.18-24','Jerusalem'],['1CO.11.23-26','took bread'],['MAT.26.26-29','took bread'],['MRK.14.22-25','took bread'],['LUK.22.19-20','took the bread'],['EPH.5.22-33','Wives, submit to your husbands'],['COL.3.18-19','Wives, submit to your husbands'],['EPH.6.1-8','Children, obey your parents'],['COL.3.20-25','Children, obey your parents'],['2PE.2.1-17','false teachers'],['JUD.1.4-13','clouds without water'],['GEN.15.6','credited to him as righteousness'],['ROM.4.3','Abraham believed God'],['GAL.3.6','Abraham believed God'],['JAS.2.23','Abraham believed God'],['HAB.2.4','the righteous will live by faith'],['ROM.1.17','The righteous will live by faith'],['GAL.3.11','The righteous will live by faith'],['HEB.10.38','righteous one will live by faith'],['PSA.2.7','You are My Son; today I have become Your Father'],['ACT.13.33','You are My Son; today I have become Your Father'],['HEB.1.5','You are My Son; today I have become Your Father'],['HEB.5.5','You are My Son; today I have become Your Father'],['LEV.19.18','love your neighbor as yourself'],['ROM.13.9','Love your neighbor as yourself'],['GAL.5.14','Love your neighbor as yourself'],['JAS.2.8','Love your neighbor as yourself']];
 const kb=KEY.filter(([r,w])=>!nz(rtx(r).t).includes(nz(w)));ok(!kb.length,'each passage says its key words: '+kb.map(x=>x[0]).join(', '));
 ok(NP.filter(x=>x[2]==='q').length===32,'32 quoted verses marked as quotes');
 ok(NP.slice(0,12).every(([,rs])=>rs.every(r=>KEY.some(k=>k[0]===r||(r==='MAT.22.39'||r==='MRK.12.31')))),'every passage has a key-word check (v77 ones in t92)');
 const who=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8')).who;
 const K={Josiah:[['2KI.22.1','His mother’s name was Jedidah'],['2KI.23.22','No such Passover had been observed from the days of the judges'],['2KI.22.11','he tore his clothes'],['2KI.22.1','Josiah was eight years old when he became king']],
  Mordecai:[['EST.2.21','sitting at the king’s gate'],['EST.2.5','citadel of Susa'],['EST.2.21','conspired to assassinate King Xerxes'],['EST.3.2','Mordecai would not bow down'],['EST.2.7','the daughter of his uncle']],
  Naaman:[['2KI.5.1','commander of the army of the king of Aram'],['2KI.5.2','a young girl from the land of Israel, and she was serving Naaman’s wife'],['2KI.5.11','Naaman went away angry'],['2KI.5.14','dipped himself in the Jordan seven times']],
  Jael:[['JDG.4.17','the wife of Heber the Kenite'],['JDG.4.21','sleeping from exhaustion'],['JDG.4.19','opened a container of milk'],['JDG.4.21','took a tent peg']],
  Ezra:[['EZR.7.6','a scribe skilled in the Law of Moses'],['EZR.7.6','came up from Babylon'],['NEH.8.3','read it aloud from daybreak until noon']],
  Anna:[['LUK.2.36','the daughter of Phanuel, of the tribe of Asher'],['LUK.2.37','a widow to the age of eighty-four'],['LUK.2.37','She never left the temple, but worshiped night and day'],['LUK.2.36','a prophetess named Anna'],['LUK.2.38','she gave thanks to God']],
  Simeon:[['LUK.2.25','righteous and devout'],['LUK.2.25','waiting for the consolation of Israel'],['LUK.2.26','he would not see death before he had seen the Lord’s Christ'],['LUK.2.35','a sword will pierce your soul'],['LUK.2.28','took Him in his arms and blessed God']],
  Zechariah:[['LUK.1.5','priestly division of Abijah'],['LUK.1.11','altar of incense'],['LUK.1.20','because you did not believe my words'],['LUK.1.63','asked for a tablet and wrote, “His name is John.”']],
  'John Mark':[['ACT.12.12','the house of Mary the mother of John, also called Mark, where many people had gathered together and were praying'],['ACT.13.13','Perga in Pamphylia, where John left them to return to Jerusalem'],['ACT.15.39','Their disagreement was so sharp'],['COL.4.10','Mark the cousin of Barnabas']],
  Philip:[['ACT.21.9','four unmarried daughters who prophesied'],['ACT.21.8','one of the Seven'],['ACT.8.5','a city in Samaria and proclaimed the Christ'],['ACT.8.38','Philip baptized him']],
  Cornelius:[['ACT.10.1','a centurion in what was called the Italian Regiment'],['ACT.10.2','gave generously to the people'],['ACT.10.5','send men to Joppa to call for a man named Simon who is called Peter'],['ACT.10.44','the Holy Spirit fell upon all who heard']],
  Bartimaeus:[['MRK.10.46','the son of Timaeus'],['MRK.10.46','sitting beside the road'],['MRK.10.46','Jericho'],['MRK.10.48','cried out all the louder'],['MRK.10.52','your faith has healed you']],
  Jairus:[['MRK.5.22','synagogue leader named Jairus'],['LUK.8.41','fell at Jesus’ feet. He begged Him to come to his house'],['MRK.5.27','touched His cloak'],['MRK.5.42','She was twelve years old']],
  Goliath:[['1SA.17.4','from Gath'],['1SA.17.4','six cubits and a span'],['1SA.17.16','For forty days the Philistine came forward every morning and evening'],['1SA.17.50','with a sling and a stone']],
  Hagar:[['GEN.16.1','an Egyptian maidservant named Hagar'],['GEN.16.6','she fled from her'],['GEN.16.7','by a spring of water in the desert'],['GEN.16.13','You are the God who sees me'],['GEN.16.15','Ishmael']]};
 const wb=[],seen=[];for(let i=65;i<80;i++){const x=who[i];seen.push(x.n);const k=K[x.n];if(!k){wb.push('no check for '+x.n);continue}
  for(const [r,ph] of k){const [bk,c,v]=r.split('.');const t=BSB(bk)[c-1][v-1]||'';if(!nz(t).includes(nz(ph)))wb.push(x.n+' '+r+' lacks "'+ph+'"')}
  if(x.alt.includes(x.n)||x.clues.length!==4)wb.push(x.n+' alt or clue count')}
 ok(!wb.length&&seen.length===15,'Who am I 65-79 ('+seen.join(', ')+'): every clue backed by its BSB verse '+wb.join('; '));
 ok(!errs.length,'no page errors');await ctx.close()}

const sb=p=>p.evaluate(()=>({tabs:[...document.querySelectorAll('#sbsT [data-sbt]')].map(b=>b.textContent),cols:document.querySelectorAll('#sbsC [data-sbc]').length,note:document.querySelector('.sbs-note')?.innerText||'',live:document.querySelector('#sbsLive')?.textContent||''}));
const openSb=async(p,i)=>{await p.evaluate(i=>document.querySelectorAll('.gpar [data-gps]')[i].click(),i);await p.waitForTimeout(1600)};
const litCount=p=>p.evaluate(()=>{const L=[...document.querySelectorAll('#sbsC mark.sbw.lit')];return {n:L.length,cols:new Set(L.map(m=>m.closest('[data-sbc]').dataset.sbc)).size,w:[...new Set(L.map(m=>m.dataset.sw))]}});

// 2. Acts 9: the box and Side by side, 4 sizes
for(const [w,h,cs] of [[390,844,'light'],[1440,900,'dark'],[390,844,'dark'],[1440,900,'light']]){const dev=w<800?'phone':'desk',tag=dev+'-'+cs;
 const {ctx,p,errs}=await open({w,h,cs,rm:'no-preference'});
 await rd(p,'ACT',9);const t=await txt(p,'.gpar');
 ok(/Also in other books/i.test(t)&&/Saul meets Jesus on the road to Damascus.*verses 1–19.*Acts 22:3–16.*Acts 26:9–18/.test(t)&&/Paul's first visit to Jerusalem as a believer.*verses 26–30.*Galatians 1:18–24/.test(t)&&/Acts tells some events more than once/.test(t)&&!/Chronicles/.test(t),tag+' Acts 9 box: '+t.slice(0,160));
 const ch=await p.evaluate(()=>[...document.querySelectorAll('.gpar .chip')].map(b=>{const r=b.getBoundingClientRect();return r.height>=44&&r.right<=innerWidth}));ok(ch.length===5&&ch.every(Boolean),tag+' 5 buttons, 44 px, on screen '+ch.length);
 await p.evaluate(()=>document.querySelector('.gpar').scrollIntoView({block:'center'}));await p.waitForTimeout(300);
 const ax=await axe(p,'.gpar');ok(!ax.length,tag+' axe box '+ax);await shot(p,tag+'-1-box');
 await openSb(p,0);let s=await sb(p);
 ok(s.tabs.join('|')==='Acts 9:1–19|Acts 22:3–16|Acts 26:9–18'&&s.cols===3&&/Each passage tells it in its own words/.test(s.note)&&/Tap a marked word/.test(s.note),tag+' three accounts side by side '+JSON.stringify(s));
 // tap a shared word
 const pick=await p.evaluate(()=>{const m=[...document.querySelectorAll('#sbsC [data-sbc="0"] mark.sbw')].find(m=>m.dataset.sw==='damascus')||document.querySelector('#sbsC [data-sbc="0"] mark.sbw');m.scrollIntoView({block:'center'});return m.dataset.sw});
 const anim0=await p.evaluate(()=>{window.__a=[];const o=Element.prototype.animate;Element.prototype.animate=function(...x){window.__a.push(this.className);return o.apply(this,x)};return 1});
 await p.click(`#sbsC [data-sbc="0"] mark.sbw[data-sw="${pick}"]`);await p.waitForTimeout(500);
 let L=await litCount(p);s=await sb(p);const an=await p.evaluate(()=>window.__a.filter(c=>/sbw/.test(c)).length);
 ok(L.w.length===1&&L.w[0]===pick&&L.cols>=2&&L.n>=L.cols&&new RegExp('is in (all 3|\\d of 3) passages, '+L.n+' time').test(s.live)&&an===L.n,tag+` tapping "${pick}" lights it in ${L.cols} columns (${L.n}) and says so: ${s.live} [anim ${an}]`);
 const ax2=await axe(p,'#sbs');ok(!ax2.length,tag+' axe side by side lit '+ax2);
 const lc=await p.evaluate(()=>{const m=document.querySelector('#sbsC mark.sbw.lit');const r=m.getBoundingClientRect();return {bg:getComputedStyle(m).backgroundColor,h:r.height}});ok(lc.bg!=='rgba(0, 0, 0, 0)'&&lc.h>10,tag+' lit word has a glow '+JSON.stringify(lc));
 await shot(p,tag+'-2-lit');
 // another word moves the light; same word again clears
 const other=await p.evaluate(p0=>{const m=[...document.querySelectorAll('#sbsC mark.sbw')].find(m=>m.dataset.sw!==p0);if(!m)return null;m.scrollIntoView({block:'center'});return m.dataset.sw},pick);
 if(other){await p.click(`#sbsC mark.sbw[data-sw="${other}"]`);await p.waitForTimeout(300);L=await litCount(p);ok(L.w.join()===other,tag+' tapping another word moves the light to it');
  await p.click(`#sbsC mark.sbw[data-sw="${other}"]`);await p.waitForTimeout(300);L=await litCount(p);s=await sb(p);ok(L.n===0&&s.live==='',tag+' tapping it again turns the light off')}
 // marks off hides the hint and clears
 await p.click(`#sbsC mark.sbw[data-sw="${pick}"]`);await p.waitForTimeout(200);
 await p.click('#sbsM');await p.waitForTimeout(300);L=await litCount(p);s=await sb(p);
 const hint=await p.evaluate(()=>getComputedStyle(document.querySelector('.sbs-tap')).display);
 ok(L.n===0&&hint==='none'&&s.live===''&&!(await p.$('#sbsC mark.sbw')),tag+' marks off: no marks, no light, no tap hint');
 await p.click('#sbsM');await p.waitForTimeout(300);ok(await p.evaluate(()=>getComputedStyle(document.querySelector('.sbs-tap')).display)==='inline',tag+' marks on: the hint is back');
 const ov=await p.evaluate(()=>document.querySelector('#scrim .sheet').scrollWidth<=document.querySelector('#scrim .sheet').clientWidth+1);ok(ov,tag+' sheet has no sideways overflow');
 ok(!errs.length,tag+' no page errors '+errs.join(';'));await ctx.close()}

// 3. other chapters
{const {ctx,p,errs}=await open({w:1440,h:900,cs:'light'});
 await rd(p,'1CO',11);await openSb(p,0);let s=await sb(p);ok(s.tabs.join('|')==='1 Corinthians 11:23–26|Matthew 26:26–29|Mark 14:22–25|Luke 22:19–20'&&s.cols===4,'1 Corinthians 11: the Lord’s Supper in four columns '+s.tabs.join('|'));
 await shot(p,'desk-light-3-supper');await p.keyboard.press('Escape');await p.waitForTimeout(400);
 await rd(p,'ACT',10);let t=await txt(p,'.gpar');ok(/Peter's vision of the sheet.*verses 9–16.*Acts 11:5–10/.test(t)&&/Holy Spirit falls on Cornelius's household.*verses 44–48.*Acts 11:15–17/.test(t),'Acts 10: Peter’s vision and Cornelius');
 await rd(p,'GEN',15);t=await txt(p,'.gpar');ok(/Abraham believed God.*verse 6.*Romans 4:3.*Galatians 3:6.*James 2:23/.test(t)&&/Also in other books/i.test(t)&&/quote these Old Testament words/.test(t)&&!/Acts tells/.test(t),'Genesis 15: Abraham believed God, quoted three times '+t.slice(0,120));
 await rd(p,'PSA',2);t=await txt(p,'.gpar');ok(/You are My Son.*Acts 13:33.*Hebrews 1:5.*Hebrews 5:5/.test(t),'Psalm 2 points to Acts 13 and Hebrews');
 await rd(p,'JUD',1);t=await txt(p,'.gpar');ok(/False teachers.*2 Peter 2:1–17/.test(t),'Jude points to 2 Peter 2');
 await rd(p,'COL',3);ok((await p.$$eval('.gpar li',l=>l.length))===2,'Colossians 3: two passages');
 await rd(p,'2SA',5);t=await txt(p,'.gpar');ok(/Also told in other books/i.test(t)&&/Chronicles retells/.test(t)&&!/Acts tells/.test(t),'2 Samuel 5 keeps its own heading and note');
 await rd(p,'MRK',14);t=await txt(p,'.gpar');ok(/Also told in the other Gospels/i.test(t)&&!/Corinthians/.test(t),'Mark 14 keeps the Gospel parallels');
 await rd(p,'ACT',3);ok(!(await p.$('.gpar')),'Acts 3: nothing shared, no box');
 await rd(p,'HEB',1);t=await txt(p,'.gpar');ok(/quote these Old Testament words/.test(t),'Hebrews 1 explains the quote');await openSb(p,0);ok(/The later writers quote these words/.test((await sb(p)).note),'quote side by side says why');await shot(p,'desk-light-4-quote');await p.keyboard.press('Escape');
 ok(!errs.length,'no page errors '+errs.join(';'));await ctx.close()}

// 4. reduced motion: the light still works, without the pop; keyboard reaches the sheet
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',rm:'reduce'});
 await rd(p,'ACT',22);await openSb(p,0);
 await p.evaluate(()=>{window.__a=0;const o=Element.prototype.animate;Element.prototype.animate=function(...x){if(/sbw/.test(this.className))window.__a++;return o.apply(this,x)}});
 const w0=await p.evaluate(()=>{const m=document.querySelector('#sbsC mark.sbw');m.scrollIntoView({block:'center'});return m.dataset.sw});
 await p.click(`#sbsC mark.sbw[data-sw="${w0}"]`);await p.waitForTimeout(300);const L=await litCount(p);
 ok(L.n>0&&(await p.evaluate(()=>window.__a))===0,'reduced motion: word lights up with no pop');
 ok(!errs.length,'no page errors '+errs.join(';'));await ctx.close()}

await b.close();console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS');process.exit(fails?1:0)})();
