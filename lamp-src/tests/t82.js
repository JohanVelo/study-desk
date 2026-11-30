// v67: "praying for you" on Today (who prays for my requests, my prayer partner), I'll pray updates in place with a bump
// accuracy: Who said it 41-80 checked speaker by speaker
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s82',{recursive:true});
const NOW='2026-11-23T07:00:00+02:00';
const BSB=c=>JSON.parse(fs.readFileSync(`${__dirname}/../../lamp/bib/BSB/${c}.json`,'utf8'));
const SEED=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now,pr:{p1:{t:'My exam on Friday. I feel very anxious about it and would love prayer for calm, for sleep the night before, and for a clear mind.',at:'2026-11-22T08:00:00Z'},p2:{t:'Gran is in hospital',at:'2026-11-21T08:00:00Z'},p3:{t:'A new job',at:'2026-11-01T08:00:00Z',ans:true}}});
  S.set('gm/u_a',{joined:'2026-01-02',seen:now,praying:{'u_me:p1':true,'u_me:p3':true},pr:{a1:{t:'Wisdom for a big decision',at:'2026-11-20T08:00:00Z'}}});
  S.set('gm/u_b',{joined:'2026-01-03',seen:now,praying:{'u_me:p1':true,'u_me:p2':true}});
  S.set('gm/u_c',{joined:'2026-01-04',seen:now})};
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s82/${n}.png`})};
const pfT=p=>txt(p,'#pfCard');

// 1. accuracy: Who said it 41-80, quote in the verse and the speaker named in the lead-in (or the verse's own pointer)
{const bank=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8'));const AL={43:'the king',58:'And I said',59:'I said',62:'The king said',74:'He asked',78:'His mother'};
 const nm=s=>s.toLowerCase().replace(/[’']/g,"'").replace(/[^a-z' ]/g,' ').replace(/\s+/g,' ').trim();
 let bad=[];for(let i=40;i<80;i++){const x=bank.said[i];const [b,c,v]=x.ref.split('.');const B=BSB(b);
  const near=[v-1,v,+v+1].map(k=>B[c-1][k-1]||'').join(' '),lead=[v-3,v-2,v-1,v].map(k=>k>0?B[c-1][k-1]||'':'').join(' ');
  const w=AL[i]||x.who.replace(/^(The|King) /,'').split(/[ ,]/)[0].replace(/'s$/,'');
  if(!nm(near).includes(nm(x.s))||!lead.toLowerCase().includes(w.toLowerCase())||x.alt.includes(x.who))bad.push(i+' '+x.who)}
 ok(!bad.length,'Who said it 41-80: every quote is in its verse and the speaker is the one named '+bad.join('; '))}

// 2. the card on 4 sizes
for(const [w,h,cs] of [[390,844,'light'],[1440,900,'dark'],[390,844,'dark'],[1440,900,'light']]){const tag=(w<800?'phone':'desk')+'-'+cs;
 const {ctx,p,errs}=await open({w,h,cs,rm:'no-preference'});await p.waitForTimeout(600);
 let t=await pfT(p);
 ok(/2 people are praying for you/.test(t)&&/Sarah and [A-Z][a-z]+ are praying for/.test(t)&&/My exam on Friday/.test(t)&&/Gran is in hospital/.test(t)&&!/new job/.test(t),tag+' card: 2 people, both open requests, not the answered one: '+t.slice(0,220));
 ok(/…/.test(t)&&!/clear mind/.test(t),tag+' a long request is shortened');
 const ax=await axe(p,'#pfCard');ok(!ax.length,tag+' axe '+ax.join(' '));
 const tg=await p.evaluate(()=>[...document.querySelectorAll('#pfCard button')].map(b=>{const r=b.getBoundingClientRect();return Math.round(Math.min(r.width,r.height))}).filter(x=>x<44));ok(!tg.length,tag+' 44 px buttons '+tg);
 const ov=await p.evaluate(()=>{const c=document.querySelector('#pfCard');return c.scrollWidth>c.clientWidth+1});ok(!ov,tag+' nothing sticks out of the card');
 // prayer partner prays
 const pp=await p.evaluate(()=>{const f=ppFor();G.people[f.from].pp={[ppWeek()]:myKey()};paintPf();return pfirst(f.from)});await p.waitForTimeout(400);
 t=await pfT(p);ok(new RegExp(pp+', your prayer partner, prayed for you this week').test(t),tag+' the partner line shows once they pray: '+pp);
 await p.evaluate(()=>document.querySelector('#pfCard').scrollIntoView({block:'center'}));await shot(p,tag+'-1-card');
 if(cs==='light'&&w<800){
  // hide, reload: stays hidden; someone new prays: it comes back
  await p.click('#pfX');await p.waitForTimeout(500);ok(!(await p.$('#pfCard'))&&/comes back when someone new/.test(await txt(p,'#toast')),'X hides it with a toast');
  await p.reload();await p.waitForTimeout(2200);ok(!(await p.$('#pfCard')),'after a reload it stays hidden');
  await p.evaluate(()=>{G.people.u_c.praying={'u_me:p2':true};paintPf()});await p.waitForTimeout(400);
  t=await pfT(p);ok(/3 people are praying for you/.test(t),'someone new prays: the card comes back '+t.slice(0,80));
  // See the prayer wall
  await p.click('#pfGo');await p.waitForTimeout(900);
  ok(await p.evaluate(()=>view==='group'&&G.sub==='prayer'&&!!document.querySelector('#prList .prcard')),'See the prayer wall opens Group, Prayer');
  // feel: I'll pray updates in place, keeps focus, count bumps
  const b0=await p.$('#prList [data-pray="u_a:a1"]');await b0.focus();await p.keyboard.press('Enter');await p.waitForTimeout(150);
  const r=await p.evaluate(()=>{const b=document.querySelector('#prList [data-pray="u_a:a1"]');return {same:document.activeElement===b,txt:b.textContent,pr:b.getAttribute('aria-pressed'),bump:b.classList.contains('pr-bump'),on:b.classList.contains('on')}});
  ok(r.same&&r.pr==='true'&&r.on&&/Praying · 1/.test(r.txt)&&r.bump,'I\'ll pray by keyboard: same button keeps focus, says Praying · 1 and bumps '+JSON.stringify(r));
  await p.screenshot({path:`${__dirname}/s82/phone-light-2-wall.png`});
  await p.waitForTimeout(1500);ok((await store(p,'gm/u_me'))?.praying?.['u_a:a1']===true,'it is saved to the group');
  await p.keyboard.press('Enter');await p.waitForTimeout(150);
  ok(await p.evaluate(()=>{const b=document.querySelector('#prList [data-pray="u_a:a1"]');return document.activeElement===b&&b.getAttribute('aria-pressed')==='false'&&/I'll pray$/.test(b.textContent.trim())}),'press again: back to I\'ll pray, focus kept');
 }
 ok(!errs.length,tag+' no page errors '+errs.join(';'));await ctx.close()}

// 3. reduced motion: no bump; empty and signed-out states
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light'});
 await p.evaluate(()=>{G.sub='prayer';setView('group')});await p.waitForTimeout(800);
 await p.click('#prList [data-pray="u_a:a1"]');await p.waitForTimeout(100);
 ok(await p.evaluate(()=>!document.querySelector('#prList [data-pray="u_a:a1"]').classList.contains('pr-bump')),'reduced motion: no bump');
 ok(!errs.length,'no page errors '+errs.join(';'));await ctx.close()}
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',seed:()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'G',auto:false,leader:'u_me',at:now});S.set('gm/u_me',{joined:'2026-01-01',seen:now,pr:{p1:{t:'x',at:now}}});S.set('gm/u_a',{joined:'2026-01-02',seen:now})}});
 ok(!(await p.$('#pfCard'))&&!!(await p.$('#pfSlot')),'nobody praying yet: no card');ok(!errs.length,'no page errors');await ctx.close()}
{const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await ctx.addInitScript(st=>localStorage.setItem('lamp-state-v1',JSON.stringify(st)),ST);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(base);await p.waitForTimeout(1800);
 ok(!(await p.$('#pfCard'))&&!errs.length,'signed out of the group: no card, no errors '+errs.join(';'));await ctx.close()}
console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASSED');await b.close();process.exit(fails?1:0)})();
