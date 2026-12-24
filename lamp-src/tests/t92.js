// v77: Old Testament words quoted in the New (15 more, and a box of them in the Gospels), In order shows each event's verse, a hint glow after two slips
// accuracy: all 40 In order timelines checked event by event against the BSB
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s92',{recursive:true});
const NOW='2026-12-10T07:00:00+02:00';
const BSB=c=>JSON.parse(fs.readFileSync(`${__dirname}/../../lamp/bib/BSB/${c}.json`,'utf8'));
const SEED=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});S.set('gm/u_me',{joined:'2026-01-01',seen:now})};
const ST={done:{1:'2026-12-08T08:00:00+02:00'},settings:{onboarded:true,welcomed:true,intro:false,hsTip:1}};
const open=async(o)=>{const ctx=await b.newContext({viewport:{width:o.w,height:o.h},colorScheme:o.cs,hasTouch:o.w<800,reducedMotion:o.rm||'reduce',locale:'en-GB',timezoneId:'Africa/Johannesburg',serviceWorkers:'block'});
  await ctx.route('**/lamp.html',async r=>{const res=await r.fetch();let t=await res.text();t='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+t;r.fulfill({response:res,body:t,headers:{...res.headers(),'content-type':'text/html'}})});
  await ctx.addInitScript(t=>{const D=Date,off=t-D.now();class FD extends D{constructor(...a){if(!a.length)super(D.now()+off);else super(...a)}static now(){return D.now()+off}};window.Date=FD},new Date(o.now||NOW).getTime());
  await ctx.addInitScript(st=>{if(!localStorage.getItem('lamp-state-v1'))localStorage.setItem('lamp-state-v1',JSON.stringify(st))},ST);
  await ctx.addInitScript(MOCK);await ctx.addInitScript(SEED);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(base);await p.waitForTimeout(2000);return {ctx,p,errs}};
const txt=(p,s)=>p.evaluate(s=>document.querySelector(s)?.innerText.replace(/\n/g,' | ')||'',s);
const axe=(p,sel)=>p.evaluate(AXE+`;(async()=>{document.documentElement.lang="en";const x=await axe.run(document.querySelector(${JSON.stringify(sel)}),{resultTypes:["violations"]});return x.violations.filter(v=>["serious","critical"].includes(v.impact)).map(v=>v.id+":"+v.nodes.map(n=>n.target+" "+n.failureSummary.slice(-90)).join(";"))})()`);
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s92/${n}.png`})};
const rd=async(p,bk,c)=>{await p.evaluate(([bk,c])=>openPassage(passFor(bk,c)),[bk,c]);await p.waitForTimeout(2000)};
const rtx=r=>{const [bk,c,v]=r.split('.');const [a,z]=v.split('-').map(Number);const zz=z||a;const ch=BSB(bk)[c-1];return {ok:!!ch&&zz<=ch.length&&a>=1&&a<=zz,t:(ch||[]).slice(a-1,zz).join(' ')}};
const nz=s=>s.toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ');
const g3=t=>{const w=t.toLowerCase().replace(/[^a-z ]/g,' ').split(/\s+/).filter(Boolean);const s=new Set();for(let i=0;i+2<w.length;i++)s.add(w.slice(i,i+3).join(' '));return s};
const ORD=['GEN','EXO','LEV','NUM','DEU','JOS','JDG','RUT','1SA','2SA','1KI','2KI','1CH','2CH','EZR','NEH','EST','JOB','PSA','PRO','ECC','SNG','ISA','JER','LAM','EZK','DAN','HOS','JOL','AMO','OBA','JON','MIC','NAM','HAB','ZEP','HAG','ZEC','MAL','MAT','MRK','LUK','JHN','ACT','ROM','1CO','2CO','GAL','EPH','PHP','COL','1TH','2TH','1TI','2TI','TIT','PHM','HEB','JAS','1PE','2PE','1JN','2JN','3JN','JUD','REV'];

// 1. accuracy: every In order event has the BSB verse where it happens, and the verses run in order
{const bank=JSON.parse(fs.readFileSync(__dirname+'/../../lamp/fun/bank.json','utf8'));const src=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8'));
 const O=bank.order;ok(O.length===40&&JSON.stringify(O)===JSON.stringify(src.order),'40 timelines, app and source copies match');
 // one word or phrase from each event's verse that proves it is the right moment
 const K=[['let there be light','separated the waters','two great lights','every bird','male and female'],
 ['dust of the ground','made a woman','ate it','banished him','killed him'],
 ['precisely as God had commanded','two by two','forty days','Ararat','My rainbow'],
 ['left Haran','his relative Lot','Abraham','bore a son','Moriah'],
 ['sold him the birthright','he blessed him','a dream about a ladder','Rachel as his wife','wrestled with him until daybreak'],
 ['robe of many colors','sold him','prison','The dreams of Pharaoh','buy grain'],
 ['papyrus basket','fled from Pharaoh','Zipporah','bush','headed back to Egypt'],
 ['struck the water of the Nile','the frogs came up','hail','east wind','darkness'],
 ['slaughter the Passover lamb','through the sea on dry ground','bread','water will come out of it','God spoke all these words'],
 ['hidden them','crossed over the dry ground','the wall collapsed','the sun stood still','portions that the Israelites inherited'],
 ['Othniel','Ehud','Deborah','three hundred men','struck down a thousand men'],
 ['in a winepress','Baal’s altar torn down','fleece','three hundred men','Midianite army fled'],
 ['give birth to a son','tore the lion apart','riddle','My hair has never been cut','the temple fell'],
 ['land of Moab','Naomi was left without her two sons','field belonging to Boaz','Boaz took Ruth','named him Obed'],
 ['Hannah prayed','named him Samuel','Samuel! Samuel!','appoint a king','poured it on Saul’s head'],
 ['anointed him','pick up his harp','with a sling and a stone','deliver your enemy into your hand','anointed him king over Israel'],
 ['ark of God','slept with her','You are that man','Absalom reigns','anointed Solomon'],
 ['an understanding heart','built the temple and finished it','dedicated the house of the LORD','queen of Sheba','To your tents, O Israel'],
 ['there will be nei','ravens','the child’s life returned','the fire of the LORD fell','whirlwind'],
 ['Asa became king of Judah','Jehoshaphat son of Asa became king','Uzziah','Hezekiah son of Ahaz became king','Josiah was eight years old'],
 ['Nebuchadnezzar','burned down the house of the LORD','build the house of the LORD','this temple was completed','the wall was completed'],
 ['king’s food','its interpretation','the fire had no effect','MENE, MENE, TEKEL, PARSIN','den of lions'],
 ['Vashti','royal crown','destroy all','gold scepter','hanged Haman'],
 ['Tarshish','violent storm','great fish','Nineveh will be overturned','shade over Jonah’s head'],
 ['appeared to Zechariah','angel Gabriel','greeted Elizabeth','gave birth to a son','laid Him in a manger'],
 ['born in Bethlehem','worshiped Him','withdrew to Egypt','Herod died','Nazareth'],
 ['baptized','tempted by the devil','Simon called Peter and his brother Andrew','healing every disease','went up on the mountain'],
 ['the one You love is sick','for two days','Martha','Jesus wept','came out'],
 ['give me my share','squandered his wealth','feed the pigs','went to his father','Let us feast'],
 ['fell into the hands of robbers','a priest','a Levite','bandaged his wounds','gave them to the innkeeper'],
 ['Jesus sat on them','drove out all who were buying and selling','this is My body','prayed','arrested Him'],
 ['before the rooster crows, you will deny Me three times','cutting off his right ear','courtyard of the high priest','I do not know the man','went outside and wept bitterly'],
 ['Pilate','Simon of Cyrene','they crucified Him','placed it in a tomb','the stone had been rolled away'],
 ['did not find the body','Mary','walked along with them','Thomas','taken up'],
 ['taken up','Matthias','filled with the Holy Spirit','stoning him','Saul, Saul'],
 ['Peter stood up with the Eleven','feet and ankles were made strong','Tabitha, get up','Cornelius met him','an angel of the Lord appeared'],
 ['a young man named Saul','Saul, Saul','sent them off','threw them into prison','Malta'],
 ['Timothy','Lydia','earthquake','Men of Athens','went to Corinth'],
 [],[]];
 const bad=[];O.forEach((x,i)=>{if(!Array.isArray(x.v)||x.v.length!==x.e.length||x.e.length!==5){bad.push(x.t+' needs 5 events with 5 verses');return}
  const last={};x.v.forEach((r,k)=>{const q=rtx(r);if(!q.ok){bad.push(r+' out of range');return}const [bk,c,v]=r.split('.');const n=+c*1000+(+v);if(last[bk]!==undefined&&n<last[bk])bad.push(x.t+': '+r+' comes before the event above it');last[bk]=n;
   if(i<38&&!nz(q.t).includes(nz(K[i][k])))bad.push(x.t+' / '+x.e[k]+': '+r+' lacks "'+K[i][k]+'"')})});
 ok(!bad.length,'all 40 timelines: every event tied to a BSB verse that tells it, in story order: '+bad.join('; '));
 const bk=O.slice(38).map(x=>x.v.map(r=>ORD.indexOf(r.split('.')[0])));ok(bk.every(a=>a.every((n,k)=>n>=0&&(k===0||n>a[k-1]))),'the two books-in-order sets follow the order in our Bibles');
 ok(/our Bibles/.test(O[38].t),'the Old Testament set says it is the order in our Bibles (the Hebrew Bible orders them differently)');
 ok(O[10].e[0]==='Othniel rescues Israel'&&O[26].e[3]==='Heals the sick across Galilee','Judges and Jesus\' ministry now have five events too');
 const refs=O.flatMap(x=>[x.ref]);ok(refs.every(r=>rtx(r).ok),'every Read it verse is real')}

// 2. accuracy: the 15 new quotations
const QK={'ISA.7.14':'the virgin will be with child','MAT.1.23':'the virgin will be with child','MIC.5.2':'Bethlehem','MAT.2.6':'Bethlehem','HOS.11.1':'out of Egypt I called My son','MAT.2.15':'Out of Egypt I called My Son',
 'ISA.40.3':'A voice of one calling','MAT.3.3':'A voice of one calling in the wilderness','MRK.1.3':'A voice of one calling in the wilderness','LUK.3.4':'A voice of one calling in the wilderness','JHN.1.23':'a voice of one calling in the wilderness',
 'DEU.8.3':'man does not live on bread alone','MAT.4.4':'Man shall not live on bread alone','LUK.4.4':'Man shall not live on bread alone','ISA.61.1-2':'to preach good news to the poor','LUK.4.18-19':'to preach good news to the poor',
 'GEN.2.24':'one flesh','MAT.19.5':'one flesh','MRK.10.7-8':'one flesh','EPH.5.31':'one flesh','ZEC.9.9':'riding on a donkey','MAT.21.5':'riding on a donkey','JHN.12.15':'colt of a donkey',
 'PSA.118.22':'The stone the builders rejected','MAT.21.42':'The stone the builders rejected','MRK.12.10':'The stone the builders rejected','LUK.20.17':'The stone the builders rejected','ACT.4.11':'the stone you builders rejected','1PE.2.7':'The stone the builders rejected',
 'DEU.6.5':'love the LORD your God with all your heart','MAT.22.37':'Love the Lord your God with all your heart','MRK.12.30':'Love the Lord your God with all your heart','LUK.10.27':'Love the Lord your God with all your heart',
 'PSA.110.1':'Sit at My right hand','MAT.22.44':'Sit at My right hand','MRK.12.36':'Sit at My right hand','LUK.20.42-43':'Sit at My right hand','ACT.2.34-35':'Sit at My right hand','HEB.1.13':'Sit at My right hand',
 'PSA.22.1':'My God, my God, why have You forsaken me','MAT.27.46':'My God, My God, why have You forsaken Me','MRK.15.34':'My God, My God, why have You forsaken Me',
 'JOL.2.28-32':'I will pour out My Spirit on all people','ACT.2.17-21':'I will pour out My Spirit on all people','ISA.53.7-8':'He was led like a lamb to the slaughter','ACT.8.32-33':'He was led like a sheep to the slaughter',
 'ISA.53.5':'by His stripes we are healed','1PE.2.24':'By His stripes you are healed','MAT.22.39':'Love your neighbor as yourself','MRK.12.31':'Love your neighbor as yourself'};
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light'});
 const NP=await p.evaluate(()=>NPAR);const Q=NP.slice(12,27);ok(Q.length===15&&Q.every(x=>x[2]==='q'),'15 new quotations, all marked as quotes');
 const bad=[];for(const [t,rs] of [...Q,NP[11]]){if(new Set(rs).size!==rs.length)bad.push(t+' repeats');const g=g3(rtx(rs[0]).t);
  if(ORD.indexOf(rs[0].split('.')[0])>38)bad.push(t+' does not start in the Old Testament');
  for(const r of rs){const x=rtx(r);if(!x.ok){bad.push(r+' out of range');continue}if(!QK[r]&&!['LEV.19.18','ROM.13.9','GAL.5.14','JAS.2.8'].includes(r))bad.push(r+' has no key words');else if(QK[r]&&!nz(x.t).includes(nz(QK[r])))bad.push(r+' lacks "'+QK[r]+'"');
   if(r!==rs[0]&&![...g3(x.t)].some(s=>g.has(s)))bad.push(r+' shares no wording with '+rs[0])}}
 ok(!bad.length,'every quotation is real, says its words, and shares wording with the Old Testament verse: '+bad.join('; '));
 ok(!errs.length,'no page errors');await ctx.close()}

// 3. the quotes in the reader: a box of their own in the Gospels, in the same box elsewhere
for(const [w,h,cs,tag] of [[390,844,'light','phone-light'],[390,844,'dark','phone-dark'],[1440,900,'light','desk-light'],[1440,900,'dark','desk-dark']]){
 const {ctx,p,errs}=await open({w,h,cs});
 await rd(p,'MAT',22);const g=await txt(p,'#gpar'),q=await txt(p,'#gpq');
 ok(/Also told in the other Gospels/i.test(g)&&/greatest commandment/.test(g)&&!/Sit at My right hand/.test(g),tag+' Matthew 22: Gospel parallels stay in their box '+g.slice(0,90));
 ok(/Quoted from the Old Testament/i.test(q)&&/Love the Lord your God.*verse 37.*Deuteronomy 6:5.*Mark 12:30.*Luke 10:27/.test(q)&&/Love your neighbour.*verse 39.*Leviticus 19:18/.test(q)&&/Sit at My right hand.*verse 44.*Psalm 110:1.*Acts 2:34–35.*Hebrews 1:13/.test(q)&&/quote these Old Testament words/.test(q),tag+' Matthew 22: three quotations in order with their sources '+q.slice(0,200));
 const pos=await p.evaluate(()=>{const a=document.querySelector('#gpar'),b=document.querySelector('#gpq');return !!(a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING)});ok(pos,tag+' the quotes come after the Gospel parallels');
 const ch=await p.evaluate(()=>[...document.querySelectorAll('#gpq .chip')].map(b=>{const r=b.getBoundingClientRect();return r.height>=44&&r.right<=innerWidth+1}));ok(ch.length>=12&&ch.every(Boolean),tag+' quote buttons 44 px and on screen '+ch.length);
 await p.evaluate(()=>document.querySelector('#gpq').scrollIntoView({block:'center'}));await p.waitForTimeout(300);
 const ax=await axe(p,'#gpq');ok(!ax.length,tag+' axe quotes box '+ax);const ax2=await axe(p,'#gpar');ok(!ax2.length,tag+' axe parallels box '+ax2);await shot(p,tag+'-1-matthew22');
 if(tag==='phone-light'){
  await p.evaluate(()=>document.querySelectorAll('#gpq [data-gps]')[2].click());await p.waitForTimeout(1600);
  const sb=await p.evaluate(()=>({tabs:[...document.querySelectorAll('#sbsT [data-sbt]')].map(b=>b.textContent),note:document.querySelector('.sbs-note')?.innerText||'',h:document.querySelector('.sbs-h')?.textContent}));
  ok(/Sit at My right hand/.test(sb.h)&&sb.tabs.length===6&&sb.tabs[0]==='Matthew 22:44'&&/later writers quote these words/.test(sb.note)&&!/Gospel writers/.test(sb.note),'side by side of a quote in Matthew says why it is quoted, not the Gospel note '+JSON.stringify(sb));
  await shot(p,tag+'-2-sbs');await p.keyboard.press('Escape');await p.waitForTimeout(500);
  await rd(p,'MAT',1);ok(!(await p.$('#gpar'))&&/virgin will be with child.*verse 23.*Isaiah 7:14/.test(await txt(p,'#gpq')),'Matthew 1: only the quotes box (Isaiah 7:14)');
  await p.evaluate(()=>document.querySelector('#gpq [data-gpo]').click());await p.waitForTimeout(1500);
  ok(await p.evaluate(()=>R?.p?.book==='ISA'&&R.p.ch===7),'its button opens Isaiah 7');
  await rd(p,'PSA',110);const t=await txt(p,'#gpar');ok(/Also in other books/i.test(t)&&/Sit at My right hand.*Matthew 22:44.*Mark 12:36.*Luke 20:42–43.*Acts 2:34–35.*Hebrews 1:13/.test(t)&&!(await p.$('#gpq')),'Psalm 110 points to all five places it is quoted');
  await rd(p,'ACT',2);const a=await txt(p,'#gpar');ok(/pour out My Spirit.*Joel 2:28–32/.test(a)&&/Sit at My right hand.*Psalm 110:1/.test(a),'Acts 2 shows Joel 2 and Psalm 110');
  await rd(p,'MRK',14);ok(!(await p.$('#gpq')),'Mark 14: no quotes box when it quotes none of these');
 }
 ok(!errs.length,tag+' no page errors '+errs.join(';'));await ctx.close()}

// 4. In order: each event's verse when done, and the hint after two slips
const startOrder=p=>p.evaluate(()=>{for(const k of Object.keys(localStorage))if(k.startsWith('lamp-d-order'))localStorage.removeItem(k);openPlay('order')});
for(const [w,h,cs,tag,rm] of [[390,844,'light','phone-light','no-preference'],[390,844,'dark','phone-dark','reduce'],[1440,900,'light','desk-light','reduce'],[1440,900,'dark','desk-dark','reduce']]){
 const {ctx,p,errs}=await open({w,h,cs,rm});await startOrder(p);await p.waitForTimeout(1000);
 const n=await p.$$eval('[data-ok]',e=>e.length);
 await p.click('[data-ok="2"]');await p.waitForTimeout(150);ok(!(await p.$('.ord-hint')),tag+' one slip: no hint yet');
 await p.waitForTimeout(500);await p.click('[data-ok="3"]');await p.waitForTimeout(150);
 const hn=await p.evaluate(()=>{const b=document.querySelector('.ord-hint');return b?{k:b.dataset.ok,anim:b.getAnimations().map(a=>a.animationName||a.id).join(','),toast:document.querySelector('.toast,#toast')?.innerText||''}:null});
 ok(hn&&hn.k==='0'&&/hint/i.test(hn.toast),tag+' two slips: the right event glows and the toast says so '+JSON.stringify(hn));
 ok(rm==='reduce'?!hn?.anim:/ordHint/.test(hn?.anim),tag+(rm==='reduce'?' reduced motion: a still glow':' the glow pulses'));
 if(tag==='phone-light')await shot(p,tag+'-3-hint');
 await p.click('[data-ok="0"]');await p.waitForTimeout(500);ok(!(await p.$('.ord-hint')),tag+' a right pick clears the hint');
 await p.click('[data-ok="2"]');await p.waitForTimeout(600);ok(!(await p.$('.ord-hint')),tag+' the slip count starts again for the next event');
 for(let k=1;k<n;k++){await p.click(`[data-ok="${k}"]`);await p.waitForTimeout(450)}
 const d=await p.evaluate(()=>[...document.querySelectorAll('.ord-vs li')].map(l=>({t:l.querySelector('span')?.textContent,v:l.querySelector('.ord-v')?.textContent,r:l.querySelector('.ord-v')?.dataset.ov,h:l.querySelector('.ord-v')?.getBoundingClientRect().height,right:l.querySelector('.ord-v')?.getBoundingClientRect().right})));
 const O=JSON.parse(fs.readFileSync(__dirname+'/../../lamp/fun/bank.json','utf8')).order;const x=O.find(o=>o.e[0]===d[0]?.t);
 ok(x&&d.length===x.e.length&&d.every((e,k)=>e.t===x.e[k]&&e.r===x.v[k]&&e.h>=44&&e.right<=w+1),tag+' done: every event shows its verse button (44 px, on screen) '+JSON.stringify(d.slice(0,2)));
 const ax=await axe(p,'#fun');ok(!ax.length,tag+' axe In order done '+ax);await shot(p,tag+'-4-order-done');
 if(tag==='phone-light'){await p.click('.ord-v >> nth=2');await p.waitForTimeout(1500);const [bk,c]=x.v[2].split('.');ok(await p.evaluate(([bk,c])=>R?.p?.book===bk&&R.p.ch===+c,[bk,c]),'a verse button opens that chapter in the reader')}
 ok(!errs.length,tag+' no page errors '+errs.join(';'));await ctx.close()}

await b.close();console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS');process.exit(fails?1:0)})();
