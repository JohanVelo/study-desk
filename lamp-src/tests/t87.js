// v72: answered prayer news (mark answered with how; the people who prayed see it on Today), In order picks fly into place
// accuracy: Who am I 35-39 and 50-64 checked clue by clue, Psalm 66:20
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s87',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s87/${n}.png`})};


// 1. accuracy: Who am I 35-39 and 50-64, Psalm 66:20
{const who=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8')).who;const nz=s=>s.toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ');
 const K={Mary:[['JHN.19.26','the disciple whom He loved'],['JHN.19.27','took her into his home'],['LUK.1.39','Mary got ready and hurried'],['LUK.1.36','Elizabeth your relative'],['LUK.1.26','the angel Gabriel to a town in Galilee called Nazareth']],
  'Joseph of Nazareth':[['MAT.1.16','Jacob the father of Joseph, the husband of Mary'],['MAT.1.20','appeared to him in a dream'],['MAT.2.13','flee to Egypt'],['MAT.2.13','Herod is going to search for the Child']],
  Elizabeth:[['LUK.1.5','a daughter of Aaron'],['LUK.1.20','unable to speak until the day'],['LUK.1.63','His name is John'],['LUK.1.41','the baby leaped in her womb'],['LUK.1.13','Your wife Elizabeth will bear you a son']],
  'John the Baptist':[['LUK.1.5','a priest named Zechariah'],['MAT.3.4','camel’s hair'],['MAT.3.4','locusts and wild honey'],['JHN.1.23','I am a voice of one calling in the wilderness'],['MAT.3.13','to the Jordan to be baptized by John']],
  Peter:[['MAT.8.14','Peter’s mother-in-law sick in bed with a fever'],['MAT.14.29','walked on the water'],['MAT.14.30','beginning to sink'],['MAT.26.75','Before the rooster crows, you will deny Me three times'],['JHN.1.42','You will be called Cephas']],
  Barnabas:[['ACT.4.36','a Levite from Cyprus'],['ACT.4.37','sold a field he owned'],['ACT.9.27','Barnabas brought him to the apostles'],['ACT.4.36','Son of Encouragement']],
  Stephen:[['ACT.6.3','seven men'],['ACT.6.5','They chose Stephen'],['ACT.6.8','full of grace and power'],['ACT.7.56','I see heaven open and the Son of Man standing at the right hand of God'],['ACT.7.58','a young man named Saul']],
  Timothy:[['ACT.16.1','the son of a believing Jewish woman and a Greek father'],['ACT.16.1','Lystra, where he found a disciple named Timothy'],['2TI.1.5','your grandmother Lois and your mother Eunice'],['1TI.1.2','my true child in the faith']],
  Lydia:[['ACT.16.14','from the city of Thyatira'],['ACT.16.14','a dealer in purple cloth'],['ACT.16.13','outside the city gate along the river'],['ACT.16.15','come and stay at my house']],
  Priscilla:[['ACT.18.2','Claudius had ordered all the Jews to leave Rome'],['ACT.18.3','they were tentmakers by trade, just as he was'],['ACT.18.26','explained to him the way of God more accurately'],['ACT.18.2','Aquila']],
  Adam:[['GEN.5.5','Adam lived a total of 930 years'],['GEN.2.20','gave names to all the livestock, to the birds of the air'],['GEN.2.7','formed man from the dust of the ground'],['GEN.3.20','Adam named his wife Eve']],
  Eve:[['GEN.4.25','named him Seth'],['GEN.2.22','from the rib that the LORD God had taken from the man'],['GEN.3.13','The serpent deceived me'],['GEN.3.20','the mother of all the living']],
  Cain:[['GEN.4.2','Cain was a tiller of the soil'],['GEN.4.5','He had no regard for Cain and his offering'],['GEN.4.9','Am I my brother’s keeper?'],['GEN.4.8','rose up against his brother Abel and killed him']],
  Enoch:[['GEN.5.21','he became the father of Methuselah'],['GEN.5.23','Enoch lived a total of 365 years'],['GEN.5.24','Enoch walked with God'],['GEN.5.24','he was no more, because God had taken him away']],
  Caleb:[['NUM.13.6','from the tribe of Judah, Caleb'],['JOS.14.10','eighty-five years old'],['JOS.14.13','gave him Hebron as his inheritance'],['NUM.13.30','we can certainly conquer it'],['NUM.14.30','except Caleb son of Jephunneh and Joshua son of Nun']],
  Abigail:[['1SA.25.3','her husband, a Calebite'],['1SA.25.18','loaves of bread, two skins of wine'],['1SA.25.18','raisins'],['1SA.25.18','cakes of figs. She loaded them on donkeys'],['1SA.25.33','avenging myself'],['1SA.25.42','became his wife']],
  Bathsheba:[['2SA.11.3','the daughter of Eliam and the wife of Uriah the Hittite'],['1KI.1.11','Nathan said to Bathsheba the mother of Solomon'],['1KI.1.11','Adonijah son of Haggith has become king'],['2SA.12.24','they named him Solomon']],
  Naomi:[['RUT.1.3','Naomi’s husband Elimelech died'],['RUT.1.2','they entered the land of Moab'],['RUT.1.5','both Mahlon and Chilion also died'],['RUT.1.20','Call me Mara'],['RUT.1.16','Do not urge me to leave you']],
  Boaz:[['MAT.1.5','Salmon was the father of Boaz by Rahab'],['RUT.2.1','from the clan of Elimelech, whose name was Boaz'],['RUT.2.8','Do not go and glean in another field'],['RUT.4.13','Boaz took Ruth, and she became his wife']],
  Hezekiah:[['2KI.18.4','demolished the bronze snake called Nehushtan that Moses had made'],['2KI.19.14','spread it out before the LORD'],['2KI.20.11','brought the shadow back the ten steps'],['2KI.20.6','I will add fifteen years to your life']]};
 const idx=[35,36,37,38,39,...Array.from({length:15},(_,i)=>50+i)];const bad=[];const seen=[];
 for(const i of idx){const x=who[i];seen.push(x.n);const k=K[x.n];if(!k){bad.push('no check for '+x.n);continue}
  for(const [r,ph] of k){const [bk,c,v]=r.split('.');const t=BSB(bk)[c-1][v-1]||'';if(!nz(t).includes(nz(ph)))bad.push(x.n+' '+r+' lacks "'+ph+'"')}
  if(x.alt.includes(x.n)||x.clues.length!==4)bad.push(x.n+' alt or clue count')}
 ok(!bad.length&&seen.length===20,'Who am I 35-39 and 50-64 ('+seen.join(', ')+'): every clue backed by its BSB verse '+bad.join('; '))
 ok(nz(BSB('PSA')[65][19]).includes(nz('Blessed be God, who has not rejected my prayer or withheld from me His loving devotion!')),'Psalm 66:20 quoted exactly: '+BSB('PSA')[65][19])}

// 2. the person who asked marks it answered, with how (optional); cancel; undo
const wall=async p=>{await p.evaluate(()=>{G.sub="prayer";setView("group")});await p.waitForTimeout(1200)};
for(const [w,h,cs] of [[390,844,'light'],[1440,900,'dark'],[390,844,'dark'],[1440,900,'light']]){const tag=(w<800?'phone':'desk')+'-'+cs;
 const {ctx,p,errs}=await open({w,h,cs,rm:'no-preference'});await wall(p);
 ok(!!(await p.$('[data-pans="p1"]')),tag+' my open request has Mark answered');
 // cancel first
 if(w<800)await p.tap('[data-pans="p2"]');else{await p.focus('[data-pans="p2"]');await p.keyboard.press('Enter')}
 await p.waitForTimeout(300);
 ok(await p.evaluate(()=>document.activeElement?.matches('[data-praf="p2"] input')),tag+' the how box opens with focus');
 await p.click('[data-praf="p2"] [data-prafx]');await p.waitForTimeout(300);
 ok(!(await store(p,'gm/u_me')).pr.p2.ans&&await p.evaluate(()=>document.activeElement?.dataset?.pans==='p2'),tag+' Cancel saves nothing and puts focus back');
 // answer p1 with how
 await p.click('[data-pans="p1"]');await p.waitForTimeout(250);
 const fr=await p.evaluate(()=>{const f=document.querySelector('[data-praf="p1"]'),c=f.closest('.prcard');return {o:c.scrollWidth>c.clientWidth+1,s:[...f.querySelectorAll('input,button')].map(e=>{const r=e.getBoundingClientRect();return Math.round(Math.min(r.width,r.height))}).filter(x=>x<44)}});
 ok(!fr.o&&!fr.s.length,tag+' the how box fits and its controls are 44 px '+JSON.stringify(fr));
 const ax0=await axe(p,'#prList');ok(!ax0.length,tag+' axe with the how box open '+ax0.join(' '));
 await p.evaluate(()=>document.querySelector('[data-praf="p1"]').scrollIntoView({block:'center'}));await shot(p,tag+'-1-how');
 await p.fill('[data-praf="p1"] input','Calm all week and I passed!');await p.keyboard.press('Enter');await p.waitForTimeout(900);
 const st=(await store(p,'gm/u_me')).pr.p1;
 ok(typeof st.ans==='string'&&!isNaN(Date.parse(st.ans))&&st.an==='Calm all week and I passed!',tag+' saved with the time and how: '+JSON.stringify(st));
 ok(/The 2 people who prayed will see it on Today/.test(await txt(p,'#toast')),tag+' toast says who will see it: '+await txt(p,'#toast'));
 const ct=await p.evaluate(()=>[...document.querySelectorAll('.prcard.ans')].map(c=>c.innerText.replace(/\n/g,' | ')).join(' || '));
 ok(/How God answered \| Calm all week and I passed!/i.test(ct),tag+' the answered card shows how God answered: '+ct.slice(0,200));
 const ax=await axe(p,'#prList');ok(!ax.length,tag+' axe '+ax.join(' '));
 await p.evaluate(()=>document.querySelector('.prcard.ans .pr-an')?.scrollIntoView({block:'center'}));await shot(p,tag+'-2-answered');
 if(w<800&&cs==='light'){
  await p.click('[data-pans="p1"]');await p.waitForTimeout(500);const s2=(await store(p,'gm/u_me')).pr.p1;
  ok(!s2.ans&&!s2.an,'Mark as still praying clears the time and the words '+JSON.stringify(s2));
  await p.click('[data-pans="p2"]');await p.waitForTimeout(250);await p.click('[data-praf="p2"] button.primary');await p.waitForTimeout(600);
  const s3=(await store(p,'gm/u_me')).pr.p2;ok(typeof s3.ans==='string'&&!s3.an,'Save with nothing written: answered, no words '+JSON.stringify(s3));
  ok(/The person who prayed will see it/.test(await txt(p,'#toast')),'one person prayed: the toast says so')}
 ok(!errs.length,tag+' no errors '+errs.join(' '));await ctx.close()}

// 3. the people who prayed see it on Today
const SEED3=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now,praying:{'u_a:a1':true,'u_b:b1':true,'u_a:a2':true,'u_a:a3':true}});
  S.set('gm/u_a',{joined:'2026-01-02',seen:now,pr:{a1:{t:'Wisdom for a big decision about moving to Durban for work, and peace for the whole family as we decide.',at:'2026-11-10T08:00:00Z',ans:'2026-11-22T10:00:00.000Z',an:'We prayed, talked it through and the offer came with a later start date. We feel settled about going.'},
    a2:{t:'An old one',at:'2026-10-01T08:00:00Z',ans:'2026-11-10T10:00:00.000Z'},a3:{t:'Legacy answered',at:'2026-10-01T08:00:00Z',ans:true},a4:{t:'Not prayed for by me',at:'2026-11-01T08:00:00Z',ans:'2026-11-22T09:00:00.000Z'}}});
  S.set('gm/u_b',{joined:'2026-01-03',seen:now,pr:{b1:{t:'Healing for my back',at:'2026-11-15T08:00:00Z',anon:true,ans:'2026-11-23T03:00:00.000Z'}}});
  S.set('gm/u_c',{joined:'2026-01-04',seen:now})};
const an=p=>txt(p,'#anCard');
for(const [w,h,cs] of [[390,844,'light'],[1440,900,'dark'],[390,844,'dark'],[1440,900,'light']]){const tag=(w<800?'phone':'desk')+'-'+cs;
 const {ctx,p,errs}=await open({w,h,cs,seed:SEED3,rm:'no-preference'});await p.waitForTimeout(600);let t=await an(p);
 ok(/^Answered prayer \| 2 prayers you prayed for were answered/i.test(t)&&/Someone in the group · answered/.test(t)&&/Healing for my back/.test(t)&&/moving to Durban/.test(t)&&/How God answered \| We prayed, talked/i.test(t)&&/Blessed be God, who has not rejected my prayer/.test(t)&&/Psalm 66:20/.test(t)&&!/An old one|Legacy|Not prayed for/.test(t),tag+' card: the 2 I prayed for (not the old, legacy or other ones), newest first: '+t.slice(0,300));
 ok(t.indexOf('Healing')<t.indexOf('Durban'),tag+' newest first');
 const ax=await axe(p,'#anCard');ok(!ax.length,tag+' axe '+ax.join(' '));
 const tg=await p.evaluate(()=>[...document.querySelectorAll('#anCard button')].map(b=>{const r=b.getBoundingClientRect();return Math.round(Math.min(r.width,r.height))}).filter(x=>x<44));ok(!tg.length,tag+' 44 px buttons '+tg);
 ok(!(await p.evaluate(()=>{const c=document.querySelector('#anCard');return c.scrollWidth>c.clientWidth+1})),tag+' nothing sticks out');
 await p.evaluate(()=>document.querySelector('#anCard').scrollIntoView({block:'center'}));await shot(p,tag+'-3-today');
 if(w<800&&cs==='light'){
  ok(/Hide these answered prayers/.test(await p.getAttribute('#anX','aria-label')),'the X says what it hides');
  await p.evaluate(()=>{delete G.people.u_b.pr.b1;paintAn()});await p.waitForTimeout(300);
  ok(/Sarah’s prayer was answered/.test(await an(p)),'one named: "Sarah’s prayer was answered" '+(await an(p)).slice(0,80));
  await p.tap('#anX');await p.waitForTimeout(500);ok(!(await p.$('#anCard')),'X hides it');
  await p.reload();await p.waitForTimeout(2200);
  await p.evaluate(()=>{delete G.people.u_b.pr.b1;paintAn()});await p.waitForTimeout(300);ok(!(await p.$('#anCard')),'after a reload it stays hidden');
  await p.evaluate(()=>{G.people.u_b.pr.b1={t:'Healing for my back',anon:true,at:'2026-11-15T08:00:00Z',ans:new Date().toISOString()};paintAn()});await p.waitForTimeout(300);
  ok(/A prayer you prayed for was answered/.test(await an(p)),'a new answer brings it back; name hidden stays hidden '+(await an(p)).slice(0,80));
  await p.tap('#anGo');await p.waitForTimeout(1200);ok(await p.evaluate(()=>!!document.querySelector('#prList')&&G.sub==='prayer'),'See the prayer wall opens it')}
 ok(!errs.length,tag+' no errors '+errs.join(' '));await ctx.close()}

// 4. no group = no card
{const {ctx,p}=await open({w:390,h:844,cs:'light',seed:SEED3});await p.evaluate(()=>{G.on=false;paintAn()});await p.waitForTimeout(300);
 ok(!(await p.$('#anCard')),'not in a group: no card');await ctx.close()}

// 5. feel: In order, a right tap flies the event into its place and the rest glide; focus stays; reduced motion: none
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',rm:'no-preference'});
 await p.evaluate(()=>{for(const k of Object.keys(localStorage))if(k.startsWith('lamp-d-order'))localStorage.removeItem(k);openPlay('order')});await p.waitForTimeout(900);
 const n=await p.$$eval('[data-ok]',e=>e.length);
 await p.focus('[data-ok="0"]');await p.keyboard.press('Enter');
 const a=await p.evaluate(()=>({fly:document.querySelectorAll('.ord-done li:last-child').length&&document.querySelector('.ord-done li:last-child').getAnimations().some(x=>x.id==='ofly'),slide:[...document.querySelectorAll('[data-ok]')].some(e=>e.getAnimations().some(x=>x.id==='oslide')),f:!!document.activeElement?.matches('[data-ok]')}));
 ok(a.fly&&a.slide&&a.f,'a right pick flies into place, the rest glide up, focus stays on a choice '+JSON.stringify(a));
 await shot(p,'feel-order-1');
 await p.waitForTimeout(500);await p.tap('[data-ok="1"]');await p.waitForTimeout(80);
 const old=await p.evaluate(()=>[...document.querySelectorAll('.ord-done li')].slice(0,-1).every(l=>l.classList.contains('ord-st')&&!l.getAnimations().length));ok(old,'events already placed stay still (no fade again)');
 await p.waitForTimeout(500);await shot(p,'feel-order-2');
 const wrong=n>3?await p.evaluate(()=>{const b=document.querySelector('[data-ok="3"]');b.click();return document.querySelectorAll('.ord-done li').length}):2;ok(wrong===2,'a wrong pick changes nothing in the list');
 for(let k=2;k<n;k++){await p.click(`[data-ok="${k}"]`);await p.waitForTimeout(450)}
 ok(!!(await p.$('#fun .fun-end')),'finishing still shows the end');ok(!errs.length,'no errors '+errs.join(' '));await ctx.close();
 const r=await open({w:390,h:844,cs:'light',rm:'reduce'});
 await r.p.evaluate(()=>{for(const k of Object.keys(localStorage))if(k.startsWith('lamp-d-order'))localStorage.removeItem(k);openPlay('order')});await r.p.waitForTimeout(900);
 await r.p.click('[data-ok="0"]');ok(await r.p.evaluate(()=>!document.getAnimations().some(x=>x.id==='ofly'||x.id==='oslide')),'reduced motion: no fly or glide');await r.ctx.close()}

console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS');await b.close();process.exit(fails?1:0)})();
