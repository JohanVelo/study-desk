// v91: Where is it? practice rounds; feel: points count up and a near hit sends out golden ripples; content: 7 more Old Testament quotations in the New
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s106',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s106/${n}.png`})};
const D7='2026-12-07T07:00:00+02:00';
const N24='2026-12-24T07:00:00+02:00';
const nz=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d"]/g,'').replace(/\s+/g,' ');
const rtx=r=>{const [b,c,v]=r.split('.');const [a,z]=v.split('-').map(Number);const zz=z||a;const ch=BSB(b)[c-1];return {ok:!!ch&&zz<=ch.length,t:(ch||[]).slice(a-1,zz).join(' ')}};
const g4=t=>{const w=nz(t).replace(/[^a-z' ]/g,' ').split(/\s+/).map(x=>x.replace(/^'+|'+$/g,'')).filter(Boolean),S=new Set();for(let i=0;i+3<w.length;i++)S.add(w.slice(i,i+4).join(' '));return S};
const W=p=>p.evaluate(()=>[...document.querySelectorAll('#fun .fun-hd')].map(e=>e.innerText).join(' ').replace(/\n/g,' | '));
// pin: 'true' = on the real spot, 'far' = far corner
const pinAt=async(p,mode)=>{const xy=await p.evaluate(m=>{const svg=document.querySelector('#whSvg'),h=document.querySelector('#fun h3').textContent,pl=WPL.find(x=>x[0]===h);let [x,y]=m==='true'?px(pl[1],pl[2]):[MAP.w-10,30];const pt=svg.createSVGPoint();pt.x=x;pt.y=y;const q=pt.matrixTransform(svg.getScreenCTM());return [q.x,q.y]},mode);
  await p.mouse.click(xy[0],xy[1]);await p.waitForTimeout(150);await p.click('#whGo')};
const playDaily=async p=>{for(let i=0;i<5;i++){await p.waitForSelector('#whSvg');await p.focus('#whSvg');await p.keyboard.press('Enter');await p.keyboard.press('Enter');await p.waitForSelector('#whNext');await p.click('#whNext');await p.waitForTimeout(200)}await p.waitForSelector('#whPx')};
// 1. content: 7 more quotations
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',now:N24});
 const NP=await p.evaluate(()=>NPAR),Q=NP.slice(27,34);ok(NP.length>=34&&Q.length===7&&Q.every(x=>x[2]==='q'),'7 new quotations, all marked as quotes');
 const QK={'ISA.6.9-10':'be ever hearing, but never understanding','MAT.13.14-15':'ever hearing but never understanding','MRK.4.12':'ever hearing but never understanding','JHN.12.40':'understand with their hearts, and turn','ACT.28.26-27':'ever hearing but never understanding',
  'ISA.56.7':'My house will be called a house of prayer for all the nations','MAT.21.13':'My house will be called a house of prayer','MRK.11.17':'My house will be called a house of prayer for all the nations','LUK.19.46':'My house will be a house of prayer',
  'HOS.6.6':'I desire mercy, not sacrifice','MAT.9.13':'I desire mercy, not sacrifice','MAT.12.7':'I desire mercy, not sacrifice','EXO.20.12':'Honor your father and mother','MAT.15.4':'Honor your father and mother','EPH.6.2-3':'Honor your father and mother',
  'LEV.11.44':'be holy, because I am holy','1PE.1.16':'Be holy, because I am holy','PSA.95.7-11':'Today, if you hear His voice','HEB.3.7-11':'Today, if you hear His voice','JER.31.31-34':'I will make a new covenant','HEB.8.8-12':'I will make a new covenant'};
 const bad=[];for(const [t,rs] of Q){if(new Set(rs).size!==rs.length)bad.push(t+' repeats');const g=g4(rtx(rs[0]).t);
  for(const r of rs){const x=rtx(r);if(!x.ok){bad.push(r+' out of range');continue}if(!QK[r])bad.push(r+' unchecked');else if(!nz(x.t).includes(nz(QK[r])))bad.push(r+' lacks '+QK[r]);if(r!==rs[0]&&![...g4(x.t)].some(s=>g.has(s)))bad.push(r+' shares no 4 words with '+rs[0])}}
 ok(!bad.length,'every new quotation is in range, says its words in the BSB and shares wording with the Old Testament verse: '+bad.join('; '));
 ok(Q.every(([t])=>{const m=t.match(/\u201c(.+)\u201d/);return !m||Object.values(QK).some(v=>nz(v).includes(nz(m[1])))||/new covenant|hear His voice/.test(t)}),'each quoted title is BSB wording');
 await p.evaluate(()=>openPassage(passFor('MAT',13)));await p.waitForTimeout(2000);let t=await txt(p,'#gpq');ok(/Ever hearing but never understanding/.test(t)&&/Isaiah 6:9\u201310/.test(t)&&/Mark 4:12/.test(t)&&/Acts 28:26\u201327/.test(t),'Matthew 13: the Isaiah 6 quote with its other places '+t.slice(0,200));
 await p.evaluate(()=>document.querySelector('#gpq').scrollIntoView({block:'center'}));await shot(p,'phone-light-4-matthew13');
 await p.evaluate(()=>{$("#scrim")?.remove();openPassage(passFor('HEB',3))});await p.waitForTimeout(2000);t=await txt(p,'#gpar');ok(/Today, if you hear His voice/.test(t)&&/Psalm 95:7\u201311/.test(t),'Hebrews 3: Psalm 95 '+t.slice(0,120));
 await p.evaluate(()=>{$("#scrim")?.remove();openPassage(passFor('HOS',6))});await p.waitForTimeout(2000);t=await txt(p,'#gpar');ok(/I desire mercy, not sacrifice/.test(t)&&/Matthew 9:13/.test(t)&&/Matthew 12:7/.test(t),'Hosea 6: both Matthew places '+t.slice(0,120));
 let ax=await axe(p,'#gpar');ok(!ax.length,'axe Hosea box '+ax);ok(!errs.length,'no page errors '+errs);await ctx.close()}
// 2. practice rounds on 4 sizes
for(const [w,h,cs] of [[390,844,'light'],[390,844,'dark'],[1440,900,'light'],[1440,900,'dark']]){const tag=`${w}-${cs}`,dev=w<800?'phone':'desk';
 const {ctx,p,errs}=await open({w,h,cs,now:N24});await p.evaluate(()=>openPlay('where'));await p.waitForTimeout(800);
 ok(!(await p.$('#whPx')),tag+' no practice button before the daily five are done');
 await playDaily(p);const day=await p.evaluate(()=>JSON.stringify(dGet('where')));
 let t=await txt(p,'.whp-go');ok(/Practise more places/.test(t)&&/Your daily score stays as it is/.test(t),tag+' daily end offers practice '+t);
 ok(await p.evaluate(()=>[...document.querySelectorAll('.whp-go .btn,.fun-end .btn')].every(b=>b.getBoundingClientRect().height>=44)),tag+' buttons 44 px');
 await p.evaluate(()=>document.querySelector('.whp-go').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-1-daily-end`);
 ax=await axe(p,'#fun');ok(!ax.length,tag+' axe daily end '+ax);
 await p.click('#whPx');await p.waitForSelector('#whSvg');t=await W(p);ok(/Practice · place 1 of 5/i.test(t),tag+' practice starts '+t);
 const names=[];const today=await p.evaluate(()=>whToday().map(x=>x[0]));
 for(let i=0;i<5;i++){await p.waitForSelector('#whGo');names.push(await p.evaluate(()=>document.querySelector('#fun h3').textContent));await pinAt(p,i%2?'far':'true');await p.waitForSelector('#whNext');
  if(i===0){t=await txt(p,'.wh-res');ok(/spot on/.test(t)&&/100/.test(t),tag+' a pin on the spot scores 100 '+t);ok(!(await p.$('.wrip')),tag+' no ripples with reduced motion');
   await p.evaluate(()=>document.querySelector('.wh-map').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-2-practice-hit`);ax=await axe(p,'#fun');ok(!ax.length,tag+' axe practice result '+ax)}
  if(i===1){t=await txt(p,'.wh-res');ok(!/spot on/.test(t),tag+' a far pin is not spot on '+t)}
  await p.click('#whNext');await p.waitForTimeout(200)}
 ok(new Set(names).size===5&&names.every(x=>!today.includes(x)),tag+' five different places, none of today\'s '+names);
 await p.waitForSelector('#whpAgain');t=await txt(p,'#fun');ok(/Practice round/.test(t)&&/of 500/.test(t)&&/don't change your daily score/.test(t),tag+' practice end '+t.slice(0,120));
 const wp=await p.evaluate(()=>JSON.parse(localStorage.getItem('lamp-whp')));ok(wp&&wp.n===1&&wp.b>=300,tag+' best practice saved '+JSON.stringify(wp));
 ok(await p.evaluate(()=>JSON.stringify(dGet('where')))===day,tag+' daily result untouched');
 ok(await p.evaluate(()=>document.activeElement?.id==='whpAgain'),tag+' focus on Play another five');
 await p.evaluate(()=>document.querySelector('.whp-score').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-3-practice-end`);ax=await axe(p,'#fun');ok(!ax.length,tag+' axe practice end '+ax);
 if(w===390&&cs==='light'){
  await p.click('#whpAgain');await p.waitForSelector('#whGo');for(let i=0;i<5;i++){await p.waitForSelector('#whGo');await pinAt(p,'far');await p.waitForSelector('#whNext');await p.click('#whNext');await p.waitForTimeout(150)}
  await p.waitForSelector('#whpAgain');t=await txt(p,'.whp-score');const wp2=await p.evaluate(()=>JSON.parse(localStorage.getItem('lamp-whp')));ok(wp2.n===2&&wp2.b===wp.b&&new RegExp('best '+wp.b).test(t),tag+' a worse round keeps the best '+t+JSON.stringify(wp2));
  await p.click('#whpBack');await p.waitForSelector('#whPx');ok(new RegExp('Best practice round: '+wp.b).test(await txt(p,'.whp-go')),'back to today\'s five, which shows the best practice round');
  const ps=await p.evaluate(()=>Object.keys(psAll().where||{}).length);ok(ps===1,'puzzle stats see only the daily round ('+ps+')')}
 ok(!errs.length,tag+' no page errors '+errs.join(' | '));await ctx.close()}
// 3. feel: motion on, a near hit ripples and the points count up
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',rm:'no-preference',now:N24});await p.evaluate(()=>openPlay('where'));await p.waitForTimeout(800);
 await pinAt(p,'true');await p.waitForSelector('#whNext');await p.waitForTimeout(60);const early=+(await p.evaluate(()=>document.querySelector('.wh-pts').textContent));
 ok(await p.$$eval('.wrip circle',e=>e.length)===3,'a near hit sends out three golden ripples');ok(early<100,'points start counting up ('+early+')');
 await p.waitForTimeout(1300);ok((await p.evaluate(()=>document.querySelector('.wh-pts').textContent))==='100','and land on 100');
 await shot(p,'phone-light-5-ripple');
 await p.click('#whNext');await p.waitForTimeout(400);await pinAt(p,'far');await p.waitForSelector('#whNext');ok(!(await p.$('.wrip')),'a far miss has no ripples');
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
await b.close();console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS')})();
