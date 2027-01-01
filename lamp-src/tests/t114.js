// v99: Books race group game (ten books a week, same for everyone, scores to the leaderboard); feel: game cards rise in one after another; content: explanation 279 reworded; sync: first save sends verse notes and thank-you items
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s114',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s114/${n}.png`})};
const nz=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d"]/g,'').replace(/[\u2014\u2013]/g,' ').replace(/\u2026/g,'').replace(/[.,;:!?]/g,'').replace(/\s+/g,' ').trim();
const SEEDG=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now});S.set('gm/u_a',{joined:'2026-01-02',seen:now,sc:{w7:{books:410,quiz:400}}});S.set('gm/u_b',{joined:'2026-01-03',seen:now});S.set('gm/u_c',{joined:'2026-01-04',seen:now})};
const toGames=async p=>{await p.evaluate(()=>{setView('group');gGo('games')});await p.waitForTimeout(1200)};
const target=p=>p.evaluate(()=>{const n=document.querySelector('#gbk .fbk-q b')?.textContent;return LIB.findIndex(x=>x[0]===n)});
// 1. the game on 4 sizes
let ten0=null;
for(const [w,h,cs] of [[390,844,'light'],[390,844,'dark'],[1440,900,'light'],[1440,900,'dark']]){const tag=`${w}-${cs}`,dev=w<800?'phone':'desk';
 const {ctx,p,errs}=await open({w,h,cs,seed:SEEDG});await toGames(p);
 ok(await p.evaluate(()=>document.querySelectorAll('.gamegrid .gamecard').length)===6,tag+' six game cards');
 let t=await txt(p,'.g-books');ok(/Books race/.test(t)&&/same for everyone/.test(t),tag+' Books race card '+t);
 ok(await p.evaluate(()=>[...document.querySelectorAll('.gamegrid .gamecard')].every(c=>{const r=c.getBoundingClientRect();return r.height>=44&&r.width>=44})),tag+' every card is a big tap target');
 if(w>800)ok(await p.evaluate(()=>{const a=document.querySelector('.g-map').getBoundingClientRect(),b=document.querySelector('.g-books').getBoundingClientRect();return Math.abs(a.top-b.top)<2&&Math.abs(a.width-b.width)<2}),tag+' Map challenge and Books race share a row');
 await p.evaluate(()=>document.querySelector('.g-books').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-1-games`);let ax=await axe(p,'.gamegrid');ok(!ax.length,tag+' axe games '+ax);
 await p.click('.g-books');await p.waitForSelector('#gbkGo');t=await txt(p,'#gGame');ok(/Ten books, the same for everyone/.test(t)&&/until Monday/.test(t),tag+' intro '+t.slice(0,120));
 await shot(p,`${dev}-${cs}-2-intro`);ax=await axe(p,'#gGame');ok(!ax.length,tag+' axe intro '+ax);
 const ten=await p.evaluate(()=>gbkTen());if(!ten0)ten0=ten;ok(JSON.stringify(ten)===JSON.stringify(ten0)&&new Set(ten).size===10&&ten.every(x=>x>=0&&x<66),tag+' the same ten different books on every phone '+ten);
 await p.click('#gbkGo');await p.waitForSelector('[data-gbb]');
 ok(await p.evaluate(()=>document.querySelectorAll('#gbk [data-gbb]').length)===66,tag+' a shelf of 66');
 ok(await target(p)===ten[0],tag+' first book is this week\'s first');
 ok(/Book 1 of 10/i.test(await txt(p,'#gbk')),tag+' says Book 1 of 10');
 ok(await p.evaluate(()=>[...document.querySelectorAll('#gbk [data-gbb]')].every(b=>{const r=b.getBoundingClientRect();return r.height>=30&&r.width>=24})),tag+' shelf tiles are tappable');
 await shot(p,`${dev}-${cs}-3-round`);ax=await axe(p,'#gGame');ok(!ax.length,tag+' axe round '+ax);
 for(let i=0;i<10;i++){const g=await target(p);ok(g===ten[i],tag+' book '+(i+1)+' in order');await p.click(`#gbk [data-gbb="${g}"]`);if(i<9)await p.waitForFunction(n=>(document.querySelector('.gbk-k')?.textContent||'').includes('Book '+n+' '),i+2)}
 await p.waitForSelector('.gscore');t=await txt(p,'#gGame');ok(/500/.test(t)&&/New personal best/.test(t)&&/until Monday/.test(t),tag+' finish: 500, best '+t.slice(0,160));
 const names=await p.evaluate(t=>t.map(i=>LIB[i][0]),ten);ok(names.every(n=>t.includes(n)),tag+' finish lists the ten books');
 const me=await store(p,'gm/u_me');ok(me&&me.sc&&me.sc.w7&&me.sc.w7.books===500,tag+' score saved for the week '+JSON.stringify(me&&me.sc));
 ok(await p.evaluate(()=>document.activeElement?.id==='gAgain'),tag+' focus on Play again');
 await p.evaluate(()=>document.querySelector('.gscore').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-4-done`);ax=await axe(p,'#gGame');ok(!ax.length,tag+' axe finish '+ax);
 await p.click('#gHome');await p.waitForTimeout(800);t=await p.evaluate(()=>document.querySelector('#gBoard').textContent);ok(/\ud83d\udcda 500/.test(t)&&/\ud83d\udcda 410/.test(t),tag+' leaderboard shows books scores '+t.slice(0,200));
 if(w===390&&cs==='light'){
  ok(/Your best: 500/.test(await txt(p,'.g-books')),'card shows your best');
  await p.click('.g-books');await p.click('#gbkGo');await p.waitForSelector('[data-gbb]');
  const g=await target(p),x=g===0?1:g-1;await p.click(`#gbk [data-gbb="${x}"]`);await p.waitForTimeout(200);t=await txt(p,'#gbk .fbk-s');
  const exp=await p.evaluate(([x,g])=>`That's ${LIB[x][0]}. ${LIB[g][0]} comes ${x<g?'after':'before'} it`,[x,g]);ok(t.includes(exp),'a miss says which book it was and where the right one is: '+t);
  ok(await p.evaluate(g=>document.querySelector(`#gbk [data-gbb="${g}"]`).classList.contains('miss'),g),'the right book is shown');
  await shot(p,'phone-light-5-miss');
  await p.waitForFunction(()=>(document.querySelector('.gbk-k')?.textContent||'').includes('Book 2 '),null,{timeout:5000});
  for(let i=1;i<10;i++){const g=await target(p);await p.click(`#gbk [data-gbb="${g}"]`);if(i<9)await p.waitForFunction(n=>(document.querySelector('.gbk-k')?.textContent||'').includes('Book '+n+' '),i+2)}
  await p.waitForSelector('.gscore');t=await txt(p,'#gGame');ok(/450/.test(t)&&!/New personal best/.test(t)&&/missed/.test(t),'one miss: 450, not a best, listed as missed '+t.slice(0,160));
  ok((await store(p,'gm/u_me')).sc.w7.books===500,'and the best stays 500');
  await p.click('#gAgain');await p.waitForSelector('#gbkGo');ok(true,'Play again shows the intro');
  await p.click('#gBack');await p.waitForTimeout(600);ok(!!(await p.$('.g-books')),'Games goes back to the list')}
 ok(!errs.length,tag+' no page errors '+errs.join(' | '));await ctx.close()}
// 2. points rule
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',seed:SEEDG});
 const r=await p.evaluate(()=>[gbkPts(500),gbkPts(2000),gbkPts(7000),gbkPts(12000),gbkPts(60000)]);ok(JSON.stringify(r)==='[50,50,40,30,30]','30 for right, up to 20 more for speed '+r);
 const nx=await p.evaluate(()=>{const a=gbkTen();const w=WK();return a.length===10&&typeof w.id==='string'});ok(nx,'ten books keyed to the group week');
 ok(await p.evaluate(()=>GM_KEYS.includes('books')),'books scores count on the leaderboard total');
 ok(!errs.length,'no page errors '+errs);await ctx.close()}
// 3. feel: cards rise in one after another with motion on; never with reduced motion; only the first time
for(const rm of ['no-preference','reduce']){const {ctx,p,errs}=await open({w:390,h:844,cs:'light',rm,seed:SEEDG});await toGames(p);
 const a=await p.evaluate(()=>[...document.querySelectorAll('.gamegrid .gamecard')].map(c=>[getComputedStyle(c).animationName,getComputedStyle(c).animationDelay]));
 if(rm==='reduce')ok(a.every(x=>x[0]==='none'),'reduced motion: no rise '+JSON.stringify(a));
 else{ok(a.every(x=>x[0]==='ggIn'),'motion on: every card rises in '+JSON.stringify(a));ok(parseFloat(a[5][1])>parseFloat(a[0][1]),'one after another');
  await p.waitForTimeout(1200);ok(await p.evaluate(()=>[...document.querySelectorAll('.gamegrid .gamecard')].every(c=>getComputedStyle(c).opacity==='1')),'all cards end fully visible');
  await p.evaluate(()=>gGo('study'));await p.waitForTimeout(500);await toGames(p);ok(await p.evaluate(()=>!document.querySelector('.gamegrid').classList.contains('gg-in')),'coming back later: no rise again')}
 ok(!errs.length,rm+' no page errors '+errs);await ctx.close()}
// 4. content and sync fix
{const bank=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8'));const all=JSON.stringify(bank);ok(all.includes('It was the LORD who showed him the log (Exodus 15:25).')&&!all.includes('The Lord showed him the piece of wood.'),'explanation 279 now says what Exodus 15:25 says');
 ok(nz(BSB('EXO')[14][24]).includes('the lord showed him a log'),'and the BSB says the LORD showed him a log');
 const same=fs.readFileSync(__dirname+'/../../lamp/fun/bank.json','utf8')===fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8');ok(same,'installed app has the same bank');
 const html=fs.readFileSync(__dirname+'/../lamp/lamp.html','utf8');ok((html.match(/vn:state\.vn,gr:state\.gr,settings:state\.settings/g)||[]).length===2,'both first-time saves send verse notes and thank-you items')}
console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASS');await b.close();process.exit(fails?1:0)})();
