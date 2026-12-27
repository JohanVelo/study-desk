// v94: Pray a psalm (guided prayer through 12 psalms); feel: chapter turns slide from the side with a soft paper sound; content: quiz explanations 1-80 checked
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s109',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s109/${n}.png`})};
const D7='2026-12-07T07:00:00+02:00';
const nz=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d"]/g,'').replace(/\s+/g,' ');
const BANK=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8'));
const PSA=BSB('PSA');
const toPl=async p=>{await p.evaluate(()=>{jTab='pray';setView('journal')});await p.waitForTimeout(700)};
// content
{const q=BANK.q;ok(q[37].f.includes('Isaiah 45:1')&&!/long before/.test(q[37].f),'content: Cyrus explanation no longer dates Isaiah');
 ok(/Hosea 3:1/.test(q[35].f),'content: Hosea explanation cites Hosea 3:1');
 ok(q.slice(0,80).every(x=>typeof x.f==='string'&&x.f.length>10),'content: explanations 1-80 all present');}
// 1. phone, light: open from the prayer list with the keyboard
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',rm:'no-preference'});await toPl(p);
 const g=await p.evaluate(()=>{const b=document.querySelector('.plnew [data-psy]');const r=b&&b.getBoundingClientRect();return b&&{t:b.textContent,h:r.height}});
 ok(g&&/Pray a psalm/.test(g.t)&&g.h>=44,'entry button on the prayer list, 44px+ '+JSON.stringify(g));
 await p.focus('.plnew [data-psy]');await p.keyboard.press('Enter');await p.waitForSelector('#psy #psyStage .psy-list');await p.waitForTimeout(900);
 const i=await p.evaluate(()=>({n:document.querySelectorAll('[data-psyp]').length,today:document.querySelector('[data-psyp] em')?.closest('button').dataset.psyp,pressed:document.querySelector('[data-psyp][aria-pressed=true]')?.dataset.psyp,want:String(psyToday()),busy:LAMP_BUSY(),next:document.querySelector('#psyNext').textContent,back:document.querySelector('#psyBack').hidden}));
 ok(i.n===12&&i.today===i.want&&i.pressed===i.want,'intro lists 12 psalms, today marked and chosen '+JSON.stringify(i));
 ok(i.busy&&/^Pray Psalm \d+$/.test(i.next)&&i.back,'busy while open, Next names the psalm, no Back on intro');
 const small=await p.evaluate(()=>[...document.querySelectorAll('#psy button')].filter(b=>b.offsetParent&&b.getBoundingClientRect().height<44).map(b=>b.id||b.textContent.slice(0,20)));ok(!small.length,'all buttons 44px+ '+small);
 await shot(p,'phone-light-1-intro');let ax=await axe(p,'#psy');ok(!ax.length,'axe intro '+ax);
 // choose 23
 const j23=await p.evaluate(()=>PSY.findIndex(x=>x[0]===23));await p.click(`[data-psyp="${j23}"]`);
 ok(/Psalm 23/.test(await txt(p,'#psyNext'))&&await p.evaluate(j=>document.querySelector(`[data-psyp="${j}"]`).getAttribute('aria-pressed')==='true',j23),'picking Psalm 23 presses it and renames Next');
 await p.click('#psyNext');await p.waitForTimeout(800);
 let t=await txt(p,'#psyStage');const v=nz(t);
 ok(v.includes(nz(PSA[22][1]))&&v.includes(nz(PSA[22][2]))&&v.includes('the lord is my shepherd; i shall not want'),'step 1 shows Psalm 23:1-3 (BSB)');
 ok(!/a psalm of david/i.test(t),'superscription is left out');ok(/23:1.3/.test(t)&&/Berean Standard Bible/.test(t),'cites verses and translation');
 await shot(p,'phone-light-2-verses');ax=await axe(p,'#psy');ok(!ax.length,'axe verses '+ax);
 await p.click('#psyNext');await p.waitForTimeout(700);t=nz(await txt(p,'#psyStage'));ok(t.includes(nz(PSA[22][5]))&&t.includes(nz(PSA[22][3])),'step 2 shows 23:4-6');
 await p.click('#psyNext');await p.waitForTimeout(700);t=await txt(p,'#psyStage');ok(/your own words/i.test(t)&&/lead you/.test(t)&&await txt(p,'#psyNext')==='Amen','own words step with the psalm prompt; button says Amen');
 await shot(p,'phone-light-3-words');
 await p.click('#psyBack');await p.waitForTimeout(500);ok(nz(await txt(p,'#psyStage')).includes(nz(PSA[22][5])),'Back goes to the previous verses');
 await p.click('#psyNext');await p.waitForTimeout(400);await p.click('#psyNext');await p.waitForTimeout(700);
 t=await txt(p,'#psyStage');const S=await p.evaluate(()=>JSON.parse(localStorage.getItem('lamp-psy')));
 ok(/You prayed Psalm 23/.test(t)&&S.n===1&&S.ps[23]===1&&S.last,'Amen screen and device-only count '+JSON.stringify(S));
 ok(await p.evaluate(()=>document.querySelector('#psyBack').hidden&&document.querySelector('#psyNext').textContent==='Done'),'Amen: Done, no Back');
 await shot(p,'phone-light-4-amen');ax=await axe(p,'#psy');ok(!ax.length,'axe amen '+ax);
 await p.click('#psyNext');await p.waitForTimeout(400);
 const f=await p.evaluate(()=>({gone:!document.querySelector('#psy'),busy:LAMP_BUSY(),meet:document.documentElement.classList.contains('meeting'),focus:document.activeElement?.matches?.('[data-psy]')}));
 ok(f.gone&&!f.busy&&!f.meet&&f.focus,'Done closes and focus returns '+JSON.stringify(f));
 // same day again: count stays 1, psalm tally 2
 await p.click('.plnew [data-psy]');await p.waitForSelector('#psy');await p.waitForTimeout(500);{const L=await p.evaluate(()=>psyLast());for(let k=0;k<L;k++){await p.click('#psyNext');await p.waitForTimeout(250)}}
 const S2=await p.evaluate(()=>JSON.parse(localStorage.getItem('lamp-psy')));ok(S2.n===1&&Object.values(S2.ps).reduce((a,b)=>a+b,0)===2,'same day counts once '+JSON.stringify(S2));
 // read in the bible
 await p.click('#psyNext');await p.waitForTimeout(300);await p.click('.plnew [data-psy]');await p.waitForSelector('#psy');await p.waitForTimeout(500);await p.click(`[data-psyp="${j23}"]`);await p.waitForTimeout(300);const L=await p.evaluate(()=>psyLast());while(await p.evaluate(()=>PS.i)<L){await p.click('#psyNext');await p.waitForTimeout(200)}
 if(await p.$('#psyRead')){await p.click('#psyRead');await p.waitForTimeout(900);ok(!(await p.$('#psy'))&&await p.evaluate(()=>R&&R.p.book==='PSA'&&R.p.ch===23&&!!document.querySelector('.reader')),'Read Psalm 23 in the Bible opens the reader')}else ok(0,'read button');
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
// 2. every psalm: clean first verse, no Selah, chunks cover the range
{const {ctx,p,errs}=await open({w:1440,h:900,cs:'light'});await toPl(p);await p.click('.plnew [data-psy]');await p.waitForSelector('#psy');await p.waitForTimeout(800);
 const r=await p.evaluate(async()=>{const out=[];const bk=await loadBook('BSB','PSA');for(let j=0;j<PSY.length;j++){PS.p=j;const a=PSY[j],ch=psyChunks(),c=bk[a[0]-1];const v1=psyClean(c[0],1);
   const all=ch.flatMap(([f,t])=>Array.from({length:t-f+1},(_,k)=>f+k));out.push({n:a[0],v1:v1.slice(0,40),start:v1.startsWith(a[4]),cover:all[0]===1&&all[all.length-1]===a[1]&&all.length===a[1]&&new Set(all).size===all.length,
   sup:/choirmaster|psalm of|song of|^of david|miktam|^according to/i.test(v1),selah:ch.some(([f,t])=>{for(let k=f;k<=t;k++)if(/selah\s*$/i.test(psyClean(c[k-1],k)))return true;return false}),inBook:a[1]<=c.length,steps:ch.length})}PS.p=0;return out});
 const bad=r.filter(x=>!x.start||!x.cover||x.sup||x.selah||!x.inBook);ok(!bad.length,'all 12 psalms: verse 1 starts clean, no Selah, chunks cover 1..end '+JSON.stringify(bad));
 // titles are words from the psalm (except 'Under His wings' = 91:4)
 const tt=await p.evaluate(()=>PSY.map(a=>[a[0],a[2]]));const miss=tt.filter(([n,ti])=>!nz(PSA[n-1].slice(0,18).join(' ')).includes(nz(ti)));ok(!miss.length,'every title is the psalm\'s own words '+JSON.stringify(miss));
 // keyboard: arrows, Escape
 await p.focus('#psy');await p.keyboard.press('ArrowRight');await p.waitForTimeout(300);ok(await p.evaluate(()=>PS.i===1),'ArrowRight goes on');
 await p.keyboard.press('ArrowLeft');await p.waitForTimeout(300);ok(await p.evaluate(()=>PS.i===0),'ArrowLeft goes back');
 for(const cs of ['light','dark']){await p.emulateMedia({colorScheme:cs});await p.waitForTimeout(300);await p.evaluate(()=>{PS.i=0;psyPaint()});await shot(p,`desk-${cs}-1-intro`);
   await p.evaluate(()=>{PS.p=PSY.findIndex(x=>x[0]===139);PS.i=0;psyLoad()});await p.waitForTimeout(500);await p.click('#psyNext');await p.waitForTimeout(700);await shot(p,`desk-${cs}-2-verses`);const ax=await axe(p,'#psy');ok(!ax.length,'desk '+cs+' axe '+ax)}
 await p.keyboard.press('Escape');await p.waitForTimeout(300);ok(!(await p.$('#psy')),'Escape closes it');
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
// 3. phone dark + offline message
{const {ctx,p,errs}=await open({w:390,h:844,cs:'dark'});await toPl(p);await shot(p,'phone-dark-0-list');await p.click('.plnew [data-psy]');await p.waitForSelector('#psy');await p.waitForTimeout(700);await shot(p,'phone-dark-1-intro');
 await p.evaluate(()=>{PS.p=PSY.findIndex(x=>x[0]===51);psyLoad()});await p.waitForTimeout(500);await p.click('#psyNext');await p.waitForTimeout(700);await shot(p,'phone-dark-2-verses');
 const t=await txt(p,'#psyStage');ok(/Have mercy on me/.test(t)&&!/Nathan|Bathsheba/.test(t),'Psalm 51 starts at the prayer, not the heading');
 const ax=await axe(p,'#psy');ok(!ax.length,'phone dark axe '+ax);await ctx.close()}
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',block:true});await toPl(p);await p.click('.plnew [data-psy]');await p.waitForSelector('#psy');await p.waitForTimeout(800);await p.click('#psyNext');await p.waitForTimeout(800);
 ok(/needs the internet/.test(await txt(p,'#psyStage')),'offline: explains it needs the internet the first time');await ctx.close()}
// 4. feel: chapter turns
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',rm:'no-preference'});
 await p.evaluate(()=>openPassage(passFor('JHN',3),false,0));await p.waitForTimeout(1500);
 const before=await p.evaluate(()=>window.LAMP_PT||0);
 await p.evaluate(()=>{window.__an=[];const o=Element.prototype.animate;Element.prototype.animate=function(k,op){if(this.classList?.contains('rinner'))window.__an.push(JSON.stringify(k));return o.call(this,k,op)}});
 await p.click('#dNext');await p.waitForTimeout(900);
 let r=await p.evaluate(()=>({ch:R.p.ch,pt:window.LAMP_PT||0,an:window.__an.slice(-1)[0]||''}));
 ok(r.ch===4&&r.pt===before+1&&/translateX\(44px\)/.test(r.an),'Next chapter: slides in from the right with the page sound '+JSON.stringify(r));
 await p.click('#dPrev');await p.waitForTimeout(900);r=await p.evaluate(()=>({ch:R.p.ch,pt:window.LAMP_PT||0,an:window.__an.slice(-1)[0]||''}));
 ok(r.ch===3&&r.pt===before+2&&/translateX\(-44px\)/.test(r.an),'Previous chapter: slides in from the left '+JSON.stringify(r));
 await p.evaluate(()=>{$("#rScroll").scrollTop=1e6});await p.waitForTimeout(400);await p.evaluate(()=>document.querySelector('#rNext').click());await p.waitForTimeout(900);
 r=await p.evaluate(()=>({ch:R.p.ch,pt:window.LAMP_PT||0,top:$("#rScroll").scrollTop}));ok(r.ch===4&&r.pt===before+3&&r.top<5,'end-of-chapter Next also turns, back at the top '+JSON.stringify(r));
 // a verse link (not a turn) keeps the old rise
 await p.evaluate(()=>openPassage(passFor('ROM',8),false,0,{push:true}));await p.waitForTimeout(900);r=await p.evaluate(()=>({pt:window.LAMP_PT||0,an:window.__an.slice(-1)[0]||''}));
 ok(r.pt===before+3&&/translateY/.test(r.an),'other jumps keep the gentle rise and no sound');
 // sound off
 await p.evaluate(()=>{state.settings.sound=false});await p.click('#dNext');await p.waitForTimeout(700);r=await p.evaluate(()=>window.LAMP_PT||0);ok(r===before+3,'no page sound when sounds are off');
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',rm:'reduce'});await p.evaluate(()=>openPassage(passFor('JHN',3),false,0));await p.waitForTimeout(1200);
 await p.evaluate(()=>{window.__an=0;const o=Element.prototype.animate;Element.prototype.animate=function(k,op){if(this.classList?.contains('rinner'))window.__an++;return o.call(this,k,op)}});
 await p.click('#dNext');await p.waitForTimeout(700);const r=await p.evaluate(()=>({ch:R.p.ch,an:window.__an}));ok(r.ch===4&&r.an===0,'reduced motion: chapter changes with no slide '+JSON.stringify(r));
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
await b.close();console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASS');process.exit(fails?1:0)})();
