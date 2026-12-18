const {chromium}=require(process.env.PW);const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock.js','utf8');const AXE=fs.readFileSync(__dirname+'/axe/node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch();const base='http://127.0.0.1:8765/lamp.html';
const log=[];let fails=0;const ok=(c,m)=>{log.push((c?'PASS ':'FAIL ')+m);if(!c)fails++};
fs.mkdirSync(__dirname+'/s100',{recursive:true});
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
const shot=async(p,n)=>{await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/s100/${n}.png`})};
const ST0={done:{1:'2026-12-10T08:00:00+02:00'},settings:{onboarded:true,welcomed:true,intro:false,hsTip:1}};
const WJ=JSON.parse(fs.readFileSync(__dirname+'/../../lamp/bib/wj.json','utf8'));
const KJV=c=>JSON.parse(fs.readFileSync(`${__dirname}/../../lamp/bib/KJV/${c}.json`,'utf8'));
const WEBB=JSON.parse(fs.readFileSync(__dirname+'/../../lamp/bible.json','utf8'));
const webV=(b,c,v)=>{const parts=[];let cur=0;for(const blk of WEBB[b][c]){if(blk[0]==='h')continue;for(const [vv,t] of blk.slice(1)){if(vv)cur=vv;if(cur===v)parts.push(t)}}return parts.join(' ')};
const red=(t,r)=>r.map(([a,z])=>t.slice(a,z));
const lum=c=>{const m=c.match(/[\d.]+/g).map(Number).slice(0,3).map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*m[0]+.7152*m[1]+.0722*m[2]};
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const openCh=async(p,b,c,rt)=>{await p.evaluate(([b,c,rt])=>{state.settings.rt=rt;openPassage(passFor(b,c),false,0)},[b,c,rt]);await p.waitForFunction(()=>document.querySelector('#scr .v'),null,{timeout:15000});await p.waitForTimeout(600)};

// 1. data: ranges are inside their verses and fall on Jesus' words
{let bad=[],n={KJV:0,WEB:0};const kc={};
 for(const tr of ['KJV','WEB'])for(const [k,r] of Object.entries(WJ[tr])){const [b,c,v]=k.split('.');n[tr]++;
  const t=tr==='KJV'?(kc[b]||(kc[b]=KJV(b)))[c-1][v-1]:webV(b,c,+v);
  if(!t||!r.length||r.some(([a,z],i)=>!(a>=0&&z>a&&z<=t.length&&(i===0||a>=r[i-1][1]))))bad.push(tr+' '+k)}
 ok(n.KJV>=2000&&n.WEB>=1300&&!bad.length,`wj.json: ${n.KJV} KJV and ${n.WEB} WEB verses, every range inside its verse `+bad.slice(0,5));
 const kj=(k)=>{const [b,c,v]=k.split('.');return red(KJV(b)[c-1][v-1],WJ.KJV[k]||[])};
 ok(kj('JHN.11.25')[0].startsWith('I am the resurrection, and the life')&&!kj('JHN.11.25').join('').includes('Jesus said'),'KJV John 11:25: his words red, "Jesus said unto her" not');
 ok(!WJ.KJV['JHN.11.35']&&!WJ.KJV['MAT.1.1']&&!WJ.KJV['ROM.8.28'],'narrative and letters are not red');
 ok(kj('ACT.9.4').join('')==='Saul, Saul, why persecutest thou me?'&&kj('REV.22.16')[0].startsWith('I Jesus have sent'),'Acts 9:4 and Revelation 22:16 (the risen Jesus) are red');
 ok(kj('MAT.22.21').join('').startsWith('Render therefore unto Cesar')&&!kj('MAT.22.21').join('').includes('They say unto him'),'Matthew 22:21: lined up with Lamp\'s KJV spelling (Cesar)');
 const wb=red(webV('MRK',1,17),WJ.WEB['MRK.1.17']).join('');ok(wb.includes('Come after me')&&!wb.includes('Jesus said'),'WEB Mark 1:17: the saying, not the narration '+wb);
 let leak=0;for(const tr of ['KJV','WEB'])for(const [k,r] of Object.entries(WJ[tr])){const [b,c,v]=k.split('.');const t=tr==='KJV'?kc[b][c-1][v-1]:webV(b,c,+v);if(red(t,r).some(x=>/\bJesus\b/.test(x.replace(/\bI (am )?Jesus\b|\bJesus Christ\b/g,''))))leak++}
 ok(leak===0,'no narration about Jesus inside red ranges: '+leak);
 ok(kj('MAT.24.2').join('').startsWith('See ye not all these things')&&!WJ.KJV['LUK.7.1']&&!WJ.KJV['LUK.7.3'],'KJV file slips left out: Matthew 24:2 starts at his words, Luke 7:1-9 narration is not red')}

// 2. accuracy: the 56 questions about Jesus
{const Q=BANK.q.filter(x=>x.c==='jesus');const bad=[];for(const x of Q){const [bk,c,v]=x.ref.split('.');if(!(BSB(bk)[c-1]||[])[v-1])bad.push(x.ref)}
 ok(Q.length===56&&!bad.length,'jesus: all 56 refs are real BSB verses '+bad);
 const n=s=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'");
 ok(Q[23].ref==='MRK.11.7'&&n(BSB('MRK')[10][6]).includes('led the colt to jesus')&&n(BSB('MAT')[20][4]).includes('on a colt'),'the colt: Mark 11:7, Zechariah via Matthew 21:5');
 ok(n(BSB('LUK')[3][29]).includes('passed through the crowd and went on his way')&&Q[24].f.includes('passed through the crowd'),'Nazareth: Luke 4:30 words');
 ok(n(BSB('LUK')[23][30]).includes('disappeared from their sight')&&Q[33].f.includes('disappeared from their sight'),'Emmaus: Luke 24:31 words');
 ok(/Some early manuscripts do not have verses 43 and 44/.test(Q[44].f),'Luke 22:43–44 hedged');
 ok(n(BSB('MAT')[18][21]).includes('went away in sorrow')&&Q[49].f.includes('in sorrow'),'rich young man: Matthew 19:22 words');
 ok(Q.every(x=>x.a.length===4&&new Set(x.a).size===4),'each question has 4 different choices');
 ok(JSON.stringify(BANK)===JSON.stringify(JSON.parse(BANK2)),'source and deployed banks are the same')}

// 3. the reader on 4 sizes
for(const [w,h,cs,rm] of [[390,844,'light','no-preference'],[390,844,'dark'],[1440,900,'light'],[1440,900,'dark','no-preference']]){const tag=`${w}-${cs}`,dev=w<800?'phone':'desk';
 const {ctx,p,errs}=await open({w,h,cs,rm,st:ST0});
 await openCh(p,'MRK',1,'WEB');
 const r1=await p.evaluate(()=>[...document.querySelectorAll('#scr .wj')].map(s=>s.textContent));
 ok(r1.length>=5&&r1.join(' ').includes('The time is fulfilled')&&!r1.join(' ').includes('saying,'),tag+' WEB Mark 1: his words are red '+r1.length);
 const col=await p.evaluate(()=>{const s=document.querySelector('#scr .wj');let e=s,bg='';while(e){const c=getComputedStyle(e).backgroundColor;if(c&&!/rgba\(0, 0, 0, 0\)|transparent/.test(c)){bg=c;break}e=e.parentElement}return [getComputedStyle(s).color,bg,getComputedStyle(s.closest('.v')).color]});
 ok(ratio(col[0],col[1])>=4.5&&col[0]!==col[2],tag+' red passes AA on the page '+col+' '+ratio(col[0],col[1]).toFixed(2));
 await p.evaluate(()=>document.querySelector('#scr .wj').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-1-mark1-web`);
 await p.locator('#dText:visible,#rFont:visible').first().click();await p.waitForTimeout(500);
 const f=await p.evaluate(()=>{const b=[...document.querySelectorAll('#fontpop [data-wj]')];return b.map(x=>[x.textContent,x.getAttribute('aria-pressed'),Math.round(x.getBoundingClientRect().height)])});
 ok(f.length===2&&f[0][0]==='Red'&&f[0][1]==='true'&&f.every(x=>x[2]>=44),tag+' Text: Words of Jesus Red/Plain, Red on, 44 px '+JSON.stringify(f));
 await p.evaluate(()=>document.querySelector('#fontpop [data-wj]').closest('.field').scrollIntoView({block:'center'}));await shot(p,`${dev}-${cs}-2-text-setting`);
 const ax=await axe(p,'#fontpop');ok(!ax.length,tag+' axe: Text sheet '+ax);
 await p.click('#fontpop [data-wj="0"]');await p.waitForTimeout(900);
 ok(await p.evaluate(()=>!document.querySelector('#scr .wj')&&state.settings.wj===false&&document.querySelector('#scr').textContent.includes('The time is fulfilled')),tag+' Plain: no red, text unchanged');
 await p.click('#fontpop [data-wj="1"]');await p.waitForTimeout(900);
 ok(await p.evaluate(()=>document.querySelectorAll('#scr .wj').length>=5&&state.settings.wj===true),tag+' Red again');
 await p.keyboard.press('Escape');await p.waitForTimeout(300);
 if(w===390&&cs==='light'){
  // translation switch keeps the verse at the top in place
  await p.evaluate(()=>{document.querySelector('#scr .v[data-vn="30"]').scrollIntoView({block:'start'})});await p.waitForTimeout(500);const v0=await p.evaluate(()=>rposTop());
  await p.locator('#dText:visible,#rFont:visible').first().click();await p.waitForTimeout(400);await p.click('#fontpop [data-rt="KJV"]');await p.waitForTimeout(1500);
  const v1=await p.evaluate(()=>[rposTop(),R.tr,document.querySelectorAll('#scr .wj').length]);ok(v1[1]==='KJV'&&Math.abs(v1[0]-v0)<=1&&v1[2]>=5,'switching to KJV keeps verse '+v0+' at the top and shows red: '+v1);
  await shot(p,'phone-light-3-mark1-kjv');
  await openCh(p,'MAT',5,'KJV');const m5=await p.evaluate(()=>[...document.querySelectorAll('#scr .wj')].length);ok(m5>=40,'KJV Matthew 5 (Sermon on the Mount) is red '+m5);await shot(p,'phone-light-4-mat5-kjv');
  await openCh(p,'MAT',5,'BSB');ok(await p.evaluate(()=>!document.querySelector('#scr .wj')&&R.tr==='BSB'),'BSB has no red letters');
  await p.locator('#dText:visible,#rFont:visible').first().click();await p.waitForTimeout(400);await p.click('#fontpop [data-wj="0"]');await p.waitForTimeout(300);await p.click('#fontpop [data-wj="1"]');await p.waitForTimeout(700);
  ok(/has no red letters/.test(await p.evaluate(()=>document.querySelector('.toast')?.textContent||'')),'choosing Red in the BSB says to pick WEB or KJV');await p.keyboard.press('Escape');
  for(const pg of ['paper','night']){await p.evaluate(pg=>{state.settings.page=pg;const rd=document.querySelector('.reader');rd.classList.remove('pg-paper','pg-night');rd.classList.add('pg-'+pg)},pg);await openCh(p,'JHN',11,'KJV');
   const c=await p.evaluate(()=>{const s=document.querySelector('#scr .wj');return [getComputedStyle(s).color,getComputedStyle(document.querySelector('.reader')).backgroundColor]});ok(ratio(c[0],c[1])>=4.5,pg+' page: red passes AA '+c+' '+ratio(c[0],c[1]).toFixed(2));await shot(p,`phone-${pg}-5-john11`)}
  await p.evaluate(()=>{const rd=document.querySelector('.reader');rd.classList.remove('pg-paper','pg-night');state.settings.page='app'});
  // Listen reads the whole verse even when it has red words and a note
  await openCh(p,'MRK',1,'WEB');await p.evaluate(()=>{state.vn={'MRK.1.17':{ref:'Mark 1:17',t:'Follow',q:'',at:'2026-12-01T10:00:00Z',u:'2026-12-01T10:00:00Z'}};markSavedVerses()});
  ok(await p.evaluate(()=>!!document.querySelector('#scr .vn-mk')),'a verse note pen is on Mark 1:17');
  await p.evaluate(()=>openListen());await p.waitForTimeout(800);
  const l=await p.evaluate(()=>LSN.list.find(x=>x.v===17)?.t||'');ok(/^Jesus said to them, .Come after me, and I will make you into fishers for men/.test(l),'Listen reads all of verse 17 (red words and note pen): '+l);
  const l15=await p.evaluate(()=>LSN.list.find(x=>x.v===15)?.t||'');ok(l15.startsWith('and saying, ')&&l15.includes('Repent, and believe'),'Listen reads verse 15 whole: '+l15)}
 ok(!errs.length,tag+' no page errors '+errs.join(' | '));await ctx.close()}

// 4. offline: no red-letter file means plain text, no error
{const {ctx,p,errs}=await open({w:390,h:844,cs:'light',st:ST0});await ctx.route(/bib\/wj\.json/,r=>r.abort());
 await openCh(p,'MRK',1,'WEB');ok(await p.evaluate(()=>!document.querySelector('#scr .wj')&&document.querySelector('#scr').textContent.includes('The time is fulfilled')),'without wj.json the chapter still shows, in plain text');
 ok(!errs.length,'offline: no page errors '+errs.join(' | '));await ctx.close()}

console.log(log.join('\n'));console.log(fails?`${fails} FAILED`:'ALL PASS');await b.close();process.exit(fails?1:0)})();
