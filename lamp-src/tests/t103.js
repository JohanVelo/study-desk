const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
fs.mkdirSync(__dirname+'/s103',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s103/${n}.png`})};
const n=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'");
const XMS=[["GAL.4.4","Galatians 4:4–7","fully come"],["1JN.1.1","1 John 1:1–4","touched with our own hands"],["MAT.2.13","Matthew 2:13–18","flee to egypt"],["LUK.2.22","Luke 2:22–35","my eyes have seen your salvation"],["LUK.2.36","Luke 2:36–40","filled with wisdom"],["PSA.90.1","Psalm 90:1–12","number our days"],["LUK.2.21","Luke 2:21","he was named jesus"],["HEB.1.1","Hebrews 1:1–4","spoken to us by his son"],["COL.1.15","Colossians 1:15–20","image of the invisible god"],["2CO.8.9","2 Corinthians 8:9","though he was rich, yet for your sakes he became poor"],["ISA.60.1","Isaiah 60:1–6","nations will come to your light"],["MAT.2.1","Matthew 2:1–12","gold and frankincense and myrrh"]];
const range=(ref,lbl)=>{const [b,c,v]=ref.split('.');const m=/(\d+):(\d+)(?:–(\d+))?$/.exec(lbl);const ch=BSB(b)[+c-1];return {ok:m&&+m[1]===+c&&+m[2]===+v&&!!ch[(+(m[3]||m[2]))-1],t:n(ch.slice(+v-1,+(m[3]||m[2])).join(' '))}};
// 1. accuracy: the 12 readings and the 89 word questions
{const lamp=fs.readFileSync(__dirname+'/../lamp/lamp.html','utf8');const X=JSON.parse('['+/const XMS=\[([\s\S]*?)\]\];/.exec(lamp)[1]+']]');
 ok(X.length===12&&X.every((x,i)=>x[0]===XMS[i][0]&&x[1]===XMS[i][1]),'12 readings in order');
 for(const [ref,lbl,key] of XMS){const r=range(ref,lbl);ok(r.ok&&r.t.includes(key),`${lbl}: in range and says "${key}"`)}
 ok(n(BSB('LUK')[1][20]).includes('when the eight days'),'Luke 2:21: the eighth day (1 January note hedged)');
 const Q=BANK.q.filter(x=>x.c==='words');const bad=[];for(const x of Q){const [bk,c,v]=x.ref.split('.');if(!(BSB(bk)[c-1]||[])[v-1])bad.push(x.ref)}
 ok(Q.length===89&&!bad.length,'words: all 89 refs are real BSB verses '+bad);
 ok(n(BSB('JER')[30][32]).includes('inscribe it on their hearts')&&/inscribe/.test(Q[64].q),'Jeremiah 31:33: "inscribe", as the BSB says');
 ok(n(BSB('1PE')[1][8]).includes("a people for god's own possession")&&Q[71].f.includes("a people for God's own possession"),'1 Peter 2:9 wording');
 ok(n(BSB('PHP')[3][10]).includes('content regardless of my circumstances')&&Q[49].f.includes('regardless of his circumstances'),'Philippians 4:11 wording');
 ok(n(BSB('1PE')[4][5]).includes("humble yourselves, therefore, under god's mighty hand")&&n(BSB('2TH')[2][11]).includes('working quietly to earn their own living')&&n(BSB('2CO')[4][16]).includes('the old has passed away')&&n(BSB('1JN')[3][17]).includes('there is no fear in love')&&n(BSB('MAL')[3][1]).includes('leap like calves from the stall'),'new explanations quote their verses');
 ok(Q.every(x=>x.f&&x.f.length>8),'every word question now has an explanation');
 ok(JSON.stringify(BANK)===JSON.stringify(JSON.parse(BANK2)),'source and deployed banks are the same')}

const toToday=async p=>{await p.evaluate(()=>setView('today'));await p.waitForTimeout(900)};
// 2. the Today card on 29 December, 4 sizes
for(const [w,h,cs,rm] of [[390,844,'light','no-preference'],[390,844,'dark'],[1440,900,'light'],[1440,900,'dark','no-preference']]){const tag=`${w}-${cs}`,dev=w<800?'phone':'desk';
 const {ctx,p,errs}=await open({w,h,cs,rm,now:'2026-12-29T19:00:00+02:00'});await toToday(p);
 ok(await p.locator('#xmsCard').count()===1&&await p.locator('#advCard').count()===0,tag+' the Christmas card shows (Advent is over)');
 ok(/Christmas · 29 Dec/i.test(await txt(p,'#xmsCard .kicker'))&&/Simeon holds the Child/.test(await txt(p,'#xmsH')),tag+' 29 December: Simeon '+await txt(p,'#xmsCard .kicker'));
 ok(await p.evaluate(()=>document.querySelector('#xmsCard .xms-s').getAttribute('aria-label').includes('0 of 12')),tag+' the star has no rays lit yet');
 const hs=await p.evaluate(()=>[...document.querySelectorAll('#xmsCard .btn')].map(b=>Math.round(b.getBoundingClientRect().height)));ok(hs.length===3&&hs.every(x=>x>=44),tag+' three 44 px buttons '+hs);
 await p.evaluate(()=>document.querySelector('#xmsCard').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-1-card`);
 const ax=await axe(p,'#xmsCard');ok(!ax.length,tag+' axe: card '+ax);
 await p.click('#xmsCard [data-xmk]');await p.waitForTimeout(250);
 ok(await p.evaluate(()=>{const b=document.querySelector('#xmsCard [data-xmk]');return b.getAttribute('aria-pressed')==='true'&&b.classList.contains('ck-new')&&document.activeElement===b}),tag+' marked as read: pressed, the tick draws, focus stays');
 ok(await p.evaluate(()=>document.querySelector('#xmsCard .xms-s').getAttribute('aria-label').includes('1 of 12')&&document.querySelectorAll('#xmsCard .xms-r.on').length===1),tag+' the star gains a ray');
 if(rm)ok(await p.evaluate(()=>document.querySelector('#xmsCard .xms-r.just')?.getAnimations().length>0&&document.querySelector('#xmsCard .adv-ck svg path')?.getAnimations().length>0),tag+' the ray and the tick animate');
 ok(await p.evaluate(()=>!!JSON.parse(localStorage.getItem('lamp-state-v1')).settings.tp.xms2026.d[3]),tag+' saved with the synced reading plans (xms2026)');
 ok(/Readings · 1 of 12/.test(await txt(p,'#xmsCard')),tag+' "Readings · 1 of 12"');
 await p.waitForTimeout(700);await shot(p,`${dev}-${cs}-2-card-read`);
 // the sheet
 await p.click('#xmsCard [data-xms]');await p.waitForTimeout(700);
 ok(/Twelve readings from Christmas to Epiphany/.test(await txt(p,'.xms'))&&/1 of 12 read/i.test(await txt(p,'.xms .kick')),tag+' sheet opens');
 const doors=await p.evaluate(()=>[...document.querySelectorAll('.xms [data-xmd]')].map(b=>(b.getAttribute('aria-disabled')?'x':'o')+(b.classList.contains('dn')?'d':'')).join(','));ok(doors==='o,o,o,od,x,x,x,x,x,x,x,x',tag+' doors open up to today, today\'s read '+doors);
 const dh=await p.evaluate(()=>Math.min(...[...document.querySelectorAll('.xms [data-xmd]')].map(b=>b.getBoundingClientRect().height)));ok(dh>=44,tag+' doors 44 px+ '+dh);
 ok(/Tuesday 29 December, Luke 2:22–35, read/.test(await p.evaluate(()=>document.querySelector('.xms [data-xmd="3"]').textContent)),tag+' screen readers hear the date, passage and read');
 await shot(p,`${dev}-${cs}-3-sheet`);
 const axs=await axe(p,'.xms');ok(!axs.length,tag+' axe: sheet '+axs);
 await p.click('.xms [data-xmd="5"]',{force:true});await p.waitForTimeout(400);ok(/opens on Thursday 31 December/.test(await txt(p,'.toast')),tag+' a later reading says when it opens');
 await p.click('.xms [data-xmd="0"]');await p.waitForTimeout(400);ok(/Galatians 4:4–7/.test(await txt(p,'.xms .adv-pick'))&&await p.evaluate(()=>document.activeElement?.dataset.xmd==='0'),tag+' picking 26 Dec shows Galatians, focus stays');
 await p.click('.xms .adv-pick [data-xmk]');await p.waitForTimeout(300);ok(/2 of 12 read/i.test(await txt(p,'.xms .kick'))&&await p.evaluate(()=>document.querySelectorAll('.xms .xms-r.on').length===2),tag+' marking it in the sheet: 2 of 12');
 await p.click('.xms .adv-pick [data-xmr]');await p.waitForTimeout(1500);ok(await p.evaluate(()=>!!document.querySelector('.reader')&&/Galatians 4/.test(document.querySelector('.reader').innerText)),tag+' Read it opens Galatians 4');
 ok(!errs.length,tag+' no page errors '+errs.join(' | '));await ctx.close()}

// 3. New Year's Day, Epiphany, and the edges
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',now:'2027-01-01T08:00:00+02:00'});await toToday(p);
 ok(/New Year's Day/i.test(await txt(p,'#xmsCard .kicker'))&&/named Jesus/.test(await txt(p,'#xmsH')),'1 January: New Year\'s Day, His naming');
 await p.click('#xmsCard [data-xms]');await p.waitForTimeout(600);ok(/many churches remember it on 1 January/.test(await txt(p,'.xms')),'the naming note is hedged');
 ok(await p.evaluate(()=>document.querySelector('.xms [data-xmd="6"]').classList.contains('now')),'today\'s door is outlined');ok(!errs.length,'1 Jan: no page errors');await ctx.close()}
{const all={};for(let i=0;i<12;i++)all[i]='2027-01-06T08:00:00Z';const st={...ST,settings:{...ST.settings,tp:{xms2026:{d:all}}}};
 const {ctx,p,errs}=await open({w:1440,h:900,cs:'dark',now:'2027-01-06T08:00:00+02:00',st});await toToday(p);
 ok(/Epiphany · 6 January/i.test(await txt(p,'#xmsCard .kicker'))&&/Magi follow His star/.test(await txt(p,'#xmsH')),'6 January: Epiphany, the Magi');
 ok(await p.evaluate(()=>document.querySelector('#xmsCard .xms-s').classList.contains('all')&&document.querySelectorAll('#xmsCard .xms-r.on').length===12),'all 12 read: the whole star shines');
 await p.evaluate(()=>document.querySelector('#xmsCard').scrollIntoView({block:'center'}));await shot(p,'desk-dark-4-epiphany-all');ok(!errs.length,'6 Jan: no page errors');await ctx.close()}
for(const [d,adv] of [['2026-12-25T09:00:00+02:00',1],['2027-01-07T09:00:00+02:00',0],['2026-12-20T09:00:00+02:00',1]]){const {ctx,p}=await open({w:390,h:844,cs:'light',now:d});await toToday(p);
 ok(await p.locator('#xmsCard').count()===0&&await p.locator('#advCard').count()===adv,`${d.slice(0,10)}: no Christmas card${adv?' (Advent card instead)':''}`);await ctx.close()}

// 4. feel: the Advent tick draws too, and not at all with reduced motion
for(const rm of ['no-preference','reduce']){const {ctx,p}=await open({w:390,h:844,cs:'light',rm,now:'2026-12-14T19:00:00+02:00'});await toToday(p);
 await p.click('#advCard [data-advk]');await p.waitForTimeout(150);
 const r=await p.evaluate(()=>{const b=document.querySelector('#advCard [data-advk]');return [b.classList.contains('ck-new'),b.querySelector('svg path')?.getAnimations().length||0]});
 ok(r[0]&&(rm==='reduce'?r[1]===0:r[1]>0),`Advent card tick (${rm}): ${r}`);await ctx.close()}

console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASS');await b.close();process.exit(fails?1:0)})();
