// v74: Verse match hard board (8 pairs), arrow keys in game grids, Connections never puts two groups together when a word fits both
// accuracy: Connections groups 1-20 checked against the BSB, with lists of other words that fit each group
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s89',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s89/${n}.png`})};
const toMemo=async p=>{await p.evaluate(()=>{jTab='memo';setView('journal')});await p.waitForTimeout(700)};
const pairs=(p,deck)=>p.evaluate(async deck=>{const T=[...document.querySelectorAll('.vm-tile')].map(b=>({j:b.dataset.j,r:b.classList.contains('vm-r'),t:b.textContent.replace(/^(Place|Verse): /,'')}));
  const D=await vmDeck(deck);return T.filter(x=>x.r).map(x=>{const d=D.find(d=>d.ref===x.t);const v=T.find(y=>!y.r&&y.t===vmSnip(d.text));return [x.j,v&&v.j]})},deck);
const solve=async(p,deck)=>{const P=await pairs(p,deck);for(const [a,v] of P){await p.click(`.vm-tile[data-j="${a}"]`);await p.click(`.vm-tile[data-j="${v}"]`);await p.waitForTimeout(80)}return P};
// 1. accuracy
// 1. accuracy: Connections groups 1-20
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',seed:()=>{}});
 const C=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8')).conn;
 const WANT=[['Sons of Jacob','Reuben Levi Gad Asher'],['Apostles of Jesus','Andrew Thomas Bartholomew Philip'],['Wrote New Testament letters','Paul Peter James Jude'],['Gospel names','Matthew Mark Luke John'],['Plagues of Egypt','Frogs Gnats Hail Darkness'],["John the Baptist's food and clothing","Camel's hair|Locusts|Wild honey|Leather belt"],['Fruit of the Spirit','Love Joy Peace Patience'],['Armour of God','Breastplate Shield Helmet Sword'],['Fragrant spices and perfumes','Myrrh Aloes Nard Frankincense'],['Mountains','Sinai Carmel Ararat Nebo'],['Rivers','Jordan Nile Euphrates Tigris'],['Kings of Judah','Hezekiah Josiah Uzziah Asa'],['Judges of Israel','Gideon Samson Ehud Othniel'],['Called prophetesses','Deborah Miriam Huldah Anna'],['Old Testament prophets','Isaiah Jeremiah Amos Hosea'],["Women in Matthew's genealogy of Jesus",'Tamar Rahab Ruth Mary'],['Birds in Bible stories','Raven Dove Quail Rooster'],["Paul's travel companions",'Silas Timothy Titus Barnabas'],["Cities that received Paul's letters",'Rome Corinth Ephesus Philippi'],['Churches in Revelation 2 and 3','Smyrna Pergamum Thyatira Laodicea']];
 const same=WANT.every(([t,w],i)=>C[i].t===t&&C[i].w.join(w.includes('|')?'|':' ')===w);ok(same,'groups 1-20 are the ones checked');
 // each fact, in the BSB's own words
 const V=[['GEN.35.23','Reuben'],['GEN.35.26','Gad and Asher'],['MAT.10.3','Bartholomew'],['MAT.10.2','Andrew'],['JUD.1.1','Jude'],['JAS.1.1','James'],['EXO.8.16','gnats'],['EXO.9.23','hail'],['EXO.10.22','darkness'],['MAT.3.4','camel’s hair, with a leather belt'],['MAT.3.4','locusts and wild honey'],['GAL.5.22','love, joy, peace, patience'],['EPH.6.14','breastplate'],['EPH.6.16','shield'],['EPH.6.17','helmet of salvation and the sword'],['JHN.19.39','myrrh and aloes'],['MRK.14.3','nard'],['MAT.2.11','frankincense'],['EXO.19.20','Mount Sinai'],['1KI.18.19','Mount Carmel'],['GEN.8.4','mountains of Ararat'],['DEU.34.1','Mount Nebo'],['DAN.10.4','the Tigris'],['EXO.1.22','Nile'],['2CH.26.1','Uzziah'],['1KI.15.9','Asa became king of Judah'],['JDG.3.9','Othniel'],['JDG.3.15','Ehud'],['JDG.4.4','Deborah, a prophetess'],['EXO.15.20','Miriam the prophetess'],['2KI.22.14','Huldah the prophetess'],['LUK.2.36','a prophetess named Anna'],['NEH.6.14','Noadiah the prophetess'],['MAT.1.3','Tamar'],['MAT.1.5','Rahab'],['MAT.1.5','Ruth'],['MAT.1.16','Mary'],['GEN.8.7','raven'],['GEN.8.8','dove'],['EXO.16.13','quail'],['MAT.26.74','rooster'],['ACT.15.40','Silas'],['GAL.2.1','Barnabas'],['GAL.2.1','Titus'],['REV.2.8','Smyrna'],['REV.2.12','Pergamum'],['REV.2.18','Thyatira'],['REV.3.14','Laodicea'],['REV.2.1','Ephesus'],['REV.3.1','Sardis'],['REV.3.7','Philadelphia']];
 const bad=V.filter(([r,k])=>{const [b,c,v]=r.split('.');return !(BSB(b)[c-1]?.[v-1]||'').includes(k)}).map(x=>x.join(' '));ok(!bad.length,`${V.length} facts read in the BSB `+bad.join(' / '));
 ok(C.slice(0,20).filter(g=>![3,5].includes(C.indexOf(g))).every(g=>Array.isArray(g.x)&&g.x.length),'groups 1-20 list other words that also fit (except Gospel names and John\'s food)');
 // the grid: no word on it fits a second group, on 4000 days
 const r=await p.evaluate(async()=>{const F=await loadFun(),lw=a=>(a||[]).map(w=>w.toLowerCase());let bad=[],seen=new Set();
  for(let d=0;d<4000;d++){const G=cnPick(F.conn,rngFor('conn-'+d));if(G.length!==4)bad.push(d+' has '+G.length);G.forEach(g=>seen.add(g.t));
   for(const a of G)for(const b of G)if(a!==b){const hit=lw(a.w).filter(w=>lw(b.w).includes(w)||lw(b.x).includes(w));if(hit.length)bad.push(d+': '+a.t+' / '+b.t+' '+hit)}}
  const pair=(t1,t2)=>{for(let d=0;d<4000;d++){const T=cnPick(F.conn,rngFor('conn-'+d)).map(g=>g.t);if(T.includes(t1)&&T.includes(t2))return d}return -1};
  return {bad:bad.slice(0,5),n:bad.length,seen:seen.size,all:F.conn.length,ga:pair('Apostles of Jesus','Gospel names'),pl:pair('Plagues of Egypt',"John the Baptist's food and clothing"),ch:pair("Cities that received Paul's letters",'Churches in Revelation 2 and 3'),pp:pair('Called prophetesses','Old Testament prophets')}});
 ok(!r.n,'4000 days: every grid has 4 groups and no word fits two of them '+r.bad.join(' / '));ok(r.seen===r.all,`every group still turns up (${r.seen} of ${r.all})`);
 ok(r.ga<0&&r.pl<0&&r.ch<0&&r.pp<0,'Apostles never meet Gospel names, Plagues never meet John\'s food, Paul\'s cities never meet Revelation\'s churches, prophetesses never meet prophets '+JSON.stringify(r));
 ok(!errs.length,'no errors '+errs.join(' / '));await ctx.close()}
// 2. Verse match hard board at 4 sizes
for(const o of [{t:'phone-light',w:390,h:844,cs:'light'},{t:'phone-dark',w:390,h:844,cs:'dark'},{t:'desk-light',w:1440,h:900,cs:'light'},{t:'desk-dark',w:1440,h:900,cs:'dark'}]){
 const {ctx,p,errs}=await open({...o,seed:()=>{}});await toMemo(p);await p.evaluate(()=>document.querySelector('.vm-card').scrollIntoView({block:'center'}));
 const sz=await p.evaluate(()=>[...document.querySelectorAll('[data-vmn]')].map(b=>[b.textContent,b.getAttribute('aria-pressed'),Math.round(b.getBoundingClientRect().height)]));
 ok(sz.length===2&&sz[0][1]==='true'&&sz[1][1]==='false'&&sz.every(x=>x[2]>=44),o.t+': board size starts on 6 pairs, both buttons 44 px '+JSON.stringify(sz));
 ok(/Six pairs/.test(await txt(p,'.vm-card')),o.t+': card says six pairs');
 if(o.t==='phone-light'||o.t==='desk-dark')await shot(p,o.t+'-1-card');
 await p.click('[data-vmn="8"]');await p.waitForTimeout(400);
 ok(await p.evaluate(()=>document.querySelector('[data-vmn="8"]').getAttribute('aria-pressed')==='true'&&document.activeElement===document.querySelector('[data-vmn="8"]')&&localStorage.getItem('lamp-vm-n')==='8'),o.t+': 8 pairs is picked, kept, and keeps focus');
 ok(/Eight pairs/.test(await txt(p,'.vm-card')),o.t+': card now says eight pairs');
 ok(!(await axe(p,'.vm-card')).length,o.t+': axe clean on the card '+(await axe(p,'.vm-card')).join(' '));
 if(o.t==='phone-dark'||o.t==='desk-light')await shot(p,o.t+'-1-card-hard');
 await p.click('[data-vm="fam"]');await p.waitForSelector('.vm-tile',{timeout:15000});await p.waitForTimeout(500);
 const g=await p.evaluate(()=>({r:document.querySelectorAll('.vm-tile.vm-r').length,v:document.querySelectorAll('.vm-tile.vm-v').length,cols:getComputedStyle(document.querySelector('#vmG')).gridTemplateColumns.split(' ').length,k:document.querySelector('#vm .kicker').textContent,ov:document.documentElement.scrollWidth>innerWidth+1,clip:[...document.querySelectorAll('.vm-tile')].filter(b=>b.scrollHeight>b.clientHeight+2).length,small:[...document.querySelectorAll('.vm-tile')].filter(b=>b.getBoundingClientRect().height<44).length}));
 ok(g.r===8&&g.v===8,o.t+': 8 places and 8 verses');ok(g.cols===(o.w>800?4:2),o.t+': '+g.cols+' columns');ok(/hard/i.test(g.k),o.t+': says hard '+g.k);
 ok(!g.ov&&!g.clip&&!g.small,o.t+': no overflow, no cut-off tile text, tiles at least 44 px '+JSON.stringify(g));
 ok(!(await axe(p,'#vm')).length,o.t+': axe clean on the hard board');
 await shot(p,o.t+'-2-board');
 await solve(p,'fam');await p.waitForSelector('.vm-res',{timeout:5000});await p.waitForTimeout(300);
 ok(/all eight found · hard/i.test(await txt(p,'#vm .kicker')),o.t+': result says all eight found '+await txt(p,'#vm .kicker'));
 ok(await p.evaluate(()=>document.querySelectorAll('.vm-list li').length===8),o.t+': lists all 8 verses');
 const B=await p.evaluate(()=>JSON.parse(localStorage.getItem('lamp-vm')||'{}'));ok(B['fam·8']>0&&!B.fam,o.t+': best kept apart for the hard board '+JSON.stringify(B));
 if(o.t==='phone-light'||o.t==='desk-dark')await shot(p,o.t+'-3-end');
 await p.click('#vmDone');await p.waitForTimeout(600);ok(/best \d/.test(await txt(p,'.vm-c-b')),o.t+': the card shows the hard best');
 await p.click('[data-vmn="6"]');await p.waitForTimeout(300);ok(!/best/.test(await txt(p,'.vm-c-b'))&&/Six pairs/.test(await txt(p,'.vm-card')),o.t+': back on 6 pairs, no best yet');
 ok(!errs.length,o.t+': no errors '+errs.join(' / '));await ctx.close()}
// 3. your own verses: fewer than 8 saved plays all of them, best kept with the normal ones
{const sv={};['JHN.3.16','PSA.23.1','GEN.1.1','PRO.3.5','ROM.8.28'].forEach((k,i)=>sv[k]={ref:['John 3:16','Psalm 23:1','Genesis 1:1','Proverbs 3:5','Romans 8:28'][i],text:'Verse text number '+i+' about something',tr:'BSB',v:1});
 const {ctx,p,errs}=await open({w:390,h:844,cs:'light',seed:()=>{},st:{...ST,saved:sv}});await p.evaluate(()=>localStorage.setItem('lamp-vm-n','8'));await toMemo(p);
 await p.click('[data-vm="mine"]');await p.waitForSelector('.vm-tile');const n=await p.evaluate(()=>document.querySelectorAll('.vm-tile').length);ok(n===10,'5 saved verses: 5 pairs on the 8 setting ('+n+' tiles)');
 ok(!/hard/i.test(await txt(p,'#vm .kicker')),'5 pairs is not called hard');
 const P=await p.evaluate(()=>{const T=[...document.querySelectorAll('.vm-tile')];const S=Object.values(state.saved);return T.filter(b=>b.classList.contains('vm-r')).map(b=>{const ref=b.textContent.replace('Place: ','');const s=S.find(x=>x.ref===ref);return [b.dataset.j,T.find(y=>y.classList.contains('vm-v')&&y.textContent.replace('Verse: ','')===vmSnip(s.text)).dataset.j]})});
 for(const [a,v] of P){await p.click(`.vm-tile[data-j="${a}"]`);await p.click(`.vm-tile[data-j="${v}"]`);await p.waitForTimeout(80)}await p.waitForSelector('.vm-res');
 ok(/all five found/i.test(await txt(p,'#vm .kicker')),'says all five found');const B=await p.evaluate(()=>JSON.parse(localStorage.getItem('lamp-vm')||'{}'));ok(B.mine>0&&!B['mine·8'],'best kept as a normal one '+JSON.stringify(B));
 await p.click('#vmDone');await p.waitForTimeout(500);const cb=await txt(p,'.vm-c-b');ok(/Your verses[ |]+best \d/i.test(cb),'card shows it '+cb);ok(!errs.length,'no errors '+errs.join(' / '));await ctx.close()}
// 4. feel: arrow keys move between tiles (laptop, keyboard)
{const {ctx,p,errs}=await open({w:1440,h:900,cs:'light',seed:()=>{}});await p.evaluate(()=>localStorage.setItem('lamp-vm-n','8'));await toMemo(p);
 await p.click('[data-vm="jes"]');await p.waitForSelector('.vm-tile');await p.waitForTimeout(400);
 const pos=()=>p.evaluate(()=>{const e=document.activeElement,r=e.getBoundingClientRect();return {j:e.dataset.j,x:Math.round(r.left),y:Math.round(r.top)}});
 await p.focus('.vm-tile[data-j="0"]');const a=await pos();await p.keyboard.press('ArrowRight');const b2=await pos();ok(b2.j==='1'&&b2.y===a.y&&b2.x>a.x,'ArrowRight goes to the next tile');
 await p.keyboard.press('ArrowDown');const c=await pos();ok(c.y>b2.y&&Math.abs(c.x-b2.x)<5,'ArrowDown goes to the tile below '+JSON.stringify([b2,c]));
 await p.keyboard.press('ArrowUp');ok((await pos()).j==='1','ArrowUp comes back');await p.keyboard.press('ArrowLeft');ok((await pos()).j==='0','ArrowLeft goes back');
 await p.keyboard.press('End');ok((await pos()).j==='15','End goes to the last tile');await p.keyboard.press('Home');ok((await pos()).j==='0','Home goes to the first tile');
 await p.keyboard.press('Enter');ok(await p.$eval('.vm-tile[data-j="0"]',e=>e.getAttribute('aria-pressed'))==='true','Enter picks the tile');
 await p.keyboard.press('Enter');ok(await p.$eval('.vm-tile[data-j="0"]',e=>e.getAttribute('aria-pressed'))==='false','Enter again lets it go');
 // matched tiles are skipped
 const P=await pairs(p,'jes');for(const [x,v] of P.slice(0,2)){await p.click(`.vm-tile[data-j="${x}"]`);await p.click(`.vm-tile[data-j="${v}"]`);await p.waitForTimeout(100)}await p.waitForTimeout(200);
 const gone=P.slice(0,2).flat();const first=await p.evaluate(g=>[...document.querySelectorAll('.vm-tile')].find(b=>!g.includes(b.dataset.j)).dataset.j,gone);
 await p.focus(`.vm-tile[data-j="${first}"]`);const seen=[];for(let i=0;i<14;i++){await p.keyboard.press('ArrowRight');seen.push((await pos()).j)}ok(!seen.some(j=>gone.includes(j)),'arrows skip matched tiles '+seen.join(','));
 ok(!errs.length,'no errors '+errs.join(' / '));await ctx.close()}
// 5. feel: Connections by keyboard keeps focus on the tile
{const {ctx,p,errs}=await open({w:1440,h:900,cs:'dark',seed:()=>{}});await p.evaluate(()=>openPlay('conn'));await p.waitForSelector('.cn-t');await p.waitForTimeout(400);
 const W=await p.evaluate(()=>[...document.querySelectorAll('.cn-t')].map(b=>b.dataset.cw));
 await p.focus('.cn-t');await p.keyboard.press('Enter');let f=await p.evaluate(()=>[document.activeElement.dataset.cw,document.activeElement.getAttribute('aria-pressed')]);ok(f[0]===W[0]&&f[1]==='true','Enter picks a word and focus stays on it '+f);
 await p.keyboard.press('ArrowRight');await p.keyboard.press('ArrowDown');f=await p.evaluate(()=>document.activeElement.dataset.cw);ok(f===W[5],'Right then Down lands on the 6th word '+f);
 await p.keyboard.press('Space');ok(await p.evaluate(()=>document.activeElement.getAttribute('aria-pressed')==='true'),'Space picks it too');
 // solve one group by keyboard
 const g=await p.evaluate(async()=>{const F=await loadFun();const G=cnPick(F.conn,rngFor('conn-'+funDay()));return G[0].w});
 await p.click('#cnClear');ok(await p.evaluate(()=>document.activeElement.classList.contains('cn-t')),'after Clear, focus goes to the first word');
 for(const w of g){await p.focus(`.cn-t[data-cw="${w}"]`);await p.keyboard.press('Enter')}await p.focus('#cnGo');await p.keyboard.press('Enter');await p.waitForTimeout(300);
 ok(await p.evaluate(()=>document.querySelectorAll('.cn-g').length===1&&document.activeElement.classList.contains('cn-t')),'a found group shows and focus goes back to the words');
 const sig=await p.evaluate(()=>dGet('conn')?.sig||'');ok(sig.split('|').length===4,'the saved game remembers which groups it had');
 ok(!(await axe(p,'#fun')).length,'Connections: axe clean');await shot(p,'desk-dark-4-conn');
 ok(!errs.length,'no errors '+errs.join(' / '));await ctx.close()}
console.log(log.join('\n'));console.log(fails?`${fails} FAIL`:'ALL PASS');await b.close();process.exit(fails?1:0)})();
