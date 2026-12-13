// v80: your reading buddy's week on the Your week card (You and Sarah, days together, Cheer on);
// feel: a hidden Today card folds away so the cards below glide up, and keyboard focus moves on; accuracy: the 46 miracle questions
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s95',{recursive:true});
const MON='2026-12-14T08:00:00+02:00';
const BSB=c=>JSON.parse(fs.readFileSync(`${__dirname}/../../lamp/bib/BSB/${c}.json`,'utf8'));
const DONE={1:'2026-12-07T06:00:00+02:00',2:'2026-12-08T06:00:00+02:00',3:'2026-12-10T06:00:00+02:00'};
const ST=(o={})=>({done:DONE,settings:{onboarded:true,welcomed:true,intro:false,hsTip:1,buddy:'u_a',...o}});
const RD={'2026-12-07':true,'2026-12-09':true,'2026-12-10':true,'2026-12-01':true};
const open=async(o)=>{const ctx=await b.newContext({viewport:{width:o.w,height:o.h},colorScheme:o.cs,hasTouch:o.w<800,reducedMotion:o.rm||'reduce',locale:'en-GB',timezoneId:'Africa/Johannesburg',serviceWorkers:'block'});
  await ctx.route('**/lamp.html',async r=>{const res=await r.fetch();let t=await res.text();t='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+t;r.fulfill({response:res,body:t,headers:{...res.headers(),'content-type':'text/html'}})});
  await ctx.addInitScript(t=>{const D=Date,off=t-D.now();class FD extends D{constructor(...a){if(!a.length)super(D.now()+off);else super(...a)}static now(){return D.now()+off}};window.Date=FD},new Date(o.now||MON).getTime());
  await ctx.addInitScript(st=>{if(!localStorage.getItem('lamp-state-v1'))localStorage.setItem('lamp-state-v1',JSON.stringify(st))},o.st||ST());
  await ctx.addInitScript(MOCK);
  await ctx.addInitScript(rd=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
    S.set('gm/u_me',{joined:'2026-01-01',seen:now,bd:'u_a'});if(rd!==undefined)S.set('gm/u_a',{joined:'2026-01-02',seen:now,bd:'u_me',...(rd?{rd}:{})});S.set('gm/u_b',{joined:'2026-01-03',seen:now})},o.rd===undefined?RD:o.rd);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(base);await p.waitForTimeout(2200);return {ctx,p,errs}};
const axe=(p,sel)=>p.evaluate(AXE+`;(async()=>{document.documentElement.lang="en";const x=await axe.run(document.querySelector(${JSON.stringify(sel)}),{resultTypes:["violations"]});return x.violations.filter(v=>["serious","critical"].includes(v.impact)).map(v=>v.id+":"+v.nodes.map(n=>n.target+" "+n.failureSummary.slice(-90)).join(";"))})()`);
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s95/${n}.png`})};
const bud=p=>p.evaluate(()=>{const e=document.querySelector('#wkrBud .wkr-bud');if(!e)return null;return {t:e.innerText.replace(/\s+/g,' ').trim(),sr:e.querySelector('.sr')?.textContent,
  rows:[...e.querySelectorAll('.wkr-br')].map(r=>({n:r.querySelector('.wkr-bn').textContent,on:[...r.querySelectorAll('li')].map(l=>l.classList.contains('bo')?'B':l.classList.contains('on')?'x':'.').join(''),c:r.querySelector('.wkr-bc').textContent})),
  cz:!!e.querySelector('#wkrCz'),czh:Math.round(e.querySelector('#wkrCz')?.getBoundingClientRect().height||0),fit:e.getBoundingClientRect().right<=innerWidth&&e.scrollWidth<=e.clientWidth+1}});

// 1. accuracy: the 46 miracle questions point at real BSB verses; five explanations and one question reworded to the verse
{const Q=JSON.parse(fs.readFileSync(__dirname+'/../../lamp/fun/bank.json','utf8')).q;const M=Q.filter(x=>x.c==='miracles');
 const bad=M.filter(x=>{const [bk,c,v]=x.ref.split('.');return !((BSB(bk)[c-1]||[])[v-1])});
 ok(M.length===46&&!bad.length,'46 miracle questions, every reference is a real BSB verse '+bad.map(x=>x.ref));
 const v=r=>{const [bk,c,n]=r.split('.');return BSB(bk)[c-1][n-1]};
 const q=M.find(x=>/paralysed man to Jesus in a crowded house/.test(x.q));ok(/^How did four men /.test(q.q)&&/carried by four men/.test(v('MRK.2.3')),'Mark 2: "four men", as the BSB says (not "friends")');
 const f=t=>M.find(x=>x.q.includes(t)).f;
 ok(/^Matthew 14:21 adds/.test(f('baskets of leftovers'))&&/in addition to women and children/.test(v('MAT.14.21')),'John 6 feeding: women and children credited to Matthew 14:21');
 ok(/^Mark 5:26 says/.test(f('touched Jesus\' cloak'))&&/spent all she had/.test(v('MRK.5.26')),'bleeding woman: doctors credited to Mark 5:26');
 ok(/fever left her, and she got up and began to serve Him/.test(f('mother-in-law'))&&/fever left her, and she got up and began to serve Him/.test(v('MAT.8.15')),'Peter\'s mother-in-law: the BSB words, no "at once"');
 ok(/immediately straightened up and began to glorify God/.test(f('bent over'))&&/immediately she straightened up and began to glorify God/.test(v('LUK.13.13')),'bent-over woman: the BSB words');
 ok(fs.readFileSync(__dirname+'/../../lamp/fun/bank.json','utf8')===fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8'),'installed app has the same bank')}

// 2. You and your buddy on every size and theme
for(const [w,h,cs,tag] of [[390,844,'light','phone-light'],[390,844,'dark','phone-dark'],[1440,900,'light','desk-light'],[1440,900,'dark','desk-dark']]){
 const {ctx,p,errs}=await open({w,h,cs});
 const r=await bud(p);
 ok(r&&/You and Sarah/.test(r.t)&&r.rows.length===2&&r.rows[0].n==='You'&&r.rows[1].n==='Sarah',tag+' the week card shows You and Sarah '+JSON.stringify(r));
 ok(r.rows[0].on==='Bx.B...'&&r.rows[0].c==='3'&&r.rows[1].on==='B.xB...'&&r.rows[1].c==='3',tag+' each row has its days (both on Mon and Thu), last week only '+JSON.stringify(r.rows));
 ok(/You both read on 2 days/.test(r.t)&&r.sr==='You read on Monday, Tuesday and Thursday. Sarah read on Monday, Wednesday and Thursday.',tag+' days together and a full sentence for screen readers '+r.sr);
 ok(r.cz&&r.czh>=44&&r.fit,tag+' Cheer Sarah on is 44 px; nothing spills off the card');
 const ax=await axe(p,'#wkRev');ok(!ax.length,tag+' axe your week '+ax);
 await p.$eval('#wkrBud',e=>e.scrollIntoView({block:'center'}));await shot(p,tag+'-1-buddy-week');
 if(tag==='phone-light'){await p.click('#wkrCz');await p.waitForTimeout(700);ok(await p.evaluate(()=>!!document.querySelector('#cz')&&/Sarah/.test(document.querySelector('#cz').innerText)),'Cheer Sarah on opens the cheer sheet for Sarah');
  await shot(p,'phone-light-2-cheer');await p.keyboard.press('Escape');await p.waitForTimeout(500);
  // her reading days arrive later: the row updates in place
  await p.evaluate(()=>{const S=window.__mock.store,d=S.get('gm/u_a');S.set('gm/u_a',{...d,rd:{...d.rd,'2026-12-08':true,'2026-12-11':true,'2026-12-12':true,'2026-12-13':true}});window.__mock.fire()});await p.waitForTimeout(700);
  const r2=await bud(p);ok(r2&&r2.rows[1].c==='7'&&/You both read on 3 days/.test(r2.t),'new reading days from Sarah show without a reload '+JSON.stringify(r2&&r2.rows))}
 ok(!errs.length,tag+' no page errors '+errs.join(';'));await ctx.close()}

// 3. edge cases
{let o=await open({w:390,h:844,cs:'light',rd:null});ok(await o.p.$('#wkRev')&&!(await bud(o.p)),'buddy who does not share reading days: no buddy rows');await o.ctx.close();
 o=await open({w:390,h:844,cs:'light',st:ST({buddy:null})});ok(await o.p.$('#wkRev')&&!(await bud(o.p)),'no buddy: no buddy rows');await o.ctx.close();
 o=await open({w:390,h:844,cs:'light',rd:{'2026-12-01':true}});let r=await bud(o.p);ok(r&&/Sarah hasn't read yet this week\./.test(r.t)&&r.rows[1].c==='0','buddy with no days that week '+(r&&r.t));
 ok(await o.p.evaluate(()=>{const n=document.querySelector('#wkrBud .wkr-bud');paintWkrBud();return n===document.querySelector('#wkrBud .wkr-bud')}),'a repaint with nothing new leaves the rows alone');
 await o.p.evaluate(()=>{G.ro=true});
 await o.p.evaluate(()=>{document.querySelector('#wkrBud').innerHTML='';paintWkrBud()});r=await bud(o.p);ok(r&&!r.cz,'read-only: no Cheer button');await o.ctx.close();
 const all={};for(let d=7;d<=13;d++)all['2026-12-'+String(d).padStart(2,'0')]=true;const dn={};for(let d=7;d<=13;d++)dn[d-6]=`2026-12-${String(d).padStart(2,'0')}T06:00:00+02:00`;
 o=await open({w:390,h:844,cs:'light',rd:all,st:{...ST(),done:dn}});r=await bud(o.p);ok(r&&/You both read on 7 days\. Every day together!/.test(r.t)&&r.rows[0].on==='BBBBBBB','seven days together '+(r&&r.t));
 ok(!o.errs.length,'edge cases: no page errors '+o.errs.join(';'));await o.ctx.close()}

// 4. feel: hiding a card folds it away (motion on), focus moves to the next thing; motion off = gone at once, focus still moves
for(const rm of ['no-preference','reduce']){const {ctx,p,errs}=await open({w:390,h:844,cs:'light',rm});
 await p.evaluate(()=>{window.__an=[];const o=Element.prototype.animate;Element.prototype.animate=function(k,op){if(op&&op.id)window.__an.push(op.id);return o.call(this,k,op)}});
 const nx=await p.evaluate(()=>{const c=document.querySelector('#wkRev');let n=c.nextElementSibling;while(n&&!n.offsetHeight)n=n.nextElementSibling;n.id=n.id||'zzNext';return n.id});
 await p.$eval('#wkRev',e=>e.scrollIntoView({block:'start'}));await p.waitForTimeout(300);
 const y0=await p.$eval('#'+nx,e=>e.getBoundingClientRect().top);
 await p.focus('#wkrX');await p.keyboard.press('Enter');
 if(rm==='no-preference'){await p.waitForTimeout(470);const ym=await p.$eval('#'+nx,e=>e.getBoundingClientRect().top);await p.waitForTimeout(600);const y1=await p.$eval('#'+nx,e=>e.getBoundingClientRect().top);
  const an=await p.evaluate(()=>window.__an);ok(an.includes('fold')&&ym<y0-2&&ym>y1+2,'the card below glides up (top '+Math.round(y0)+' → '+Math.round(ym)+' → '+Math.round(y1)+') '+an)}
 else await p.waitForTimeout(150);
 const st=await p.evaluate(()=>({gone:!document.querySelector('#wkRev'),a:document.activeElement,tag:document.activeElement?.tagName,txt:(document.activeElement?.innerText||document.activeElement?.getAttribute('aria-label')||'').slice(0,40)}));
 ok(st.gone,rm+': the card is gone');ok(st.tag&&st.tag!=='BODY',rm+': keyboard focus moved on to '+st.tag+' "'+st.txt+'"');
 ok(await p.evaluate(()=>localStorage.getItem('lamp-wkr-x')==='2026-12-07'),rm+': hidden for that week');
 ok(!errs.length,rm+' no page errors '+errs.join(';'));await ctx.close()}

await b.close();console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS');process.exit(fails?1:0)})();
