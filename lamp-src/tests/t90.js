// v75: Praise God with you on answered prayers, keyboard reach for tap-to-light in Side by side
// accuracy: Connections groups 21-40 checked against the BSB, with lists of other words that fit each group
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s90',{recursive:true});
const NOW='2026-11-23T07:00:00+02:00';
const BSB=c=>JSON.parse(fs.readFileSync(`${__dirname}/../../lamp/bib/BSB/${c}.json`,'utf8'));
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s90/${n}.png`})};
const rd=async(p,b,c)=>{await p.evaluate(([b,c])=>openPassage(passFor(b,c)),[b,c]);await p.waitForTimeout(2000)};
const openSb=async(p,i)=>{await p.evaluate(i=>document.querySelectorAll('.gpar [data-gps]')[i].click(),i);await p.waitForTimeout(1600)};
const SEED=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now,pr:{m1:{t:'A new job after six months of looking, and peace while we wait for the answer from the company.',at:'2026-11-01T08:00:00Z',ans:'2026-11-21T08:00:00.000Z',an:'I start in January!'},m2:{t:'Gran is in hospital',at:'2026-11-21T08:00:00Z'}}});
  S.set('gm/u_a',{joined:'2026-01-02',seen:now,praying:{'u_me:m1':true},pz:{'u_me:m1':'2026-11-22T09:00:00.000Z'},pr:{a1:{t:'Wisdom for a big decision about moving to Durban',at:'2026-11-10T08:00:00Z',ans:'2026-11-22T10:00:00.000Z',an:'The offer came with a later start date.'},a2:{t:'Safe travels this weekend',at:'2026-11-22T08:00:00Z'}}});
  S.set('gm/u_b',{joined:'2026-01-03',seen:now,praying:{'u_me:m1':true},pr:{b1:{t:'Healing for my back',at:'2026-11-15T08:00:00Z',anon:true,ans:'2026-11-23T03:00:00.000Z'}}});
  S.set('gm/u_c',{joined:'2026-01-04',seen:now,pz:{'u_a:a1':'2026-11-22T11:00:00.000Z'}})};
const wall=async p=>{await p.evaluate(()=>{G.sub="prayer";setView("group")});await p.waitForTimeout(1300)};
const cz=p=>txt(p,'#czCard');
// 0. accuracy: the verse quoted, Connections 21-40 facts, x lists
{const nz=s=>s.replace(/[’']/g,"'");ok(nz(BSB('PSA')[33][2])==="Magnify the LORD with me; let us exalt His name together.",'Psalm 34:3 quoted exactly');
 const C=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8')).conn;
 const W={20:['Books of Moses','Genesis Exodus Leviticus Numbers'],21:['Books of poetry and wisdom','Job Psalms Proverbs Ecclesiastes'],22:['Minor prophets','Jonah Micah Joel Malachi'],23:['Musical instruments','Harp Lyre Cymbals Tambourine'],24:['In the tabernacle','Lampstand Altar Table Ark'],25:["Jesus said 'I am the...'",'Bread Light Gate Vine'],26:['Titles of Jesus','Messiah Immanuel Christ Rabbi'],27:['Wives of the patriarchs','Sarah Rebekah Leah Rachel'],28:['In the Garden of Eden','Serpent|Fig leaves|Cherubim|Sword of flame'],29:["Groups in Jesus' day",'Pharisees Sadducees Scribes Herodians'],30:['Roman officials in the New Testament','Pilate Felix Festus Gallio'],31:['Philistine cities','Gaza Gath Ekron Ashdod'],32:['Kings in the book of Daniel','Nebuchadnezzar Belshazzar Darius Cyrus'],33:['New names given in Daniel 1','Belteshazzar Shadrach Meshach Abednego'],34:['Brought back to life',"Lazarus|Tabitha|Eutychus|Widow's son"],35:['Places by the Sea of Galilee','Capernaum Bethsaida Tiberias Gennesaret'],36:['Jewish feasts','Passover Pentecost Purim Tabernacles'],37:['Animals for sacrifice','Lamb Ram Goat Bull'],38:['Stops on the way out of Egypt','Red Sea|Marah|Elim|Kadesh'],39:['Linked to Jericho','Zacchaeus Bartimaeus Joshua Elisha']};
 const same=Object.entries(W).every(([i,[t,w]])=>C[i].t===t&&C[i].w.join('|')===w.split(/[| ]/.test(w)&&w.includes('|')?'|':' ').join('|'));ok(same,'Connections 21-40 titles and words as checked');
 // [ref, words that must be in that verse] for every word on groups 21-40 (the BSB is the check)
 const V=[['EXO.25.10','ark'],['EXO.25.23','table'],['EXO.25.31','lampstand'],['EXO.27.1','altar'],['PSA.150.3','harp'],['PSA.150.3','lyre'],['PSA.150.4','tambourine'],['PSA.150.5','cymbals'],['JHN.6.35','I am the bread'],['JHN.8.12','I am the light'],['JHN.10.9','I am the gate'],['JHN.15.5','I am the vine'],['JHN.1.41','Messiah'],['JHN.1.41','Christ'],['MAT.1.23','Immanuel'],['JHN.1.38','Rabbi'],['GEN.17.15','Sarah'],['GEN.24.15','Rebekah'],['GEN.29.16','Leah'],['GEN.29.16','Rachel'],['GEN.3.1','serpent'],['GEN.3.7','fig leaves'],['GEN.3.24','cherubim'],['GEN.3.24','sword of flame'],['MRK.3.6','Pharisees'],['MRK.3.6','Herodians'],['MAT.22.23','Sadducees'],['MRK.12.28','scribes'],['ACT.18.12','Gallio'],['ACT.24.27','Felix'],['ACT.24.27','Festus'],['1SA.6.17','Ashdod, Gaza, Ashkelon, Gath, and Ekron'],['DAN.1.7','Belteshazzar'],['DAN.1.7','Shadrach'],['DAN.1.7','Meshach'],['DAN.1.7','Abednego'],['DAN.1.21','Cyrus'],['DAN.5.1','Belshazzar'],['DAN.6.1','Darius'],['ACT.9.40','Tabitha, get up'],['ACT.20.9','Eutychus'],['LUK.7.12','widow'],['LUK.7.15','sat up'],['MAT.4.13','Capernaum, which is by the sea'],['MRK.6.45','Bethsaida'],['JHN.6.23','Tiberias'],['MAT.14.34','Gennesaret'],['EST.9.26','Purim'],['LEV.23.34','Feast of Tabernacles'],['ACT.2.1','Pentecost'],['LEV.23.5','Passover'],['LEV.9.2','young bull'],['LEV.9.2','ram'],['LEV.5.6','lamb or goat'],['EXO.15.4','Red Sea'],['EXO.15.23','Marah'],['EXO.15.27','Elim'],['NUM.20.1','Kadesh'],['LUK.19.1','Jericho'],['LUK.19.2','Zacchaeus'],['MRK.10.46','Bartimaeus'],['MRK.10.46','Jericho'],['JOS.6.2','Joshua'],['2KI.2.18','Elisha, who was staying in Jericho'],['LEV.1.14','turtledove or a young pigeon'],['EXO.30.18','bronze basin'],['JOS.2.1','Rahab'],['EXO.19.2','Rephidim']];
 const bad=V.filter(([r,k])=>{const [b,c,v]=r.split('.');return !(BSB(b)[c-1]?.[v-1]||'').includes(k)}).map(x=>x.join(' '));ok(!bad.length,`${V.length} facts read in the BSB `+bad.join(' / '));
 ok(C.slice(20,40).filter((g,i)=>![32,33].includes(i+20)).every(g=>Array.isArray(g.x)&&g.x.length),'groups 21-40 list other words that also fit (except the Daniel names)');
 ok(C.every(g=>!/Flaming sword/.test(g.w.join())),"Eden's word is the BSB's 'sword of flame'")}
// 1. Connections over 4000 days with the new lists
{const {ctx,p,errs}=await open({w:1440,h:900,cs:'light'});
 const r=await p.evaluate(async()=>{const F=await loadFun(),lw=a=>(a||[]).map(w=>w.toLowerCase());let bad=[],seen=new Set();
  for(let d=0;d<4000;d++){const G=cnPick(F.conn,rngFor('conn-'+d));if(G.length!==4)bad.push(d+' has '+G.length);G.forEach(g=>seen.add(g.t));
   for(const a of G)for(const b of G)if(a!==b){const hit=lw(a.w).filter(w=>lw(b.w).includes(w)||lw(b.x).includes(w));if(hit.length)bad.push(d+': '+a.t+' / '+b.t+' '+hit)}}
  const pair=(t1,t2)=>{for(let d=0;d<4000;d++){const T=cnPick(F.conn,rngFor('conn-'+d)).map(g=>g.t);if(T.includes(t1)&&T.includes(t2))return d}return -1};
  return {bad:bad.slice(0,5),n:bad.length,seen:seen.size,all:F.conn.length,a:pair('Animals for sacrifice','Birds in Bible stories'),b:pair('Animals for sacrifice','Titles of Jesus'),c:pair('Linked to Jericho',"Women in Matthew's genealogy of Jesus"),d:pair('In the tabernacle','The Last Supper'),e:pair('Stops on the way out of Egypt','Mountains'),f:pair('In the Garden of Eden','Armour of God'),g:pair('Minor prophets','Old Testament prophets')}});
 ok(!r.n,'4000 days: every grid has 4 groups and no word fits two of them '+r.bad.join(' / '));ok(r.seen===r.all,`every group still turns up (${r.seen} of ${r.all})`);
 ok([r.a,r.b,r.c,r.d,r.e,r.f,r.g].every(x=>x<0),'Dove, Lamb, Rahab, Basin, Sinai, Sword and Amos never sit on a grid with a second group they fit '+JSON.stringify(r));
 ok(!errs.length,'no errors '+errs.join(' / '));await ctx.close()}
// 2. Praise God on the wall, 4 sizes
for(const [w,h,cs] of [[390,844,'light'],[1440,900,'dark'],[390,844,'dark'],[1440,900,'light']]){const dev=w<800?'phone':'desk',tag=dev+'-'+cs;
 const {ctx,p,errs}=await open({w,h,cs,rm:'no-preference'});await wall(p);
 const cards=await p.evaluate(()=>[...document.querySelectorAll('#prList .prcard')].map(c=>({t:c.querySelector('p').textContent.slice(0,20),pz:c.querySelector('[data-praise]')?.dataset.praise||'',pray:!!c.querySelector('[data-pray]'),n:c.querySelector('.prz-n')?.textContent||'',lbl:c.querySelector('[data-praise]')?.textContent||''})));
 const g=t=>cards.find(c=>c.t.startsWith(t))||{};
 ok(g('Safe travels').pray&&!g('Safe travels').pz,tag+' open requests keep I\'ll pray, no praise button');
 ok(g('Wisdom').pz==='u_a:a1'&&!g('Wisdom').pray&&/^🙌 Praise God · 1$/.test(g('Wisdom').lbl),tag+' an answered request of someone else: Praise God · 1 '+JSON.stringify(g('Wisdom')));
 ok(g('Healing').pz==='u_b:b1',tag+' name-hidden answered request can be praised too');
 ok(!g('A new job').pz&&/2 people prayed · 🙌 1 praised God with you/.test(g('A new job').n),tag+' my own answered request shows who prayed and praised '+JSON.stringify(g('A new job')));
 const bt=await p.evaluate(()=>{const b=document.querySelector('[data-praise="u_a:a1"]');b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return {h:r.height,in:r.right<=innerWidth}});ok(bt.h>=(w<800?44:30)&&bt.in,tag+' button size '+JSON.stringify(bt));
 await p.waitForTimeout(300);let ax=await axe(p,'#prList');ok(!ax.length,tag+' axe wall '+ax);
 if(w<800)await p.tap('[data-praise="u_a:a1"]');else{await p.focus('[data-praise="u_a:a1"]');await p.keyboard.press('Enter')}await p.waitForTimeout(500);
 let st=await store(p,'gm/u_me');const s1=await p.evaluate(()=>{const b=document.querySelector('[data-praise="u_a:a1"]');return {t:b.textContent,pr:b.getAttribute('aria-pressed'),f:document.activeElement===b,toast:document.querySelector('#toast')?.textContent||''}});
 ok(typeof st.pz?.['u_a:a1']==='string'&&s1.t==='🙌 Praised God · 2'&&s1.pr==='true',tag+' praising saves the time and counts 2 '+JSON.stringify(s1));
 ok(w<800||s1.f,tag+' keyboard focus stays on the button');ok(/Praise God! Sarah will see it on Today/.test(s1.toast),tag+' toast names who will see it: '+s1.toast);
 await shot(p,tag+'-1-wall');
 await p.evaluate(()=>document.querySelector('[data-praise="u_b:b1"]').click());await p.waitForTimeout(400);ok(/They'll see it on Today/.test(await txt(p,'#toast')),tag+' name-hidden: the toast does not name them');
 // a repaint keeps it, and undo clears it
 await p.evaluate(()=>paintPrayer());ok(await p.evaluate(()=>document.querySelector('[data-praise="u_a:a1"]').classList.contains('on')),tag+' stays on after a repaint');
 await p.evaluate(()=>document.querySelector('[data-praise="u_a:a1"]').click());await p.waitForTimeout(400);st=await store(p,'gm/u_me');
 ok(st.pz?.['u_a:a1']==null&&(await txt(p,'[data-praise="u_a:a1"]'))==='🙌 Praise God · 1',tag+' tap again undoes it');
 ok(!errs.length,tag+' no errors '+errs.join(' / '));await ctx.close()}
// 3. Today: the person who asked sees who praised God with them
for(const [w,h,cs] of [[390,844,'light'],[1440,900,'dark']]){const dev=w<800?'phone':'desk',tag=dev+'-'+cs;
 const {ctx,p,errs}=await open({w,h,cs});await p.evaluate(()=>document.querySelector('#czCard')?.scrollIntoView({block:'center'}));await p.waitForTimeout(400);let t=await cz(p);
 ok(/Sarah praised God with you/i.test(t)&&/Praised God with you/.test(t)&&/For: A new job after six months/.test(t)&&/Magnify the LORD with me; let us exalt His name together/.test(t)&&/Psalm 34:3 · from Sarah/.test(t),tag+' Today card: '+t.slice(0,200));
 ok(/Hide this/.test(await p.getAttribute('#czX','aria-label')),tag+' the X says what it hides');
 const ax=await axe(p,'#czCard');ok(!ax.length,tag+' axe Today card '+ax);await shot(p,tag+'-2-today');
 await p.click('#czX');await p.waitForTimeout(600);ok(!(await p.$('#czCard')),tag+' hidden with the X');
 ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('lamp-cz-x'))['pz:u_a:m1']==='2026-11-22T09:00:00.000Z'),tag+' hiding remembers that praise');
 await p.reload();await p.waitForTimeout(2000);ok(!(await p.$('#czCard')),tag+' still hidden after a reload');
 // praising again later brings it back
 await p.evaluate(()=>{window.__mock.store.set('gm/u_a',{...G.people.u_a,pz:{'u_me:m1':new Date().toISOString()}});G.people.u_a.pz={'u_me:m1':new Date().toISOString()};paintCz()});await p.waitForTimeout(300);ok(/praised God with you/.test(await cz(p)),tag+' a new praise shows again');
 // moved back to still praying: no card
 await p.evaluate(()=>{G.people[myKey()].pr.m1.ans=null;paintCz()});await p.waitForTimeout(300);ok(!(await p.$('#czCard')),tag+' not shown once the request is open again');
 ok(!errs.length,tag+' no errors '+errs.join(' / '));await ctx.close()}
// mixed with a cheer: the heading stays 'cheered you on', every item listed
{const SEED2=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now,pr:{m1:{t:'A new job',at:'2026-11-01T08:00:00Z',ans:true}}});
  S.set('gm/u_a',{joined:'2026-01-02',seen:now,pz:{'u_me:m1':'2026-11-22T09:00:00.000Z'}});S.set('gm/u_b',{joined:'2026-01-03',seen:now,cz:{u_me:{k:0,at:'2026-11-22T10:00:00.000Z'}}})};
 const {ctx,p,errs}=await open({w:390,h:844,cs:'light',seed:SEED2});const t=await cz(p);
 ok(/2 people cheered you on/.test(t)&&/Keep going!/.test(t)&&/Praised God with you/.test(t)&&/For: A new job/.test(t),'mixed cheer and praise: '+t.slice(0,160));ok(!errs.length,'no errors '+errs.join(' / '));await ctx.close()}
// 4. Side by side by keyboard (Acts 9)
for(const [w,h,cs] of [[1440,900,'dark'],[1440,900,'light']]){const tag='desk-'+cs;
 const {ctx,p,errs}=await open({w,h,cs,rm:'no-preference'});await rd(p,'ACT',9);await openSb(p,0);
 const r0=await p.evaluate(()=>[...document.querySelectorAll('#sbsC [data-sbc]')].map(c=>[...c.querySelectorAll('mark.sbw')].filter(m=>m.tabIndex===0).length));
 ok(r0.length===3&&r0.every(n=>n===1),tag+' one marked word per passage is in the Tab order '+r0);
 ok(await p.evaluate(()=>[...document.querySelectorAll('#sbsC mark.sbw')].every(m=>m.getAttribute('role')==='button'&&m.getAttribute('aria-pressed')==='false')),tag+' marked words are toggle buttons');
 ok(await p.evaluate(()=>getComputedStyle(document.querySelector('.sbs-kb')).display!=='none'),tag+' the note mentions the arrow keys on a laptop');
 await p.focus('#sbsC');await p.keyboard.press('Tab');let f=await p.evaluate(()=>({sw:document.activeElement.dataset?.sw,c:document.activeElement.closest?.('[data-sbc]')?.dataset.sbc}));ok(f.sw&&f.c==='0',tag+' Tab lands on the first marked word '+JSON.stringify(f));
 const first=f.sw;await p.keyboard.press('ArrowRight');await p.keyboard.press('ArrowRight');f=await p.evaluate(()=>({sw:document.activeElement.dataset?.sw,i:[...document.querySelectorAll('#sbsC [data-sbc="0"] mark.sbw')].indexOf(document.activeElement),ti:document.activeElement.tabIndex,old:[...document.querySelectorAll('#sbsC [data-sbc="0"] mark.sbw')].filter(m=>m.tabIndex===0).length}));
 ok(f.i===2&&f.ti===0&&f.old===1,tag+' arrows move one word at a time and the Tab stop moves with them '+JSON.stringify(f));
 await p.keyboard.press('Enter');await p.waitForTimeout(400);let L=await p.evaluate(()=>{const l=[...document.querySelectorAll('#sbsC mark.sbw.lit')];return {n:l.length,cols:new Set(l.map(m=>m.closest('[data-sbc]').dataset.sbc)).size,pr:l.every(m=>m.getAttribute('aria-pressed')==='true'),live:document.querySelector('#sbsLive').textContent}});
 ok(L.n>=3&&L.cols>=2&&L.pr&&/is in/.test(L.live),tag+' Enter lights the word everywhere '+JSON.stringify(L));
 await shot(p,tag+'-3-sbs-keys');
 await p.keyboard.press(' ');await p.waitForTimeout(300);ok(await p.evaluate(()=>!document.querySelector('#sbsC mark.sbw.lit')&&document.querySelector('#sbsLive').textContent===''),tag+' Space turns it off');
 await p.keyboard.press('Home');ok(await p.evaluate(f=>document.activeElement.dataset.sw===f,first),tag+' Home goes back to the first word');
 await p.keyboard.press('End');ok(await p.evaluate(()=>{const m=[...document.querySelectorAll('#sbsC [data-sbc="0"] mark.sbw')];return document.activeElement===m[m.length-1]}),tag+' End goes to the last word');
 const ax=await axe(p,'#sbs');ok(!ax.length,tag+' axe Side by side '+ax);
 // marks off: nothing left in the Tab order
 await p.click('#sbsM');await p.waitForTimeout(300);ok(await p.evaluate(()=>!document.querySelector('#sbsC mark.sbw')),tag+' marks off: no word buttons');
 ok(!errs.length,tag+' no errors '+errs.join(' / '));await ctx.close()}
// phone: the keyboard note is hidden, taps still light
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',rm:'no-preference'});await rd(p,'ACT',9);await openSb(p,0);
 ok(await p.evaluate(()=>getComputedStyle(document.querySelector('.sbs-kb')).display==='none'),'phone: no keyboard note');
 const pick=await p.evaluate(()=>{const m=document.querySelector('#sbsC [data-sbc="0"] mark.sbw');m.scrollIntoView({block:'center'});return m.dataset.sw});await p.tap(`#sbsC [data-sbc="0"] mark.sbw[data-sw="${pick}"]`);await p.waitForTimeout(400);
 ok(await p.evaluate(()=>document.querySelectorAll('#sbsC mark.sbw.lit').length>0),'phone: a tap still lights the word');await shot(p,'phone-light-4-sbs');
 ok(!errs.length,'no errors '+errs.join(' / '));await ctx.close()}
console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS');await b.close();process.exit(fails?1:0)})();
