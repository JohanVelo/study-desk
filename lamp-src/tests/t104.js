const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
fs.mkdirSync(__dirname+'/s104',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s104/${n}.png`})};
const n=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'");
const VY=[["ISA.43.19","Something new"],["LAM.3.23","New every morning"],["PRO.3.5","Trust with all your heart"],["PSA.90.12","Number our days"],["PHP.3.14","Press on"],["2CO.5.17","A new creation"],["ISA.40.31","Renew their strength"],["JOS.1.9","Strong and courageous"],["MAT.6.33","Seek first"],["MIC.6.8","Walk humbly"],["ROM.12.2","Be transformed"],["PSA.16.11","The path of life"]];
const vt=k=>{const [b,c,v]=k.split('.');return n(BSB(b)[c-1][v-1]||'')};
// 1. accuracy: the 12 verses and Who said it 1-40 answer choices
{const lamp=fs.readFileSync(__dirname+'/../lamp/lamp.html','utf8');const X=JSON.parse('['+/const VY=\[([\s\S]*?)\]\];/.exec(lamp)[1]+']]');
 ok(X.length===12&&X.every((x,i)=>x[0]===VY[i][0]&&x[1]===VY[i][1]),'12 verses in order');
 for(const [k,l] of VY){const t=vt(k);const w=n(l).replace(/^the /,'').split(' ').filter(x=>x.length>2&&!['with','all'].includes(x));ok(t&&w.every(x=>t.includes(x)),`${k}: "${l}" is in the verse`)}
 const S=BANK.said;ok(S.length===120,'120 Who said it');
 const bad=S.filter(x=>x.alt.includes(x.who)||new Set(x.alt).size!==x.alt.length||x.alt.length!==3).map(x=>x.ref);ok(!bad.length,'answer never among the wrong choices '+bad);
 for(const x of S.slice(0,40)){const t=vt(x.ref);ok(t.includes(n(x.s).replace(/[.?!]$/,'').slice(0,24)),`said ${x.ref}: quote is in the verse`)}
 const q40=S.find(x=>x.ref==='1SA.18.7');ok(vt('1SA.21.11').includes('servants of achish')&&!q40.alt.includes('The Philistines')&&q40.alt.includes('The men of Jabesh'),'1 Samuel 18:7: the Philistines also quoted the song (21:11), so no longer a wrong choice');
 ok(BANK2.includes('"The men of Jabesh"'),'deployed bank has the fix')}
// 2. 28 Dec: choose a verse, at 4 sizes
const D28='2026-12-28T09:00:00+02:00';
for(const [dev,w,h] of [['phone',390,844],['desk',1440,900]])for(const cs of ['light','dark']){const tag=`${dev}-${cs}`;
 const {ctx,p,errs}=await open({w,h,cs,now:D28,st:{...ST,saved:{'JHN.3.16':{ref:'John 3:16',text:'For God so loved the world that He gave His one and only Son, that everyone who believes in Him shall not perish but have eternal life.',tr:'BSB',day:null,v:16,at:'2026-11-02T10:00:00Z'}}}});
 ok(/a verse for 2027/i.test(await txt(p,'#vyCard .kicker'))&&/choose a verse to carry/i.test(await txt(p,'#vyCard h2')),tag+' Today card offers a verse for 2027');
 await p.evaluate(()=>document.querySelector('#vyCard').scrollIntoView({block:'center'}));await shot(p,`${tag}-1-card`);
 let ax=await axe(p,'#vyCard');ok(!ax.length,tag+' axe: card '+ax);
 ok(await p.evaluate(()=>[...document.querySelectorAll('#vyCard button')].every(b=>b.getBoundingClientRect().height>=44)),tag+' card buttons 44 px');
 await p.click('#vyCard [data-vy]');await p.waitForSelector('#vyS');await p.waitForFunction(()=>!document.querySelector('#vyS .thinking'),null,{timeout:15000});
 ok(await p.evaluate(()=>document.querySelectorAll('#vyS .vy-o').length)===13,tag+' sheet: 12 verses + 1 saved verse');
 ok(/john 3:16/i.test(await txt(p,'#vyS .vy-sub + .vy-list')),tag+' saved verse offered');
 ok((await txt(p,'[data-vyo="PSA.16.11"] .vy-t')).includes('path of life'),tag+' BSB text loaded');
 ok(!(await txt(p,'[data-vyo="JOS.1.9"] .vy-t')).includes('\u201d'),tag+' Joshua 1:9 loses the stray closing quote');
 ok(await p.getAttribute('#vyGo','aria-disabled')==='true','go disabled before a pick');await p.click('#vyGo',{force:true});await p.waitForTimeout(200);ok(/pick a verse first/i.test(await txt(p,'#toast')),tag+' no pick: toast');
 await p.click('[data-vyo="PSA.16.11"]');ok(await p.getAttribute('[data-vyo="PSA.16.11"]','aria-pressed')==='true'&&/make psalm 16:11 my verse for 2027/i.test(await txt(p,'#vyGo')),tag+' pick shows on the button');
 await p.evaluate(()=>document.querySelector('[data-vyo="PSA.16.11"]').scrollIntoView({block:'center'}));await shot(p,`${tag}-2-sheet`);
 ax=await axe(p,'#vyS');ok(!ax.length,tag+' axe: sheet '+ax);
 const fb=await p.evaluate(()=>{const f=document.querySelector('.vy-foot').getBoundingClientRect(),s=document.querySelector('#scrim .sheet').getBoundingClientRect();return [Math.round(f.bottom-s.bottom),Math.round(f.width)]});ok(Math.abs(fb[0])<=2,tag+' sticky button sits at the sheet bottom '+fb);
 await p.click('#vyGo');await p.waitForTimeout(500);
 ok(!(await p.$('#vyS')),tag+' sheet closes');ok((await txt(p,'#vyCard .vy-q')).includes('path of life')&&/your verse for 2027/i.test(await txt(p,'#vyCard .kicker')),tag+' card shows the verse');
 const st=await p.evaluate(()=>[state.settings.vy?.[2027]?.k,JSON.parse(localStorage.getItem('lamp-state-v1')).settings.vy?.[2027]?.ref]);ok(st[0]==='PSA.16.11'&&st[1]==='Psalm 16:11',tag+' saved in settings.vy '+st);
 ok(/psalm 16:11 is your verse for 2027/i.test(await txt(p,'#toast')),tag+' toast');
 if(dev==='desk'){ok((await txt(p,'#railV')).includes('path of life')&&/psalm 16:11 · your verse for 2027/i.test(await txt(p,'#railR')),tag+' sidebar shows the verse');}
 await p.evaluate(()=>document.querySelector('#vyCard').scrollIntoView({block:'center'}));await p.waitForTimeout(500);await shot(p,`${tag}-3-chosen`);
 ax=await axe(p,'#vyCard');ok(!ax.length,tag+' axe: chosen card '+ax);
 await p.click('#vyCard [data-vym]');await p.waitForTimeout(200);ok(await p.evaluate(()=>!!state.saved['PSA.16.11']&&state.saved['PSA.16.11'].tr==='BSB')&&/in memorise/i.test(await txt(p,'#vyCard [data-vym]')),tag+' learn it by heart saves to Memorise');
 await p.evaluate(()=>setView('path'));await p.waitForTimeout(500);ok((await txt(p,'#vyPath .vy-q')).includes('path of life')&&!(await p.$('#vyPath [data-vyx]')),tag+' My path shows it (no hide button)');
 await p.evaluate(()=>document.querySelector('#vyPath').scrollIntoView({block:'center'}));await shot(p,`${tag}-4-path`);
 await p.click('#vyPath [data-vy]');await p.waitForSelector('#vyS');ok(await p.getAttribute('[data-vyo="PSA.16.11"]','aria-pressed')==='true'&&/right now it is psalm 16:11/i.test(await txt(p,'#vyS')),tag+' Change opens with it picked');
 ok(!errs.length,tag+' no page errors '+errs);await ctx.close()}
// 2b. a saved verse keeps its translation
{const {ctx,p}=await open({w:390,h:844,cs:'light',now:D28,st:{...ST,saved:{'JHN.3.16':{ref:'John 3:16',text:'For God so loved the world, that he gave his one and only Son',tr:'WEB',day:null,v:16,at:'2026-11-02T10:00:00Z'}}}});
 await p.click('#vyCard [data-vy]');await p.waitForSelector('#vyS');await p.click('[data-vyo="JHN.3.16"]');await p.click('#vyGo');await p.waitForTimeout(400);
 ok(/john 3:16 · web/i.test(await txt(p,'#vyCard .vy-ref'))&&(await p.evaluate(()=>state.settings.vy[2027].tr))==='WEB','saved verse keeps its translation (WEB)');await ctx.close()}
// 3. hide from Today
{const {ctx,p}=await open({w:390,h:844,cs:'light',now:D28});await p.click('#vyCard [data-vyx]');await p.waitForTimeout(900);ok(!(await p.$('#vyCard')),'X hides the card');ok(/hidden from today/i.test(await txt(p,'#toast')),'hide toast');
 await p.reload();await p.waitForTimeout(1800);ok(!(await p.$('#vyCard')),'stays hidden after reload');await p.evaluate(()=>setView('path'));await p.waitForTimeout(400);ok(/choose a verse/i.test(await txt(p,'#vyPath')),'My path still offers the choice');await ctx.close()}
// 4. edge dates
const VYS={...ST,settings:{...ST.settings,vy:{2027:{k:'LAM.3.23',ref:'Lamentations 3:23',t:'They are new every morning; great is Your faithfulness!',at:'2026-12-29T10:00:00Z'}}}};
for(const [now,st,exp] of [['2026-12-25T09:00:00+02:00',ST,[0,0,'Psalm 119:105']],['2026-12-26T06:00:00+02:00',ST,[1,1,'Psalm 119:105']],['2027-01-14T21:00:00+02:00',ST,[1,1,'Psalm 119:105']],['2027-01-15T09:00:00+02:00',ST,[0,0,'Psalm 119:105']],['2027-01-15T09:00:00+02:00',VYS,[0,1,'Lamentations 3:23']],['2027-06-10T09:00:00+02:00',VYS,[0,1,'Lamentations 3:23']],['2028-01-20T09:00:00+02:00',VYS,[0,0,'Psalm 119:105']],['2027-12-27T09:00:00+02:00',VYS,[1,1,'Lamentations 3:23']]]){
 const {ctx,p,errs}=await open({w:1440,h:900,cs:'light',now,st});const t=!!(await p.$('#vyCard'));await p.evaluate(()=>setView('path'));await p.waitForTimeout(400);const pa=!!(await p.$('#vyPath'));const r=await txt(p,'#railR');
 ok(+t===exp[0]&&+pa===exp[1]&&r.startsWith(exp[2])&&!errs.length,`${now.slice(0,10)} ${st===VYS?'(chosen)':''}: today ${t}, path ${pa}, sidebar "${r}"`);
 if(now.startsWith('2027-12-27'))ok(/a verse for 2028/i.test(await p.evaluate(()=>{setView('today');return document.querySelector('#vyCard .kicker')?.innerText||''})),'27 Dec 2027 offers 2028 while My path keeps 2027');await ctx.close()}
// 5. feel: one sheet changing into another eases in (motion on only)
for(const rm of ['no-preference','reduce']){const {ctx,p}=await open({w:390,h:844,cs:'light',rm,now:D28});
 const r=await p.evaluate(()=>{openSheet('<p>a</p><p>b</p>','First');openSheet('<p>c</p><p>d</p><p>e</p>','Second');return [document.getAnimations().filter(a=>a.id==='shsw').length,document.querySelector('#scrim .sheet').getAttribute('aria-label'),document.querySelector('#scrim .sheet').innerText.includes('c')]});
 ok((rm==='reduce'?r[0]===0:r[0]===3)&&r[1]==='Second'&&r[2],`sheet swap (${rm}): ${r}`);await ctx.close()}
console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASS');await b.close();process.exit(fails?1:0)})();
