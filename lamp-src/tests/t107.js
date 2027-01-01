// v92: Map challenge group game; feel: leaderboard total counts up and your row glows; content: 6 more Old Testament quotations in the New
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s107',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s107/${n}.png`})};
const D7='2026-12-07T07:00:00+02:00';
const N24='2026-12-24T07:00:00+02:00';
const nz=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d"]/g,'').replace(/\s+/g,' ');
const rtx=r=>{const [b,c,v]=r.split('.');const [a,z]=v.split('-').map(Number);const zz=z||a;const ch=BSB(b)[c-1];return {ok:!!ch&&zz<=ch.length,t:(ch||[]).slice(a-1,zz).join(' ')}};
const g4=t=>{const w=nz(t).replace(/[^a-z' ]/g,' ').split(/\s+/).map(x=>x.replace(/^'+|'+$/g,'')).filter(Boolean),S=new Set();for(let i=0;i+3<w.length;i++)S.add(w.slice(i,i+4).join(' '));return S};
const W=p=>p.evaluate(()=>[...document.querySelectorAll('#fun .fun-hd')].map(e=>e.innerText).join(' ').replace(/\n/g,' | '));
// pin: 'true' = on the real spot, 'far' = far corner
const pinAt=async(p,mode)=>{const xy=await p.evaluate(m=>{const svg=document.querySelector('#whSvg'),h=document.querySelector('#fun h3').textContent,pl=WPL.find(x=>x[0]===h);let [x,y]=m==='true'?px(pl[1],pl[2]):[MAP.w-10,30];const pt=svg.createSVGPoint();pt.x=x;pt.y=y;const q=pt.matrixTransform(svg.getScreenCTM());return [q.x,q.y]},mode);
  await p.mouse.click(xy[0],xy[1]);await p.waitForTimeout(150);await p.click('#whGo')};
const SEEDG=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now});S.set('gm/u_a',{joined:'2026-01-02',seen:now,sc:{w7:{map:320,quiz:400}}});S.set('gm/u_b',{joined:'2026-01-03',seen:now});S.set('gm/u_c',{joined:'2026-01-04',seen:now})};
const toGames=async p=>{await p.evaluate(()=>{setView('group');gGo('games')});await p.waitForTimeout(1200)};
const playMap=async(p,mode)=>{for(let i=0;i<5;i++){await p.waitForSelector('#whGo');await pinAt(p,mode);await p.waitForSelector('#whNext');await p.click('#whNext');await p.waitForTimeout(150)}};
// 1. content: 6 more quotations
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',now:N24});
 const NP=await p.evaluate(()=>NPAR),Q=NP.slice(34);ok(NP.length===40&&Q.length===6&&Q.every(x=>x[2]==='q'),'6 new quotations, all marked as quotes');
 const QK={'PSA.40.6-8':'Sacrifice and offering You did not desire','HEB.10.5-7':'Sacrifice and offering You did not desire','GEN.12.3':'all the families of the earth will be blessed through you','GAL.3.8':'All nations will be blessed through you',
  'ISA.28.16':'See, I lay a stone in Zion','ROM.9.33':'See, I lay in Zion a stone','1PE.2.6':'See, I lay in Zion a stone','PSA.118.6':'I will not be afraid. What can man do to me?','HEB.13.6':'I will not be afraid. What can man do to me?',
  'PRO.3.11-12':'the LORD disciplines the one He loves','HEB.12.5-6':'the Lord disciplines the one He loves','ISA.52.7':'the feet of those who bring good news','ROM.10.15':'How beautiful are the feet of those who bring good news'};
 const bad=[];for(const [t,rs] of Q){const g=g4(rtx(rs[0]).t);if(new Set(rs).size!==rs.length)bad.push(t+' repeats');
  for(const r of rs){const x=rtx(r);if(!x.ok){bad.push(r+' out of range');continue}if(!QK[r])bad.push(r+' unchecked');else if(!nz(x.t).includes(nz(QK[r])))bad.push(r+' lacks '+QK[r]);if(r!==rs[0]&&![...g4(x.t)].some(s=>g.has(s)))bad.push(r+' shares no 4 words with '+rs[0])}
  const m=t.match(/\u201c(.+)\u201d/);if(m&&!rs.some(r=>nz(rtx(r).t).includes(nz(m[1]))))bad.push(t+' title is not BSB wording')}
 ok(!bad.length,'every new quotation is in range, says its words in the BSB, shares wording with the Old Testament verse, and its title is BSB wording: '+bad.join('; '));
 await p.evaluate(()=>openPassage(passFor('HEB',10)));await p.waitForTimeout(2000);let t=await txt(p,'#gpar');ok(/Sacrifice and offering You did not desire/.test(t)&&/Psalm 40:6\u20138/.test(t),'Hebrews 10: Psalm 40 '+t.slice(0,120));
 await p.evaluate(()=>{$("#scrim")?.remove();openPassage(passFor('ROM',9))});await p.waitForTimeout(2000);t=await txt(p,'#gpar');ok(/See, I lay in Zion a stone/.test(t)&&/Isaiah 28:16/.test(t)&&/1 Peter 2:6/.test(t),'Romans 9: Isaiah 28:16 '+t.slice(0,160));
 await p.evaluate(()=>document.querySelector('#gpar').scrollIntoView({block:'center'}));await shot(p,'phone-light-4-romans9');const ax=await axe(p,'#gpar');ok(!ax.length,'axe Romans box '+ax);
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
// 2. Map challenge on 4 sizes
let five0=null;
for(const [w,h,cs] of [[390,844,'light'],[390,844,'dark'],[1440,900,'light'],[1440,900,'dark']]){const tag=`${w}-${cs}`,dev=w<800?'phone':'desk';
 const {ctx,p,errs}=await open({w,h,cs,now:N24,seed:SEEDG});await toGames(p);
 let t=await txt(p,'.g-map');ok(/Map challenge/.test(t)&&/same for everyone/.test(t),tag+' Map challenge card '+t);
 ok(await p.evaluate(()=>{const r=document.querySelector('.g-map').getBoundingClientRect(),g=document.querySelector('.gamegrid').getBoundingClientRect();return r.height>=44&&r.width>=g.width/2-8&&r.width<=g.width+1}),tag+' the card fits the grid (v99: it now shares its row with Books race)');
 t=await p.evaluate(()=>document.querySelector('#gBoard').textContent);ok(/Lerato|Sarah|Pieter/.test(t)&&/720/.test(t)&&/\ud83d\udccd 320/.test(t),tag+' leaderboard adds map scores '+t);
 await p.evaluate(()=>document.querySelector('.g-map').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-1-games`);let ax=await axe(p,'.gamegrid');ok(!ax.length,tag+' axe games '+ax);
 await p.click('.g-map');await p.waitForSelector('#whSvg');t=await W(p);ok(/This week · place 1 of 5/i.test(t),tag+' starts '+t);
 const five=await p.evaluate(()=>gmapFive().map(x=>x[0]));if(!five0)five0=five;ok(JSON.stringify(five)===JSON.stringify(five0),tag+' the same five places on every phone '+five);
 ok(await p.evaluate(()=>document.querySelector('#fun h3').textContent)===five[0],tag+' first place is this week\'s first');
 await pinAt(p,'true');await p.waitForSelector('#whNext');await p.evaluate(()=>document.querySelector('.wh-map').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-2-map`);ax=await axe(p,'#gGame');ok(!ax.length,tag+' axe map round '+ax);
 await p.click('#whNext');for(let i=1;i<5;i++){await p.waitForSelector('#whGo');await pinAt(p,'true');await p.waitForSelector('#whNext');await p.click('#whNext');await p.waitForTimeout(150)}
 await p.waitForSelector('.gscore');t=await txt(p,'#gGame');ok(/500/.test(t)&&/New personal best/.test(t)&&five.every(x=>t.includes(x))&&/until Monday/.test(t),tag+' finish card: 500, best, the five places '+t.slice(0,200));
 const me=await store(p,'gm/u_me');ok(me&&me.sc&&me.sc.w7&&me.sc.w7.map===500,tag+' score saved for the week '+JSON.stringify(me&&me.sc));
 ok(await p.evaluate(()=>dGet('where')==null||!(dGet('where').g||[]).length),tag+' the daily Where is it? is untouched');
 ok(await p.evaluate(()=>document.activeElement?.id==='gAgain'),tag+' focus on Play again');
 await shot(p,`${dev}-${cs}-3-done`);ax=await axe(p,'#gGame');ok(!ax.length,tag+' axe finish '+ax);
 await p.click('#gHome');await p.waitForTimeout(800);t=await p.evaluate(()=>document.querySelector('#gBoard').textContent);ok(/500/.test(t)&&/\ud83d\udccd 500/.test(t),tag+' leaderboard shows your map score '+t);
 if(w===390&&cs==='light'){
  ok(/Your best: 500/.test(await txt(p,'.g-map')),'card shows your best');
  await p.click('.g-map');await playMap(p,'far');await p.waitForSelector('.gscore');t=await txt(p,'#gGame');ok(/points/.test(t)&&!/New personal best/.test(t),'a worse round is not a new best');
  ok((await store(p,'gm/u_me')).sc.w7.map===500,'and the best stays 500');
  await p.click('#gAgain');await p.waitForSelector('#whSvg');ok(/place 1 of 5/i.test(await W(p)),'Play again starts a new round');
  await p.click('#gBack');await p.waitForTimeout(600);ok(!!(await p.$('.g-map')),'Games goes back to the list')}
 ok(!errs.length,tag+' no page errors '+errs.join(' | '));await ctx.close()}
// 3. feel: your total counts up and your row glows when it goes up (motion on), never with reduced motion
for(const rm of ['no-preference','reduce']){const {ctx,p,errs}=await open({w:390,h:844,cs:'light',rm,now:N24,seed:SEEDG});await toGames(p);
 ok(await p.evaluate(()=>document.querySelectorAll('.brow.b-up').length)===0,rm+': no glow on first paint');
 await p.click('.g-map');await playMap(p,'true');await p.waitForSelector('#gHome');await p.click('#gHome');await p.waitForTimeout(120);
 const r=await p.evaluate(()=>[!!document.querySelector('.brow.me.b-up'),document.getAnimations().filter(a=>a.id==='bup').length,+document.querySelector('.brow.me strong').textContent]);
 if(rm==='reduce')ok(r[1]===0&&r[2]===500,'reduced motion: no glow, the number is just there '+r);else ok(r[0]&&r[1]===1&&r[2]<500,'your row glows and the total counts up '+r);
 if(rm!=='reduce'){await shot(p,'phone-light-5-board-glow');await p.waitForTimeout(1200);ok(+(await p.evaluate(()=>document.querySelector('.brow.me strong').textContent))===500,'and lands on 500')}
 await p.evaluate(()=>paintBoard());ok(await p.evaluate(()=>document.getAnimations().filter(a=>a.id==='bup'&&a.playState==='running').length)<=1&&!(await p.evaluate(()=>document.querySelector('.brow.me').classList.contains('b-up'))),rm+': a repaint with no change does not glow again');
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
await b.close();console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS')})();
