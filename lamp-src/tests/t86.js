// v71: say thank you to the people praying for you (Thank buttons on 'praying for you'; the thank-you shows on their Today), toast bump
// accuracy: Who am I Deborah to Nebuchadnezzar checked clue by clue
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s86',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s86/${n}.png`})};

// 1. accuracy
{const who=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8')).who;const nz=s=>s.toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ');
 const K={Deborah:[['JDG.4.4','the wife of Lappidoth'],['JDG.4.5','the Israelites would go up to her for judgment'],['JDG.4.9','went with Barak'],['JDG.4.4','a prophetess']],
  Hannah:[['1SA.1.2','the other Peninnah'],['1SA.2.19','make him a little robe'],['1SA.1.13','Eli thought she was drunk'],['1SA.1.20','She named him Samuel']],
  Samuel:[['1SA.7.12','He named it Ebenezer'],['1SA.3.1','ministered to the LORD before Eli'],['1SA.3.10','Samuel! Samuel!'],['1SA.10.1','poured it on Saul’s head'],['1SA.16.13','anointed him']],
  Joshua:[['NUM.13.16','gave to Hoshea son of Nun the name Joshua'],['NUM.13.16','the men Moses sent to spy out the land'],['JOS.3.17','crossed the Jordan'],['JOS.6.20','the wall collapsed']],
  Rahab:[['MAT.1.5','by Rahab'],['JOS.2.6','stalks of flax'],['JOS.2.18','scarlet cord in the window'],['JOS.6.25','Joshua spared Rahab']],
  Isaac:[['GEN.25.26','Isaac was sixty years old when the twins were born'],['GEN.24.13','beside the spring'],['GEN.27.23','so he blessed him'],['GEN.22.2','your only son Isaac']],
  Jacob:[['GEN.28.19','called that place Bethel'],['GEN.31.41','fourteen years for your two daughters'],['GEN.32.24','wrestled with him until daybreak'],['GEN.27.36','He took my birthright, and now he has taken my blessing']],
  Rebekah:[['GEN.24.29','Rebekah had a brother named Laban'],['GEN.24.19','draw water for your camels'],['GEN.24.67','took Rebekah as his wife'],['GEN.27.6','Rebekah said to her son Jacob']],
  Rachel:[['GEN.29.9','she was a shepherdess'],['GEN.29.23','took his daughter Leah and gave her to Jacob'],['GEN.35.18','his father called him Benjamin'],['GEN.29.18','seven years for your younger daughter Rachel']],
  Esau:[['GEN.36.1','Esau (that is, Edom)'],['GEN.25.27','skillful hunter, a man of the field'],['GEN.25.34','lentil stew'],['GEN.25.25','so they named him Esau']],
  Aaron:[['NUM.17.8','produced almonds'],['EXO.32.4','molten calf'],['EXO.7.7','Aaron was eighty-three'],['EXO.4.14','he can speak well']],
  Miriam:[['NUM.12.10','Miriam became leprous'],['EXO.15.20','Miriam the prophetess'],['EXO.15.20','tambourine'],['NUM.26.59','their sister Miriam']],
  Saul:[['1SA.28.7','a medium at Endor'],['1SA.9.2','a head taller than any of the people'],['1SA.9.21','Benjamite'],['1SA.10.1','anointed you ruler']],
  Jonathan:[['1SA.14.13','with his armor-bearer behind him'],['1SA.18.4','his sword, his bow'],['1SA.14.1','Jonathan son of Saul'],['1SA.18.1','Jonathan loved him as himself']],
  Nehemiah:[['NEH.1.11','I was the cupbearer'],['NEH.1.4','I sat down and wept'],['NEH.2.13','I went out at night'],['NEH.6.15','fifty-two days']],
  Job:[['JOB.1.1','in the land of Uz'],['JOB.1.2','seven sons and three daughters'],['JOB.2.11','Eliphaz the Temanite, Bildad the Shuhite, and Zophar the Naamathite'],['JOB.1.21','Blessed be the name of the LORD']],
  Jeremiah:[['JER.36.4','Baruch wrote on a scroll'],['JER.38.6','Jeremiah sank down into the mud'],['JER.1.6','I am only a child'],['JER.9.1','my eyes a fountain of tears']],
  Isaiah:[['ISA.1.1','Isaiah son of Amoz'],['ISA.6.1','In the year that King Uzziah died'],['ISA.6.6','a glowing coal'],['ISA.6.8','Here am I. Send me!']],
  Ezekiel:[['EZK.1.3','Ezekiel the priest, the son of Buzi'],['EZK.3.1','Eat this scroll'],['EZK.1.1','by the River Kebar'],['EZK.37.1','it was full of bones']],
  Nebuchadnezzar:[['DAN.2.31','a great statue'],['DAN.4.33','He ate grass like an ox'],['DAN.3.19','seven times hotter than usual'],['DAN.1.1','Nebuchadnezzar king of Babylon']]};
 const bad=[];const seen=[];for(let i=15;i<35;i++){const x=who[i];seen.push(x.n);const k=K[x.n];if(!k){bad.push('no check for '+x.n);continue}
  for(const [r,ph] of k){const [bk,c,v]=r.split('.');const t=BSB(bk)[c-1][v-1]||'';if(!nz(t).includes(nz(ph)))bad.push(x.n+' '+r+' lacks "'+ph+'"')}
  if(x.alt.includes(x.n)||x.clues.length!==4)bad.push(x.n+' alt or clue count')}
 ok(!bad.length&&seen.length===20,'Who am I 15-34 ('+seen[0]+' to '+seen[19]+'): every clue backed by its BSB verse '+bad.join('; '))
 ok(nz(BSB('PHP')[0][2]+' '+BSB('PHP')[0][3]).includes(nz('I thank my God every time I remember you. In every prayer for all of you, I always pray with joy')),'Philippians 1:3–4 quoted exactly')}

const pf=p=>txt(p,'#pfCard'),cz=p=>txt(p,'#czCard');
// 2. thank buttons on the praying-for-you card, 4 sizes
for(const [w,h,cs] of [[390,844,'light'],[1440,900,'dark'],[390,844,'dark'],[1440,900,'light']]){const tag=(w<800?'phone':'desk')+'-'+cs;
 const {ctx,p,errs}=await open({w,h,cs,rm:'no-preference'});await p.waitForTimeout(600);
 const names=await p.evaluate(()=>[...document.querySelectorAll('#pfCard [data-tyto]')].map(b=>[b.dataset.tyto,b.textContent.trim()]));
 ok(names.length===2&&names.every(([id,t])=>/^Thank [A-Z]/.test(t))&&names.map(x=>x[0]).sort().join()==='u_a,u_b',tag+' one Thank button for each person praying: '+JSON.stringify(names));
 const ax=await axe(p,'#pfCard');ok(!ax.length,tag+' axe '+ax.join(' '));
 const tg=await p.evaluate(()=>[...document.querySelectorAll('#pfCard button')].map(b=>{const r=b.getBoundingClientRect();return Math.round(Math.min(r.width,r.height))}).filter(x=>x<44));ok(!tg.length,tag+' 44 px buttons '+tg);
 ok(!(await p.evaluate(()=>{const c=document.querySelector('#pfCard');return c.scrollWidth>c.clientWidth+1})),tag+' nothing sticks out of the card');
 await p.evaluate(()=>document.querySelector('#pfCard').scrollIntoView({block:'center'}));await shot(p,tag+'-1-thank');
 // send one (keyboard on desk, tap on phone)
 if(w<800)await p.tap('[data-tyto="u_a"]');else{await p.focus('[data-tyto="u_a"]');await p.keyboard.press('Enter')}
 await p.waitForTimeout(1200);
 const st=await store(p,'gm/u_me');ok(typeof st?.ty?.u_a==='string'&&!st.ty.u_b,tag+' saved as ty.u_a on my group doc');
 const b1=await p.evaluate(()=>{const b=document.querySelector('[data-tyto="u_a"]');return {t:b.textContent.trim(),on:b.classList.contains('on'),f:document.activeElement===b}});
 ok(/^Thanked /.test(b1.t)&&b1.on&&b1.f,tag+' the button now says Thanked and keeps focus '+JSON.stringify(b1));
 ok(/will see your thank-you on Today/.test(await txt(p,'#toast')),tag+' toast says where it shows');
 await shot(p,tag+'-2-thanked');
 if(w<800)await p.tap('[data-tyto="u_a"]');else await p.keyboard.press('Enter');await p.waitForTimeout(400);
 ok(/You thanked .* today/.test(await txt(p,'#toast')),tag+' a second tap the same day only reminds you');
 ok(!errs.length,tag+' no errors '+errs.join(' '));await ctx.close()}

// 3. the person thanked sees it on Today (cheers card), hides it, mixed with a cheer, old ones gone
{const seed=()=>{const S=window.__mock.store,now=new Date().toISOString(),old=new Date(Date.now()-4*864e5).toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now});S.set('gm/u_a',{joined:'2026-01-02',seen:now,ty:{u_me:'2026-11-23T04:00:00.000Z'}});S.set('gm/u_b',{joined:'2026-01-03',seen:now,ty:{u_me:old}});S.set('gm/u_c',{joined:'2026-01-04',seen:now})};
 for(const [w,h,cs] of [[390,844,'light'],[1440,900,'dark'],[390,844,'dark'],[1440,900,'light']]){const tag=(w<800?'phone':'desk')+'-'+cs;
  const {ctx,p,errs}=await open({w,h,cs,seed});await p.waitForTimeout(600);let t=await cz(p);
  ok(/^From your group \| [A-Z][a-z]+ thanked you for praying/i.test(t)&&/Thank you for praying for me/.test(t)&&/In every prayer for all of you, I always pray with joy/.test(t)&&/Philippians 1:3–4 · from /.test(t)&&(t.match(/Thank you for praying/g)||[]).length===1,tag+' card: one thank-you (the 4-day-old one is gone): '+t.slice(0,240));
  const ax=await axe(p,'#czCard');ok(!ax.length,tag+' axe '+ax.join(' '));
  ok(!(await p.evaluate(()=>{const c=document.querySelector('#czCard');return c.scrollWidth>c.clientWidth+1})),tag+' nothing sticks out');
  await p.evaluate(()=>document.querySelector('#czCard').scrollIntoView({block:'center'}));await shot(p,tag+'-3-thanked-you');
  if(w<800&&cs==='light'){
   ok(/Hide this thank-you/.test(await p.getAttribute('#czX','aria-label')),'the X says what it hides');
   await p.evaluate(()=>{G.people.u_c.cz={u_me:{k:0,at:new Date().toISOString()}};paintCz()});await p.waitForTimeout(300);t=await cz(p);
   ok(/2 people cheered you on/.test(t)&&/Keep going!/.test(t)&&/Thank you for praying for me/.test(t),'with a cheer as well: both show, 2 people '+t.slice(0,160));
   await p.tap('#czX');await p.waitForTimeout(500);ok(!(await p.$('#czCard')),'X hides both');
   await p.reload();await p.waitForTimeout(2200);ok(!(await p.$('#czCard')),'after a reload they stay hidden');
   await p.evaluate(()=>{G.people.u_a.ty={u_me:new Date().toISOString()};paintCz()});await p.waitForTimeout(300);
   ok(/thanked you for praying/.test(await cz(p)),'a new thank-you brings it back')}
  ok(!errs.length,tag+' no errors '+errs.join(' '));await ctx.close()}}

// 4. read-only members see no Thank buttons; no group = no card
{const {ctx,p}=await open({w:390,h:844,cs:'light'});await p.evaluate(()=>{G.ro=true;paintPf()});await p.waitForTimeout(300);
 ok(!!(await p.$('#pfCard'))&&!(await p.$('#pfCard [data-tyto]')),'read-only: the card shows but no Thank buttons');await ctx.close()}

// 5. feel: a new toast over a showing one bumps; same words or reduced motion do not
{const {ctx,p}=await open({w:390,h:844,cs:'light',rm:'no-preference'});
 const bump=async(a,b2)=>p.evaluate(([a,b2])=>{const t=document.querySelector('#toast');toast(a);t.getAnimations().forEach(x=>x.cancel());toast(b2);return t.getAnimations().filter(x=>x.id==='tbump').length},[a,b2]);
 ok(await bump('One','Two')===1,'motion on: a new message bumps the toast');
 ok(await bump('Same','Same')===0,'the same message again does not bump');
 ok(await p.evaluate(()=>{const t=document.querySelector('#toast');t.classList.remove('show');t.getAnimations().forEach(x=>x.cancel());toast('Fresh');return t.getAnimations().filter(x=>x.id==='tbump').length})===0,'a toast that was hidden slides in as before, no bump');
 await ctx.close();
 const r=await open({w:390,h:844,cs:'light',rm:'reduce'});ok(await r.p.evaluate(()=>{const t=document.querySelector('#toast');toast('One');toast('Two');return t.getAnimations().filter(x=>x.id==='tbump').length})===0,'reduced motion: no bump');await r.ctx.close()}

console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS');await b.close();process.exit(fails?1:0)})();
