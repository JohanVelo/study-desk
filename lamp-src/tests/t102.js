const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
fs.mkdirSync(__dirname+'/s102',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s102/${n}.png`})};
const T=347; // funDay for 14 Dec 2026
// puzzles saved on this device: answers come from the page's own word order
const seedPuzzles=async p=>p.evaluate(async T=>{const F=await loadFun();const wo=shufR(F.words,rngFor("words-v1")),ans=d=>wo[d%wo.length].w;
  const V=(F.vocab||"").split(" ").filter(w=>w.length===5);const wrong=d=>V.filter(w=>w!==ans(d)).slice(0,5);
  const S=(g,d,v)=>localStorage.setItem(`lamp-d-${g}-${d}`,JSON.stringify(v));
  S('word',T,{g:[...wrong(T).slice(0,2),ans(T)],done:true});S('word',T-1,{g:[...wrong(T-1).slice(0,3),ans(T-1)],done:true});
  S('word',T-2,{g:[...wrong(T-2),wrong(T-2)[0]],done:true});S('word',T-3,{g:[...wrong(T-3),ans(T-3)],done:true});S('word',T-47,{g:[...wrong(T-47).slice(0,2),ans(T-47)],done:true});
  S('five',T,{a:[true,true,true,true,true],done:true});S('five',T-1,{a:[true,false,true,false,true],done:true});
  S('pic',T,{n:4,miss:[],done:true,won:true});S('pic',T-1,{n:24,miss:['a','b','c','d','e'],done:true,won:false});S('pic',T-4,{n:8,miss:['a'],done:false});
  S('conn',T,{found:[0,1,2,3],miss:0,done:true,tries:[]});S('conn',T-1,{found:[0,1],miss:4,done:true,tries:[]});
  S('who',T,{n:1,miss:[],done:true,won:true});S('who',T-2,{n:3,miss:['x','y'],done:true,won:true});
  S('order',T,{pick:[0,1,2,3,4],miss:0,done:true});S('order',T-1,{pick:[0,1,2,3,4],miss:2,done:true});
  S('where',T,{g:[{p:100},{p:80},{p:60},{p:40},{p:20}],done:true});S('where',T-7,{g:[{p:100},{p:100},{p:100},{p:100},{p:50}],done:true});
  localStorage.setItem('lamp-fun',JSON.stringify({last:T,run:4,best:6,days:6}));return [ans(T),wrong(T)]},T);

// 1. accuracy: the 84 people questions
{const Q=BANK.q.filter(x=>x.c==='people');const bad=[];for(const x of Q){const [bk,c,v]=x.ref.split('.');if(!(BSB(bk)[c-1]||[])[v-1])bad.push(x.ref)}
 ok(Q.length===84&&!bad.length,'people: all 84 refs are real BSB verses '+bad);
 const n=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'");
 ok(n(BSB('ACT')[4][3]).includes('you have not lied to men, but to god')&&Q[48].f.startsWith('Peter told Ananias'),'Ananias: Peter said it to him (Acts 5:4)');
 ok(n(BSB('MAT')[8][8]).includes('matthew got up and followed him')&&Q[45].f.includes('Matthew got up and followed Him'),'Matthew 9:9 in BSB words');
 ok(n(BSB('GEN')[10][27]).includes('haran died')&&Q[2].f.includes('(11:28)'),'Haran died in Ur: Genesis 11:28');
 ok(n(BSB('1SA')[16][11]).includes('who had eight sons')&&Q[58].f.includes('(17:12)'),'Jesse had eight sons: 1 Samuel 17:12');
 ok(n(BSB('MAT')[12][54]).includes('james, joseph, simon, and judas')&&/Matthew 13:55/.test(Q[77].f),'Jude 1: James among Jesus\' brothers (hedged)');
 ok(n(BSB('GEN')[4][23]).includes('enoch walked with god')&&n(BSB('JUD')[0][13]).includes('seventh from adam')&&Q[79].f.includes('walked with God'),'Jude 14: Enoch note from Genesis 5:24');
 ok(n(BSB('EZR')[6][11]).includes('the scribe of the law of the god of heaven')&&Q[80].f.includes('(7:12)'),'Ezra 7:12 quoted');
 ok(Q.every(x=>x.f&&x.f.length>8),'every people question now has an explanation');
 ok(JSON.stringify(BANK)===JSON.stringify(JSON.parse(BANK2)),'source and deployed banks are the same')}

// 2. the stats sheet on 4 sizes
for(const [w,h,cs,rm] of [[390,844,'light','no-preference'],[390,844,'dark'],[1440,900,'light'],[1440,900,'dark','no-preference']]){const tag=`${w}-${cs}`,dev=w<800?'phone':'desk';
 const {ctx,p,errs}=await open({w,h,cs,rm});await seedPuzzles(p);
 await p.evaluate(()=>setView('learn'));await p.waitForTimeout(1200);
 const go=p.locator('[data-pstats]:visible').first();ok(await go.count()===1,tag+' "Your puzzle stats" link on the New today card');
 const gh=await go.evaluate(b=>b.getBoundingClientRect().height);ok(gh>=44,tag+' the link is 44 px tall '+gh);
 await go.click();await p.waitForTimeout(rm?1400:700);
 const top=await p.evaluate(()=>[...document.querySelectorAll('.ps-top b')].map(b=>b.textContent));ok(JSON.stringify(top)==='["6","17","4","6"]'&&/4 days in a row/.test((await txt(p,'.ps-top')).replace(/ \| /g,' ')),tag+' 6 days, 17 puzzles, run 4, best 6 '+top);
 ok(/5 of 28 days/.test(await txt(p,'.ps-28')+await txt(p,'#pzst')),tag+' last four weeks: 5 of 28 days');
 const lv=await p.evaluate(()=>[...document.querySelectorAll('.ps-28 i')].map(i=>i.className.replace(' now','')).slice(-8).join(','));ok(lv==='l1,,,,l1,l1,l2,l3',tag+' day shades '+lv);
 ok(await p.evaluate(()=>document.querySelectorAll('.ps-28 i').length===28&&document.querySelectorAll('.ps-28 i')[27].classList.contains('now')),tag+' 28 days, today outlined');
 const dist=await p.evaluate(()=>[...document.querySelectorAll('.ps-dist li')].map(l=>(l.classList.contains('now')?'*':'')+l.querySelector('.ps-bar i').childNodes[1].textContent));
 ok(JSON.stringify(dist)==='["0","0","*2","1","0","1"]',tag+' guess bars 0,0,2(today),1,0,1 '+dist);
 ok(/Lamp word guesses 4 of 5 solved/i.test((await txt(p,'#pzst')).replace(/ \| /g,' ')),tag+' 4 of 5 solved (a win on the sixth guess counts)');
 const rows=await p.evaluate(()=>[...document.querySelectorAll('.ps-gl li')].map(l=>l.querySelector('.ps-n').innerText.replace(/\n/g,' ')+' / '+l.querySelector('small').textContent));
 ok(JSON.stringify(rows)===JSON.stringify(["80% solved / 5 played · 4 solved","4.0 right of 5 / 2 played · 1 perfect day","50% solved / 2 played · 1 solved","50% solved / 2 played · 1 with no mistakes","100% solved / 2 played · 1 on the first clue","50% no slips / 2 played · 1 with no slips","375 average / 2 played · best 450 of 500"]),tag+' each puzzle '+JSON.stringify(rows));
 const sr=await p.evaluate(()=>document.querySelector('.ps-dist li.now').textContent);ok(/3 guesses: 2 days, including today/.test(sr),tag+' screen readers hear the bars: '+sr);
 const fit=await p.evaluate(()=>{const s=document.querySelector('#pzst').getBoundingClientRect();return [...document.querySelectorAll('#pzst *')].every(e=>{const r=e.getBoundingClientRect();return !r.width||(r.left>=s.left-1&&r.right<=s.right+1)})});ok(fit,tag+' nothing spills out sideways');
 if(rm)ok(await p.evaluate(()=>document.querySelector('.ps-bar i').getAnimations().length>0||document.querySelector('#pzst').classList.contains('ps-in')),tag+' bars grow in');
 const ax=await axe(p,'#pzst');ok(!ax.length,tag+' axe: stats '+ax);
 await shot(p,`${dev}-${cs}-1-stats`);
 if(w<800){await p.evaluate(()=>document.querySelector('.ps-gl').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-2-stats-each`)}
 ok(!errs.length,tag+' no page errors '+errs.join(' | '));await ctx.close()}

// 3. nobody has played yet: no link; the sheet still explains itself
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light'});await p.evaluate(()=>setView('learn'));await p.waitForTimeout(1000);
 ok(await p.locator('[data-pstats]:visible').count()===0,'no stats link before the first puzzle');
 await p.evaluate(()=>openPStats());await p.waitForTimeout(800);ok(/Finish a daily puzzle and your stats start here/.test(await txt(p,'#pzst')),'empty sheet explains how to start');
 ok(!errs.length,'empty: no page errors '+errs.join(' | '));await ctx.close()}

// 4. Lamp word feel: only the new row flips, the typed letter pops, a win bounces; stats from the end card
for(const [w,h,cs] of [[390,844,'light'],[1440,900,'dark']]){const tag=`${w}-${cs}`;
 const {ctx,p,errs}=await open({w,h,cs,rm:'no-preference'});
 const [A,W]=await p.evaluate(async()=>{const F=await loadFun();const wo=shufR(F.words,rngFor("words-v1"));const A=wo[funDay()%wo.length].w;return [A,(F.vocab||"").split(" ").filter(x=>x.length===5&&x!==A).slice(0,2)]});
 await p.evaluate(()=>openPlay('word'));await p.waitForTimeout(1500);
 const type=async s=>{for(const c of s){await p.keyboard.press(c);await p.waitForTimeout(60)}};
 await type(W[0]);ok(await p.evaluate(()=>{const t=[...document.querySelectorAll('.wrow')][0].querySelectorAll('.wc');return t[4].classList.contains('wpop')&&!t[3].classList.contains('wpop')}),tag+' only the letter just typed pops');
 await p.keyboard.press('Enter');await p.waitForTimeout(150);
 ok(await p.evaluate(()=>document.querySelectorAll('.wrow')[0].classList.contains('wnew')&&document.querySelectorAll('.wrow')[0].querySelector('.wc').getAnimations().length>0),tag+' the guessed row flips');
 await p.waitForTimeout(1100);await p.keyboard.press(W[1][0]);await p.waitForTimeout(120);
 ok(await p.evaluate(()=>{const r=document.querySelectorAll('.wrow')[0];return !r.classList.contains('wnew')&&[...r.querySelectorAll('.wc')].every(t=>t.getAnimations().length===0)}),tag+' typing again does not flip the old row a second time');
 await p.keyboard.press('Backspace');await type(A);await p.keyboard.press('Enter');await p.waitForTimeout(300);
 ok(await p.evaluate(()=>{const r=document.querySelectorAll('.wrow')[1];return r.classList.contains('wnew')&&r.classList.contains('wwin')&&r.querySelector('.wc').getAnimations().length>=2}),tag+' the winning row flips and bounces');
 ok(await p.locator('.fun-end').count()===0,tag+' the end card waits for the bounce');
 if(w<800){await p.waitForTimeout(650);await shot(p,'phone-light-3-word-bounce')}
 await p.waitForTimeout(2200);ok(await p.locator('.fun-end').count()===1&&/Solved in 2 of 6/.test(await txt(p,'.fun-end')),tag+' then "Solved in 2 of 6"');
 const reopen=await p.evaluate(()=>{const fe=document.querySelector('.fun-end');return !!fe.querySelector('[data-pstats]')});ok(reopen,tag+' the end card offers your puzzle stats');
 await p.locator('.fun-end [data-pstats]').click();await p.waitForTimeout(900);
 ok(/1 day played/.test((await txt(p,'.ps-top')).replace(/ \| /g,' '))&&await p.evaluate(()=>document.querySelector('.ps-dist li.now')?.textContent.startsWith('2')),tag+' stats open with today\'s 2-guess win marked');
 ok(/1 day in a row/.test((await txt(p,'.ps-top')).replace(/ \| /g,' '))&&await p.evaluate(()=>[...document.querySelectorAll('.ps-gl small')].filter(x=>x.textContent==='Not played yet').length===6),tag+' one day: "1 day in a row"; unplayed puzzles say "Not played yet"');
 if(w>800)await shot(p,'desk-dark-4-stats-after-win');
 ok(!errs.length,tag+' no page errors '+errs.join(' | '));await ctx.close()}
// 5. reduced motion: a finished game opens with no flipping at all
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light'});await seedPuzzles(p);await p.evaluate(()=>openPlay('word'));await p.waitForTimeout(1500);
 ok(await p.evaluate(()=>[...document.querySelectorAll('.wc')].every(t=>t.getAnimations().length===0)),'reduced motion: no tile animations');
 ok(await p.locator('.fun-end').count()===1,'reduced motion: the end card shows straight away');await ctx.close()}

console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASS');await b.close();process.exit(fails?1:0)})();
