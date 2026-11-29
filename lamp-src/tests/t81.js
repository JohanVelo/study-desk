// v66: questions to look into in sermon notes (sheet list, Journal strip, Ask filled in, shared with the group)
// feel: writing boxes grow as you write; accuracy: minor prophets summaries (Malachi reworded to the BSB)
const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
process.on('unhandledRejection',e=>{console.log(log.join('\n'));console.log('FAIL CRASH '+e.message);process.exit(1)});
fs.mkdirSync(__dirname+'/s81',{recursive:true});
const NOW='2026-11-23T07:00:00+02:00';
const BSB=c=>JSON.parse(fs.readFileSync(`${__dirname}/../../lamp/bib/BSB/${c}.json`,'utf8'));
const SEED=()=>{const S=window.__mock.store,now=new Date().toISOString();S.set('group/meta',{week:'w7',name:'Thursday group',auto:false,leader:'u_me',at:now});
  S.set('gm/u_me',{joined:'2026-01-01',seen:now});
  S.set('gm/u_a',{joined:'2026-01-02',seen:now,sm:{sa1:{d:'2026-11-22',t:'Bread of life',ref:'John 6:35',who:'Pastor Thabo',act:'Share a meal',body:'Jesus is the bread.',qs:['What is manna?','Why did many stop following him?'],at:'2026-11-22T12:00:00Z'}}})};
const QS=()=>({s1:{d:'2026-11-22',t:'The father who runs',ref:'Luke 15',who:'Pastor Thabo',body:'The father ran.',act:'Phone my brother',qs:[{t:'Why did the older brother stay outside?'},{t:'What is a fattened calf?',d:true}],at:'2026-11-22T12:00:00Z',u:'2026-11-22T12:00:00Z'},
  s2:{d:'2026-11-15',ref:'Psalm 23',body:'The Lord is my shepherd.',qs:[{t:'Who wrote Psalm 23?'},{t:'What are a rod and staff for?'},{t:'Where is the valley of the shadow of death?'}],at:'2026-11-15T12:00:00Z',u:'2026-11-15T12:00:00Z'}});
const ST={done:{1:'2026-11-17T08:00:00+02:00'},sn:QS(),settings:{onboarded:true,welcomed:true,intro:false,hsTip:1}};
const ST0={done:{1:'2026-11-17T08:00:00+02:00'},settings:{onboarded:true,welcomed:true,intro:false,hsTip:1}};
const LS=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('lamp-state-v1')));
const toJ=async p=>{await p.evaluate(()=>{jTab='notes';setView('journal')});await p.waitForTimeout(700)};
const toStudy=async p=>{await p.evaluate(()=>{setView('group')});await p.waitForTimeout(700);await p.evaluate(()=>{G.sub='study';gSel();gTabInd()});await p.waitForTimeout(500)};
const tgt=(p,sel)=>p.evaluate(s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return [e.className||e.id,Math.round(r.width),Math.round(r.height)]}).filter(x=>x[1]<44||x[2]<(/btn sm/.test(x[0])&&innerWidth>800?38:44)),sel);
const over=(p,sel)=>p.evaluate(s=>{const out=[];document.querySelectorAll(s).forEach(li=>{const k=[...li.children].filter(e=>e.offsetParent&&!e.classList.contains('sr')).map(e=>e.getBoundingClientRect());for(let i=0;i<k.length;i++)for(let j=i+1;j<k.length;j++){const a=k[i],b=k[j];if(a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1)out.push(i+'/'+j)}if(li.scrollWidth>li.clientWidth+1)out.push('wide')});return out},sel);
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s81/${n}.png`})};

// 1. accuracy: the minor prophets' summaries rest on these verses
const VV=[['HOS',1,2,'take a prostitute as your wife'],['JOL',1,4,'locust'],['JOL',2,13,'return to the LORD'],['JOL',2,28,'pour out My Spirit'],['AMO',1,1,'sheepherders of Tekoa'],['AMO',5,24,'justice roll on like a river'],['OBA',1,12,'not gloat'],['JON',1,17,'great fish'],['JON',4,1,'angry'],['MIC',5,2,'Bethlehem'],['NAM',3,1,'city of blood'],['HAB',1,2,'How long'],['HAB',2,4,'live by faith'],['ZEP',3,17,'rejoice over you with singing'],['HAG',1,8,'build the house'],['ZEC',4,9,'his hands will complete it'],['ZEC',9,9,'riding on a donkey'],['MAL',3,7,'Return to Me'],['MAL',3,1,'I will send My messenger']];
for(const [bk,c,v,ph] of VV)ok(BSB(bk)[c-1][v-1].includes(ph),`BSB ${bk} ${c}:${v} says "${ph}"`);
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',st:ST0});
 const bi=await p.evaluate(()=>({mal:BOOKINFO.MAL[0],oba:BOOKINFO.OBA[0],n:['HOS','JOL','AMO','OBA','JON','MIC','NAM','HAB','ZEP','HAG','ZEC','MAL'].filter(c=>BOOKINFO[c]&&BOOKINFO[c][0].length>30).length}));
 ok(/going through the motions: return to me \(3:7\), and I will send my messenger \(3:1\)/.test(bi.mal)&&!/tired/.test(bi.mal),'Malachi summary cites 3:7 and 3:1, no "tired": '+bi.mal);
 ok(bi.n===12&&/shortest Old Testament book/.test(bi.oba),'all 12 minor prophets have a summary');
 ok(BSB('OBA').length===1&&BSB('OBA')[0].length===21,'Obadiah really is one chapter of 21 verses (shortest OT book)');
 await p.evaluate(()=>openBook('MAL'));await p.waitForTimeout(500);
 ok(/going through the motions/.test(await p.evaluate(()=>document.querySelector('.bookcard')?.innerText||'')),'Malachi sheet shows the new summary');
 await p.keyboard.press('Escape');await p.waitForTimeout(400);await p.evaluate(()=>{document.querySelectorAll('.bookcard').forEach(e=>e.closest('#layer>*')?.remove())});
 // 2. empty state: no strip
 await toJ(p);ok(!(await p.$('#snOq')),'no notes: no questions strip');
 // a note with only a question saves
 await p.click('#snNew');await p.waitForTimeout(400);
 ok(await p.evaluate(()=>!!document.querySelector('#snQ')&&!document.querySelector('#snQl li')),'new sheet: empty question list and an add box');
 await p.fill('#snQ','  What does   grace mean?  ');await p.press('#snQ','Enter');await p.waitForTimeout(300);
 let st=await LS(p);let n=Object.values(st.sn||{}).filter(Boolean);
 ok(n.length===1&&n[0].qs?.length===1&&n[0].qs[0].t==='What does grace mean?','a note with only a question is saved, spaces tidied: '+JSON.stringify(n[0]?.qs));
 ok(await p.evaluate(()=>document.activeElement?.id==='snQ'&&document.querySelector('#snQ').value===''),'focus stays in the add box, emptied');
 ok(/Question added/.test(await txt(p,'#snS')),'status says the question was added');
 await p.click('#snQAdd');await p.waitForTimeout(200);
 st=await LS(p);ok(Object.values(st.sn).filter(Boolean)[0].qs.length===1,'Add with an empty box adds nothing');
 await p.fill('#snQ','what does grace MEAN?');await p.click('#snQAdd');await p.waitForTimeout(300);
 ok((await p.evaluate(()=>document.querySelectorAll('#snQl li').length))===1&&/already on the list/.test(await txt(p,'#toast')),'a duplicate is refused with a toast');
 for(let i=2;i<=12;i++){await p.fill('#snQ','Question number '+i);await p.press('#snQ','Enter');await p.waitForTimeout(60)}
 await p.waitForTimeout(300);
 ok(await p.evaluate(()=>document.querySelectorAll('#snQl li').length===12&&document.querySelector('#snQAddRow').hidden),'12 questions at most: the add box hides');
 await p.click('#snQl [data-sqd="11"]');await p.waitForTimeout(300);
 ok(await p.evaluate(()=>document.querySelectorAll('#snQl li').length===11&&!document.querySelector('#snQAddRow').hidden&&document.activeElement?.dataset.sqd==='10'),'remove one: the add box comes back and focus moves to the next remove button');
 st=await LS(p);ok(Object.values(st.sn).filter(Boolean)[0].qs.length===11,'removal is saved');
 await p.click('#snOk');await p.waitForTimeout(500);
 ok(/11 questions to look into/.test(await txt(p,'.sn-item'))&&/Questions to look into[ |]+· 11/.test(await txt(p,'#snOq')),'Journal: the note says 11 questions; the strip counts 11');
 ok(!errs.length,'no page errors '+errs.join(';'));await ctx.close()}

// 3. Journal strip, Ask, tick off, sheet on 4 sizes
for(const [w,h,cs] of [[390,844,'light'],[1440,900,'dark'],[390,844,'dark'],[1440,900,'light']]){const tag=(w<800?'phone':'desk')+'-'+cs;
 const {ctx,p,errs}=await open({w,h,cs,rm:'no-preference'});
 await toJ(p);
 if(tag==='phone-light'){const jx=await p.evaluate(()=>JSON.stringify(jxData().sn));ok(/Questions to look into/.test(jx)&&/• Why did the older brother/.test(jx)&&/✓ What is a fattened calf/.test(jx),'Keep a copy of your journal includes the questions, ticked ones marked');
   ok(require('fs').readFileSync(__dirname+'/../app/build.py','utf8').includes('[data-askv],.sn-qa,'),'installed app (no Ask) hides the Ask buttons');}
 const s=await txt(p,'#snOq');
 ok(/Questions to look into[ |]+· 4/.test(s)&&/Why did the older brother stay outside/.test(s)&&!/fattened calf/.test(s)&&/And 1 more in your notes/.test(s),tag+' strip: 4 open, 3 shown, the looked-into one left out: '+s);
 ok((await p.evaluate(()=>document.querySelectorAll('#snOq li').length))===3,tag+' 3 rows in the strip');
 ok(/Luke 15 · Pastor Thabo · 1 question to look into/.test(await txt(p,'.sn-item')),tag+' the note row counts its open questions');
 ok(!(await tgt(p,'#snOq button')).length,tag+' strip targets ≥ 44 px '+JSON.stringify(await tgt(p,'#snOq button')));
 ok(!(await over(p,'#snOq li')).length,tag+' strip rows: nothing overlaps '+await over(p,'#snOq li'));
 await p.waitForTimeout(1200);const ax=await axe(p,'.sn-sec');ok(!ax.length,tag+' axe on Journal notes '+ax.join(' '));
 await p.evaluate(()=>document.querySelector('#snOq').scrollIntoView({block:'center'}));await shot(p,tag+'-1-strip');
 // tick off from the strip
 await p.click('#snOq [data-snqd]');await p.waitForTimeout(600);
 let st=await LS(p);
 ok(st.sn.s1.qs[0].d===true&&st.sn.s1.qs[1].d===true&&/Questions to look into[ |]+· 3/.test(await txt(p,'#snOq'))&&/Looked into\. 3 questions left/.test(await txt(p,'#toast')),tag+' tick in the strip marks it looked into, count drops, toast');
 ok(!/question to look into/.test(await txt(p,'.sn-item'))&&await p.evaluate(()=>document.activeElement?.classList.contains('sn-qt')),tag+' row count updates and focus lands on the next tick');
 // Ask from the strip
 await p.click('#snOq [data-snask]');await p.waitForTimeout(700);
 const a=await p.evaluate(()=>({v:view,q:document.querySelector('#q')?.value,ctx:document.querySelector('#ctx')?.checked}));
 ok(a.v==='ask'&&a.q==='A question from a sermon on Psalm 23: Who wrote Psalm 23?'&&a.ctx===false,tag+' Ask opens with the question filled in and today\'s-reading box off: '+JSON.stringify(a));
 if(cs==='light')await shot(p,tag+'-3-ask');
 // the sheet
 await toJ(p);await p.click('.sn-item[data-sn="s2"]');await p.waitForTimeout(500);
 ok((await p.evaluate(()=>document.querySelectorAll('#snQl li').length))===3,tag+' sheet lists the 3 questions');
 ok(!(await tgt(p,'#snQl button,#snQAdd')).length,tag+' sheet question targets ≥ 44 px '+JSON.stringify(await tgt(p,'#snQl button,#snQAdd')));
 ok(!(await over(p,'#snQl li')).length&&!(await over(p,'.sn-qadd')).length,tag+' sheet rows: nothing overlaps');
 await p.click('#snQl [data-sqt="1"]');await p.waitForTimeout(400);
 st=await LS(p);ok(st.sn.s2.qs[1].d===true&&await p.evaluate(()=>document.querySelector('#snQl li:nth-child(2)').classList.contains('done')&&document.querySelector('#snQl [data-sqt="1"]').getAttribute('aria-pressed')==='true'),tag+' tick in the sheet: saved, struck through, pressed');
 const ax2=await axe(p,'.sheet');ok(!ax2.length,tag+' axe on the sermon sheet '+ax2.join(' '));
 await p.evaluate(()=>document.querySelector('.sn-qs').scrollIntoView({block:'center'}));await shot(p,tag+'-2-sheet');
 await p.click('#snQl [data-sqt="1"]');await p.waitForTimeout(300);st=await LS(p);ok(!st.sn.s2.qs[1].d,tag+' tick again: back on the list');
 // Ask from the sheet commits typing first
 await p.fill('#sn_body','The Lord is my shepherd. I lack nothing.');
 await p.click('#snQl [data-sqa="2"]');await p.waitForTimeout(700);
 st=await LS(p);const q=await p.evaluate(()=>document.querySelector('#q')?.value);
 ok(!(await p.$('#scrim'))&&q==='A question from a sermon on Psalm 23: Where is the valley of the shadow of death?'&&/I lack nothing/.test(st.sn.s2.body),tag+' Ask in the sheet saves the notes, closes the sheet and fills Ask');
 ok(!errs.length,tag+' no page errors '+errs.join(';'));await ctx.close()}

// 4. shared with the group: open questions go with the notes; a friend's questions can be saved
for(const [w,h,cs] of [[390,844,'light'],[1440,900,'dark']]){const tag=(w<800?'phone':'desk')+'-'+cs;
 const {ctx,p,errs}=await open({w,h,cs});
 await toJ(p);await p.click('.sn-item[data-sn="s1"]');await p.waitForTimeout(500);
 await p.click('#sn_sh');await p.waitForTimeout(1500);
 const m=await store(p,'gm/u_me');
 ok(JSON.stringify(m?.sm?.s1?.qs)==='["Why did the older brother stay outside?"]',tag+' sharing sends only the open questions: '+JSON.stringify(m?.sm?.s1?.qs));
 await p.click('#snQl [data-sqt="0"]');await p.waitForTimeout(1500);
 ok(!(await store(p,'gm/u_me'))?.sm?.s1?.qs,tag+' once looked into, it leaves the shared copy');
 await p.click('#snOk');await p.waitForTimeout(300);
 await toStudy(p);
 await p.evaluate(()=>{const d=document.querySelector('#gSm details[data-smk="u_a:sa1"]');d.open=true});await p.waitForTimeout(200);
 const g=await txt(p,'#gSm details[data-smk="u_a:sa1"]');
 ok(/Questions to look into/i.test(g)&&/What is manna\?/.test(g)&&/Why did many stop following him\?/.test(g),tag+' the group card shows a friend\'s questions: '+g.slice(0,200));
 const ax=await axe(p,'#gSm');ok(!ax.length,tag+' axe on group sermon notes '+ax.join(' '));
 await p.evaluate(()=>document.querySelector('#gSm details[data-smk="u_a:sa1"] .gsm-qs').scrollIntoView({block:'center'}));await shot(p,tag+'-4-group');
 await p.click('#gSm details[data-smk="u_a:sa1"] [data-smsave]');await p.waitForTimeout(400);
 const st=await LS(p);const cp=Object.values(st.sn).find(x=>x&&x.src==='u_a:sa1');
 ok(JSON.stringify(cp?.qs)==='[{"t":"What is manna?"},{"t":"Why did many stop following him?"}]',tag+' Save to my journal copies the questions: '+JSON.stringify(cp?.qs));
 ok(!errs.length,tag+' no page errors '+errs.join(';'));await ctx.close()}

// 5. feel: writing boxes grow as you write (CSS field-sizing, and the fallback)
for(const fb of [false,true]){const {ctx,p,errs}=await open({w:390,h:844,cs:'light',st:ST0});
 if(fb){await ctx.close();}
 const o=fb?await (async()=>{const ctx2=await b.newContext({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce',locale:'en-GB',serviceWorkers:'block'});
   await ctx2.addInitScript(()=>{const f=CSS.supports.bind(CSS);CSS.supports=(a,b)=>/field-sizing/.test(a+' '+(b||''))?false:f(a,b);addEventListener('DOMContentLoaded',()=>{const st=document.createElement('style');st.textContent='textarea.tgrow{field-sizing:fixed!important}';document.head.appendChild(st)})});
   await ctx2.addInitScript(st=>{if(!localStorage.getItem('lamp-state-v1'))localStorage.setItem('lamp-state-v1',JSON.stringify(st))},ST0);
   const p2=await ctx2.newPage();const e2=[];p2.on('pageerror',e=>e2.push(e.message));await p2.goto(base);await p2.waitForTimeout(1800);return {ctx:ctx2,p:p2,errs:e2}})():{ctx,p,errs};
 const P=o.p,tag=fb?'fallback':'css';
 await toJ(P);await P.click('#snNew');await P.waitForTimeout(400);
 const h0=await P.evaluate(()=>document.querySelector('#sn_body').offsetHeight);
 await P.focus('#sn_body');await P.keyboard.type(Array.from({length:14},(_,i)=>'Point '+(i+1)).join('\n'),{delay:2});await P.waitForTimeout(300);
 const h1=await P.evaluate(()=>{const t=document.querySelector('#sn_body');return {h:t.offsetHeight,sh:t.scrollHeight,ch:t.clientHeight,fs:getComputedStyle(t).fieldSizing}});
 ok(h1.h>h0+60&&h1.sh<=h1.ch+4,tag+` the sermon box grew with the text (${h0} → ${h1.h}) and does not scroll inside`);
 ok(fb||h1.fs==='content',tag+' uses CSS field-sizing where the browser has it: '+h1.fs);
 if(!fb)await shot(P,'phone-light-5-grow');
 await P.keyboard.type('\n'+Array.from({length:40},(_,i)=>'More '+i).join('\n'),{delay:0});await P.waitForTimeout(300);
 const h2=await P.evaluate(()=>({h:document.querySelector('#sn_body').offsetHeight,max:Math.round(innerHeight*.62)}));
 ok(h2.h<=h2.max+3,tag+` it stops at about 62% of the screen (${h2.h} ≤ ${h2.max}) and then scrolls`);
 await P.evaluate(()=>{document.querySelector('#scrim')?.remove();openExamen()});await P.waitForTimeout(400);
 ok(await P.evaluate(()=>document.querySelector('#exA')?.classList.contains('tgrow')),tag+' the evening look-back box grows too');
 ok(!o.errs.length,tag+' no page errors '+o.errs.join(';'));await o.ctx.close()}
console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASSED');await b.close();process.exit(fails?1:0)})();
