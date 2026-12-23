// v90: Christmas together on the Group page; feel: a friend's tick pops in live; accuracy: Who said it 41-80 answer choices
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s105',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s105/${n}.png`})};
const D7='2026-12-07T07:00:00+02:00';
const SEEDA=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now});S.set('gm/u_a',{joined:'2026-01-02',seen:now,av:{'2026-6':true,'2026-5':true},rd:{'2026-12-07':true}});
  S.set('gm/u_b',{joined:'2026-01-03',seen:now,av:{'2026-6':true}});S.set('gm/u_c',{joined:'2026-01-04',seen:now})};
const toG=async p=>{await p.evaluate(()=>setView('group'));await p.waitForTimeout(1500)};
const advTxt=p=>txt(p,'#gAdv');

const D28='2026-12-28T07:00:00+02:00';
const BANK=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8')),BANK2=fs.readFileSync(__dirname+'/../../lamp/fun/bank.json','utf8');
const n=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'");const vt=k=>{const [b,c,v]=k.split('.');return n(BSB(b)[c-1][v-1]||'')};
const SEEDX=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now});S.set('gm/u_a',{joined:'2026-01-02',seen:now,xv:{'2026-2':true,'2026-1':true},av:{'2026-24':true}});
  S.set('gm/u_b',{joined:'2026-01-03',seen:now,xv:{'2026-2':true}});S.set('gm/u_c',{joined:'2026-01-04',seen:now})};
const xTxt=p=>txt(p,'#gXms');
// 1. accuracy: Who said it 41-80
{const S=BANK.said;const bad=[];for(const x of S.slice(40,80)){if(!vt(x.ref).includes(n(x.s).replace(/[.?!]$/,'').slice(0,22)))bad.push(x.ref);if(x.alt.includes(x.who)||new Set(x.alt).size!==3)bad.push(x.ref+' choices')}
 ok(!bad.length,'Who said it 41-80: quotes in their verse, answer never a wrong choice '+bad);
 const e=S.find(x=>x.ref==='1KI.19.4'),j=S.find(x=>x.ref==='JER.1.6');
 ok(vt('JON.4.3').includes('take my life')&&!e.alt.includes('Jonah'),'1 Kings 19:4: Jonah also asked God to take his life (Jonah 4:3), so he is no longer a wrong choice');
 ok(vt('1KI.3.7').includes('i am only a little child')&&!j.alt.includes('Solomon'),'Jeremiah 1:6: Solomon also said he was only a little child (1 Kings 3:7), so he is no longer a wrong choice');
 ok(vt('NEH.8.10').includes('joy of the lord is your strength')&&n(BSB('NEH')[7][9]).startsWith('then nehemiah told them'),'Nehemiah 8:10: the BSB names Nehemiah');
 ok(BANK2.includes('"alt":["Amos","Job","Jeremiah"]')&&BANK2.includes('"alt":["Samuel","Ezekiel","Isaiah"]'),'deployed bank has both fixes')}
// 2. Christmas together on 4 sizes
for(const [w,h,cs] of [[390,844,'light'],[390,844,'dark'],[1440,900,'light'],[1440,900,'dark']]){const tag=`${w}-${cs}`,dev=w<800?'phone':'desk';
 const {ctx,p,errs}=await open({w,h,cs,now:D28,seed:SEEDX});await toG(p);
 let t=await xTxt(p);ok(/Christmas together · 28 Dec/i.test(t)&&/Joseph takes the Child/.test(t)&&/2 of 4 have read today's Christmas reading/.test(t),tag+' Group page: today\'s reading and 2 of 4 '+t.slice(0,160));
 ok((await advTxt(p))==='',tag+' no Advent card after Christmas');
 const f=await p.evaluate(()=>[...document.querySelectorAll('#gXms .advg-f li')].map(li=>(li.classList.contains('on')?'+':'-')+li.querySelector('.sr').textContent).join());
 ok(/-You: not yet,\+.*: read,\+.*: read,-.*: not yet/.test(f),tag+' faces say who has read '+f);
 await p.evaluate(()=>document.querySelector('#gXms').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-1-group`);
 let ax=await axe(p,'#gXms');ok(!ax.length,tag+' axe: Christmas together '+ax);
 ok(await p.evaluate(()=>[...document.querySelectorAll('#gXms button')].every(b=>b.getBoundingClientRect().height>=44)),tag+' buttons 44 px');
 await p.focus('#gXms [data-xmk="2"]');await p.keyboard.press('Enter');await p.waitForTimeout(1200);
 t=await xTxt(p);ok(/3 of 4 have read/.test(t)&&await p.evaluate(()=>document.activeElement?.closest?.('#gXms')&&document.activeElement.dataset.xmk==='2'),tag+' Mark as read: 3 of 4, focus stays on the button');
 const me=await store(p,'gm/u_me');ok(me&&me.xv&&me.xv['2026-2']===true,tag+' your tick is shared '+JSON.stringify(me&&me.xv));
 ok(await p.evaluate(()=>!!state.settings.tp.xms2026.d[2]),tag+' and saved in your own Christmas readings');
 await p.evaluate(()=>document.querySelector('#gXms').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-2-ticked`);
 ax=await axe(p,'#gXms');ok(!ax.length,tag+' axe after tick '+ax);
 if(w===390&&cs==='light'){
  await p.click('#gXms [data-xmk="2"]');await p.waitForTimeout(1200);const me2=await store(p,'gm/u_me');ok(!(me2.xv&&me2.xv['2026-2'])&&/2 of 4/.test(await xTxt(p)),tag+' untick takes it back from the group too '+JSON.stringify(me2.xv));
  await p.click('#gXms [data-xms]');await p.waitForSelector('.xms');ok(/Twelve readings/.test(await txt(p,'.xms')),tag+' Readings opens the twelve readings');await p.keyboard.press('Escape');await p.waitForTimeout(300);
  await p.evaluate(()=>{const b=document.querySelector('#gXms [data-xmr]');b.click()});await p.waitForTimeout(1500);ok(await p.evaluate(()=>!!document.querySelector('.reader')&&!!state.settings.tp.xms2026.d[2]),tag+' Read opens the reader and ticks it');
  const me3=await store(p,'gm/u_me');ok(me3.xv&&me3.xv['2026-2']===true,tag+' reading from the group card shares the tick')}
 ok(!errs.length,tag+' no page errors '+errs.join(' | '));await ctx.close()}
// 3. privacy, earlier ticks, dates, group of one
{const st={...ST,settings:{...ST.settings,shareRead:false}};const {ctx,p,errs}=await open({w:390,h:844,cs:'light',now:D28,seed:SEEDX,st});await toG(p);await p.click('#gXms [data-xmk="2"]');await p.waitForTimeout(1200);
 const me=await store(p,'gm/u_me');ok(!(me&&me.xv),'private reading days: nothing shared '+JSON.stringify(me&&me.xv));ok(/reading days are private/.test(await xTxt(p))&&/3 of 4/.test(await xTxt(p)),'private: a note says why, and your own screen counts you');
 await p.evaluate(()=>document.querySelector('#gXms').scrollIntoView({block:'center'}));await shot(p,'phone-light-3-private');ok(!errs.length,'no page errors');await ctx.close()}
{const st={...ST,settings:{...ST.settings,tp:{xms2026:{d:{0:'2026-12-26T08:00:00Z'}}}}};const {ctx,p}=await open({w:390,h:844,cs:'light',now:D28,seed:SEEDX,st});await toG(p);await p.waitForTimeout(1000);
 const me=await store(p,'gm/u_me');ok(me&&me.xv&&me.xv['2026-0'],'a reading ticked earlier is shared when the group opens '+JSON.stringify(me&&me.xv));await ctx.close()}
for(const [now,exp] of [['2026-12-25T07:00:00+02:00',''],['2026-12-26T07:00:00+02:00','26 Dec'],['2027-01-01T07:00:00+02:00',"New Year's Day"],['2027-01-06T20:00:00+02:00','Epiphany'],['2027-01-07T07:00:00+02:00','']]){
 const {ctx,p,errs}=await open({w:390,h:844,cs:'light',now,seed:SEEDX});await toG(p);const t=await xTxt(p);ok(exp?t.toLowerCase().includes(exp.toLowerCase()):t==='',`${now.slice(0,10)}: ${exp||'no card'} (${t.slice(0,40)})`);ok(!errs.length,'no page errors '+errs);await ctx.close()}
{const {ctx,p}=await open({w:390,h:844,cs:'light',now:D28,seed:()=>{}});await toG(p);ok((await xTxt(p))==='','a group of one: no card');await ctx.close()}
// 4. feel: a friend's tick pops in live (motion on only), not on first paint
for(const rm of ['no-preference','reduce']){const {ctx,p,errs}=await open({w:390,h:844,cs:'light',rm,now:D28,seed:SEEDX});await toG(p);await p.waitForTimeout(800);
 const first=await p.evaluate(()=>document.getAnimations().filter(a=>a.id==='fpop').length);
 await p.evaluate(()=>{G.people.u_c={...(G.people.u_c||{}),xv:{'2026-2':true}};paintRing()});
 const r=await p.evaluate(()=>[document.getAnimations().filter(a=>a.id==='fpop').length,document.querySelector('#gXms li[data-fid="u_c"]')?.classList.contains('on')]);
 ok(first===0&&r[1]&&(rm==='reduce'?r[0]===0:r[0]===2),`live tick pop (${rm}): first paint ${first}, after ${r}`);
 await p.evaluate(()=>paintRing());ok(await p.evaluate(()=>document.getAnimations().filter(a=>a.id==='fpop'&&a.playState==='running').length)<=(rm==='reduce'?0:2),'a repaint with no change adds no new pop');
 ok(/3 of 4/.test(await xTxt(p)),'count goes up live');ok(!errs.length,'no page errors '+errs);await ctx.close()}
// Advent together gets the pop too
{const {ctx,p}=await open({w:390,h:844,cs:'light',rm:'no-preference',now:'2026-12-07T07:00:00+02:00',seed:SEEDX});await toG(p);await p.waitForTimeout(800);
 await p.evaluate(()=>{G.people.u_b={...(G.people.u_b||{}),av:{'2026-6':true}};paintRing()});ok(await p.evaluate(()=>document.getAnimations().filter(a=>a.id==='fpop').length)===2,'Advent together: a friend\'s tick pops in too');await ctx.close()}
await b.close();console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS')})();
