// v79: react to a friend's shared sermon notes (Amen / Blessed by this / Helpful, one each), counts on my own notes, read-only view;
// feel: the switch knob stretches while pressed and every switch gives a light tap; accuracy: the 49 number questions
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s94',{recursive:true});
const NOW='2026-12-11T10:00:00+02:00';
const BSB=c=>JSON.parse(fs.readFileSync(`${__dirname}/../../lamp/bib/BSB/${c}.json`,'utf8'));
const ST={done:{1:'2026-12-01T06:00:00Z',2:'2026-12-02T06:00:00Z'},settings:{onboarded:true,welcomed:true,intro:false,hsTip:1}};
const SEED=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now,sm:{m1:{d:'2026-12-07',t:'Light in the dark',ref:'John 1:5',body:'The darkness has not overcome it.',at:'2026-12-07T12:00:00Z'}}});
  S.set('gm/u_a',{joined:'2026-01-02',seen:now,smr:{'u_me:m1':'a'},sm:{sa1:{d:'2026-12-06',t:'The father who runs',ref:'Luke 15:11-32',who:'Pastor Thabo',body:'The father ran to him.',at:'2026-12-06T12:00:00Z'}}});
  S.set('gm/u_b',{joined:'2026-01-03',seen:now,smr:{'u_me:m1':'a','u_a:sa1':'h'},sm:{sb1:{d:'2026-12-01',ref:'Psalm 23',body:'The Lord is my shepherd.',at:'2026-12-01T12:00:00Z'}}});
  S.set('gm/u_c',{joined:'2026-01-04',seen:now,smr:{'u_me:m1':'h','u_a:sa1':'zz'}})};
const open=async(o)=>{const ctx=await b.newContext({viewport:{width:o.w,height:o.h},colorScheme:o.cs,hasTouch:o.w<800,reducedMotion:o.rm||'reduce',locale:'en-GB',timezoneId:'Africa/Johannesburg',serviceWorkers:'block'});
  await ctx.route('**/lamp.html',async r=>{const res=await r.fetch();let t=await res.text();t='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+t;r.fulfill({response:res,body:t,headers:{...res.headers(),'content-type':'text/html'}})});
  await ctx.addInitScript(t=>{const D=Date,off=t-D.now();class FD extends D{constructor(...a){if(!a.length)super(D.now()+off);else super(...a)}static now(){return D.now()+off}};window.Date=FD},new Date(NOW).getTime());
  await ctx.addInitScript(st=>{if(!localStorage.getItem('lamp-state-v1'))localStorage.setItem('lamp-state-v1',JSON.stringify(st))},ST);
  await ctx.addInitScript(()=>{window.__vib=[];try{Object.defineProperty(navigator,'vibrate',{configurable:true,value:ms=>{window.__vib.push(ms);return true}})}catch(e){}});
  await ctx.addInitScript(MOCK);await ctx.addInitScript(SEED);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(base);await p.waitForTimeout(2000);return {ctx,p,errs}};
const axe=(p,sel)=>p.evaluate(AXE+`;(async()=>{document.documentElement.lang="en";const x=await axe.run(document.querySelector(${JSON.stringify(sel)}),{resultTypes:["violations"]});return x.violations.filter(v=>["serious","critical"].includes(v.impact)).map(v=>v.id+":"+v.nodes.map(n=>n.target+" "+n.failureSummary.slice(-90)).join(";"))})()`);
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s94/${n}.png`})};
const toStudy=async p=>{await p.evaluate(()=>setView('group'));await p.waitForTimeout(700);await p.evaluate(()=>{G.sub='study';gSel();gTabInd()});await p.waitForTimeout(600);
  await p.evaluate(()=>document.querySelectorAll('#gSm details').forEach(d=>d.open=true));await p.waitForTimeout(200)};
const card=(p,k)=>p.evaluate(k=>{const d=[...document.querySelectorAll('#gSm details')].find(d=>d.dataset.smk.endsWith(':'+k));if(!d)return null;const r=d.querySelector('.gsm-r');
  return {row:r?.innerText.replace(/\s+/g,' ').trim()||'',btns:[...d.querySelectorAll('[data-smr]')].map(b=>({r:b.dataset.r,p:b.getAttribute('aria-pressed'),n:b.querySelector('b')?.textContent||'',h:Math.round(b.getBoundingClientRect().height)})),counts:[...d.querySelectorAll('.gsm-rc')].map(c=>c.innerText.replace(/\s+/g,' ').trim())}},k);

// 1. accuracy: the 49 number questions all point at a real BSB verse; Jacob's fourteen years now cites the verse that says it
{const Q=JSON.parse(fs.readFileSync(__dirname+'/../../lamp/fun/bank.json','utf8')).q.filter(x=>x.c==='numbers');
 const bad=Q.filter(x=>{const [bk,c,v]=x.ref.split('.');return !((BSB(bk)[c-1]||[])[v-1])});
 ok(Q.length===49&&!bad.length,'49 number questions, every reference is a real BSB verse '+bad.map(x=>x.ref));
 const j=Q.find(x=>/Jacob work for Laban/.test(x.q));const [bk,c,v]=j.ref.split('.');
 ok(j.ref==='GEN.31.41'&&/fourteen years for your two daughters/.test(BSB(bk)[c-1][v-1])&&j.a[0]==='Fourteen years','Jacob\'s fourteen years cites Genesis 31:41, which says it');
 const lamp=JSON.parse(fs.readFileSync(__dirname+'/../lamp/fun/bank.json','utf8'));ok(JSON.stringify(lamp)===JSON.stringify(JSON.parse(fs.readFileSync(__dirname+'/../../lamp/fun/bank.json','utf8'))),'installed app has the same bank')}

// 2. reactions on every size and theme
for(const [w,h,cs,tag] of [[390,844,'light','phone-light'],[390,844,'dark','phone-dark'],[1440,900,'light','desk-light'],[1440,900,'dark','desk-dark']]){
 const {ctx,p,errs}=await open({w,h,cs});await toStudy(p);
 const sa=await card(p,'sa1');
 ok(sa&&sa.btns.length===3&&sa.btns.map(x=>x.r).join()==='a,h,i'&&sa.btns.every(x=>x.p==='false'&&x.h>=44)&&/Amen/.test(sa.row)&&/Blessed by this/.test(sa.row)&&/Helpful/.test(sa.row),tag+' a friend\'s notes have Amen, Blessed by this and Helpful (44 px, not pressed) '+JSON.stringify(sa));
 ok(sa.btns.map(x=>x.n).join()===',1,','only valid reactions count: Blessed 1 (Pieter); a junk value is ignored '+sa.btns.map(x=>x.n));
 const sb=await card(p,'sb1');ok(sb&&sb.btns.length===3&&sb.btns.every(x=>!x.n),tag+' no reactions yet: no numbers on the buttons');
 ok(await p.evaluate(()=>/Read Psalm 23/.test(document.querySelector('#gSm details[data-smk="u_b:sb1"]').innerText)),tag+' the Read button says Psalm 23, not Psalms 23');
 const m=await card(p,'m1');
 ok(m&&!m.btns.length&&m.counts.join('|')==='🙏 2 Amen|❤️ 1 Blessed by this'&&/Sarah, Pieter and Lerato reacted/.test(m.row),tag+' my own notes show counts and who reacted, no buttons '+JSON.stringify(m));
 const ax=await axe(p,'#gSm');ok(!ax.length,tag+' axe sermon notes '+ax);
 const fit=await p.evaluate(()=>[...document.querySelectorAll('#gSm .gsm-r')].every(r=>r.getBoundingClientRect().right<=innerWidth&&r.scrollWidth<=r.clientWidth+1));ok(fit,tag+' reaction rows fit the screen');
 await p.evaluate(()=>document.querySelector('#gSm').scrollIntoView({block:'start'}));await shot(p,tag+'-1-notes');
 await p.evaluate(()=>document.querySelector('[data-smr$=":sa1"]').scrollIntoView({block:'center'}));await shot(p,tag+'-2-react-row');
 if(tag==='phone-light'){
  await p.click('[data-smr="u_a:sa1"][data-r="a"]');await p.waitForTimeout(500);
  let s=await card(p,'sa1');const st=await p.evaluate(()=>({db:window.__mock.store.get('gm/u_me')?.smr,f:document.activeElement?.dataset?.r,t:document.querySelector('.toast,#toast')?.innerText||document.body.innerText.match(/Amen: [^\n]*/)?.[0]||''}));
  ok(s.btns[0].p==='true'&&s.btns[0].n==='1'&&st.db?.['u_a:sa1']==='a'&&st.f==='a',tag+' tapping Amen presses it, counts me and saves it to my group record; focus stays on it '+JSON.stringify(st));
  ok(/Amen: Sarah will see it on their notes\./.test(st.t),'toast names the friend '+st.t);
  await shot(p,tag+'-3-amen');
  await p.click('[data-smr="u_a:sa1"][data-r="i"]');await p.waitForTimeout(400);s=await card(p,'sa1');
  ok(s.btns.map(x=>x.p).join()==='false,false,true'&&s.btns.map(x=>x.n).join()===',1,1'&&(await p.evaluate(()=>window.__mock.store.get('gm/u_me').smr['u_a:sa1']))==='i','one reaction each: Helpful replaces Amen '+JSON.stringify(s.btns));
  await p.click('[data-smr="u_a:sa1"][data-r="i"]');await p.waitForTimeout(400);s=await card(p,'sa1');
  ok(s.btns.every(x=>x.p==='false')&&s.btns.map(x=>x.n).join()===',1,'&&(await p.evaluate(()=>window.__mock.store.get('gm/u_me').smr['u_a:sa1']))===null,'tapping it again takes it back');
  await p.keyboard.press('Shift+Tab');await p.keyboard.press('Enter');await p.waitForTimeout(400);s=await card(p,'sa1');
  ok(s.btns[1].p==='true'&&s.btns[1].n==='2','works from the keyboard (Blessed by this, now 2)');
  // read-only member sees counts, not buttons
  // someone else reacts while my focus is on a reaction button: the other card's count still updates, focus stays
  await p.focus('[data-smr="u_a:sa1"][data-r="h"]');
  await p.evaluate(()=>{const S=window.__mock.store,d=S.get('gm/u_c');S.set('gm/u_c',{...d,smr:{...d.smr,'u_b:sb1':'i'}});window.__mock.fire()});await p.waitForTimeout(600);
  const lv=await card(p,'sb1'),fk=await p.evaluate(()=>document.activeElement?.dataset?.smr+'/'+document.activeElement?.dataset?.r);
  ok(lv.btns.map(x=>x.n).join()===',,1'&&fk==='u_a:sa1/h','a new reaction shows straight away, even while focus is in the list '+JSON.stringify([lv.btns,fk]));
  await p.evaluate(()=>{document.activeElement.blur();G.ro=true;paintSm();document.querySelectorAll('#gSm details').forEach(d=>d.open=true)});await p.waitForTimeout(200);
  const ro=await card(p,'sa1'),rb=await card(p,'sb1');
  ok(ro&&!ro.btns.length&&ro.counts.join('|')==='❤️ 2 Blessed by this'&&rb&&!rb.btns.length&&rb.counts.join()==='💡 1 Helpful','read-only: counts only, no buttons '+JSON.stringify([ro,rb]));
  await p.evaluate(()=>{G.ro=false;paintSm()})}
 ok(!errs.length,tag+' no page errors '+errs.join(';'));await ctx.close()}

// 3. motion on: the reaction pops, the switch knob stretches while pressed; motion off: neither
for(const rm of ['no-preference','reduce']){const {ctx,p,errs}=await open({w:390,h:844,cs:'light',rm});await toStudy(p);
 await p.evaluate(()=>{window.__an=[];const o=Element.prototype.animate;Element.prototype.animate=function(k,op){if(op&&op.id)window.__an.push(op.id);return o.call(this,k,op)}});
 await p.click('[data-smr="u_a:sa1"][data-r="a"]');await p.waitForTimeout(150);const an=await p.evaluate(()=>window.__an);
 ok(rm==='reduce'?!an.includes('smrPop'):an.includes('smrPop'),rm+': reaction pop '+(rm==='reduce'?'is off':'plays')+' '+an);
 await p.evaluate(()=>{const i=document.createElement('input');i.type='checkbox';i.id='zzSw';i.style.cssText='position:fixed;top:120px;left:120px;z-index:99999';document.body.append(i)});
 const r=await p.$eval('#zzSw',e=>{const b=e.getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2}});
 await p.mouse.move(r.x,r.y);await p.mouse.down();await p.waitForTimeout(350);const wd=await p.$eval('#zzSw',e=>getComputedStyle(e,'::after').width);await p.mouse.up();await p.waitForTimeout(400);
 const wu=await p.$eval('#zzSw',e=>({w:getComputedStyle(e,'::after').width,c:e.checked}));
  // switches tap lightly
  const v=await p.evaluate(async()=>{window.__vib.length=0;const i=document.createElement('input');i.type='checkbox';i.id='zzSw2';document.body.prepend(i);i.click();await new Promise(r=>setTimeout(r,50));const a=window.__vib.slice();i.remove();return a});
  ok(rm==='reduce'||JSON.stringify(v)==='[6]',rm+': a switch gives one light tap when flipped '+JSON.stringify(v));
 ok(wd==='31px',rm+': knob stretches while pressed '+wd);
 const tr=await p.$eval('#zzSw',e=>getComputedStyle(e,'::after').transitionProperty);ok(rm==='reduce'?!/width/.test(tr):/width/.test(tr),rm+': the stretch '+(rm==='reduce'?'is instant':'eases')+' '+tr);ok(wu.w==='27px'&&wu.c,rm+': back to round and switched on after release '+JSON.stringify(wu));
 ok(!errs.length,rm+' no page errors '+errs.join(';'));await ctx.close()}

await b.close();console.log(log.join('\n'));console.log(fails?fails+' FAILED':'ALL PASS');process.exit(fails?1:0)})();
