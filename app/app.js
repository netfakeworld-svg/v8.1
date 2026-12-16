"use strict";
const LOGO_MARK="data:image/png;base64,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";
function hostPost(m){if(window.cpHost)window.cpHost.post(m);else hostPost(m)}
const NATIVE_WIN=!!(window.cpHost||(window.chrome&&window.chrome.webview)),NATIVE_AND=!!window.AndroidNative,HAS_CRYPTO=!!(window.crypto&&window.crypto.subtle);
/* ============ constants & helpers ============ */
const DEFAULT_30=[1,2,2,3,3,3,4,4,4,4,5,5,5,5,5,6,6,6,6,6,7,7,7,7,7,8,8,8,8,8];
const DEFAULT_RULES=["Followed my trading plan","Used a stop loss on every trade","No revenge trading","Risked no more than planned"];
const APP_VERSION="8.1";
const DEFAULT_DISCLAIMER="CentPipsTracker is a personal journaling and record-keeping tool. It does not provide financial, investment or trading advice, signals or recommendations. Trading leveraged products such as forex, gold and CFDs, including on cent accounts, carries a high risk of loss and is not suitable for everyone. Calculators, projections and insights are estimates only, and past performance does not guarantee future results. You are solely responsible for your own trading decisions. Only trade with money you can afford to lose.";
function fixedAbout(){const c=window.CP_ABOUT||{};const o=Object.assign({},DEFAULT_ABOUT);for(const k in o){if(typeof c[k]==="string")o[k]=c[k]}if(!o.disclaimer)o.disclaimer=DEFAULT_DISCLAIMER;return o}
const DEFAULT_ABOUT={author:"Kumail Abbas",name:"",tagline:"Trade with discipline. Grow with consistency.",bio:"I track every trading day against a clear plan: small daily targets, strict risk and honest journaling. CentPipsTracker is the tool I use to stay consistent on my cent account.",approach:"Starting with a cent account on a monthly plan. Small daily targets that step up through the month, fixed risk per trade, a pre-trade checklist and a written review every week.",markets:"",email:"",whatsapp:"+923264332435",youtube:"https://www.youtube.com/@Centpips",telegram:"",instagram:"",fiverr:"",website:"",disclaimer:DEFAULT_DISCLAIMER,photo:""};
const SOCIALS=[["youtube","YouTube","🎥"],["whatsapp","WhatsApp","💬"],["email","Email","✉️"],["telegram","Telegram","✈️"],["instagram","Instagram","📷"],["fiverr","Fiverr","💼"],["website","Website","🌐"]];
const MOODS=["😞","😕","😐","🙂","😄"],MOOD_NAMES=["Bad","Meh","Okay","Good","Great"];
const THEMES={centpips:"#2f8cff",gold:"#d4a937",midnight:"#2563eb",emerald:"#16a37a",purple:"#8b5cf6",sunset:"#e2703f",light:"#e5ebf5"};
const KEY="tradingDailyTracker_v4",KEY3="tradingDailyTracker_v3",OLD_KEY="tradingDailyTracker30_v2",OLD_START="tradingDailyTrackerStart_v2",OLD_THEME="tradingDailyTrackerTheme";
const MISTAKES=["FOMO","Revenge","Overtrading","Moved SL","Early exit","No plan"],TAGS=[...MISTAKES,"Good execution"];
const QUOTES=["Discipline is choosing what you want most over what you want now.","Protect your capital first; profits follow.","One good trade at a time. Follow the plan.","Small, consistent gains beat big risky bets.","If the setup isn't there, no trade is a good trade."];
const ICONS={
 list:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>',
 upload:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
 more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
 edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>',
 calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 chart:'<path d="M18 20V10M12 20V4M6 20v-6"/>',
 calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 19h2M14 19h2"/>',
 file:'<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',
 sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
 eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
 lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
 eyeoff:'<path d="M17.9 17.9A10.9 10.9 0 0112 20C5 20 1 12 1 12a18.5 18.5 0 015.1-5.9M9.9 4.2A9.1 9.1 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.2 3.2M1 1l22 22"/>'
};
const VIEWS=[["dashboard","Dashboard","grid","Home"],["journal","Journal","edit","Journal"],["trades","Trades","list","Trades"],["calendar","Calendar","calendar","Days"],["analytics","Performance Lab","chart","Lab"],["tools","Tools","calc","Tools"],["reports","Reports & data","file","Data"],["settings","Settings","sliders","Setup"],["about","About","info","About"]];
Object.assign(ICONS,CPX.icons);
CPX.views.slice().sort((a,b)=>a.at-b.at).forEach(v=>VIEWS.splice(Math.min(v.at,VIEWS.length),0,[v.id,v.title,v.icon,v.short]));
const $=id=>document.getElementById(id);
const svg=n=>`<svg class="ic" viewBox="0 0 24 24">${ICONS[n]}</svg>`;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=v=>{const n=Number(v);return Number.isFinite(n)?n:0};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const isoDate=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const parseDate=s=>{const [y,m,d]=String(s).split("-").map(Number);return new Date(y,(m||1)-1,d||1,12)};
const dateOk=s=>typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(parseDate(s));
const addDays=(s,n)=>{const d=parseDate(s);d.setDate(d.getDate()+n);return isoDate(d)};
const fmtLong=s=>parseDate(s).toLocaleDateString(undefined,{weekday:"long",year:"numeric",month:"short",day:"numeric"});
const fmtShort=s=>parseDate(s).toLocaleDateString(undefined,{month:"short",day:"numeric"});
const genTargets=(n,start,step,every)=>Array.from({length:n},(_,i)=>+(start+Math.floor(i/Math.max(1,every))*step).toFixed(2));
let PRIV=false;
function money(n){const S=db.settings,c=S.currency;if(PRIV)return"••••";const s=c.length>1?c+" ":c;return(n<0?"-":"")+s+Math.abs(n).toFixed(2)}
function moneyS(n){return(n>0?"+":"")+money(n)}
const cls=n=>n>0?"pos":n<0?"neg":"";

/* ============ data model ============ */
let db=freshDb(),view="dashboard",selected=1,draft=null,dirty=false,API=false,saveFailed=false,toastTimer=null;
function freshDb(){return{version:4,settings:{name:"Trader",currency:"$",startBalance:0,startDate:isoDate(new Date()),planDays:30,targets:DEFAULT_30.slice(),theme:"centpips",dailyLossLimit:0,maxTrades:0,rules:DEFAULT_RULES.slice(),privacy:false,onboarded:false,about:fixedAbout(),reminder:{on:false,time:"21:00"},cycleId:newId(),challenge:{locked:false,startedAt:""},security:{autoLockMin:5,lockOnHide:false,blockCapture:false,lastBackup:""}},records:{},archive:[],cashflow:[],reviews:{},ext:CPX.ext0()}}
function newId(){return Math.random().toString(36).slice(2,10)}
const N=()=>db.settings.planDays;
const T=d=>db.settings.targets[d-1]??0;
const dayDate=d=>addDays(db.settings.startDate,d-1);
const todayIdx=()=>Math.round((parseDate(isoDate(new Date()))-parseDate(db.settings.startDate))/864e5)+1;
const netOf=r=>num(r.profit)-num(r.loss);
const tradeCount=r=>Array.isArray(r.trades)&&r.trades.length?r.trades.length:num(r.tradeCount);

function cleanRecords(src,max=90){
  const out={};if(!src||typeof src!=="object")return out;
  for(const k of Object.keys(src)){
    const d=Number(k);if(!Number.isInteger(d)||d<1||d>max)continue;
    const r=src[k];if(!r||typeof r!=="object")continue;
    let trades=[],tc=0;
    if(Array.isArray(r.trades))trades=r.trades.slice(0,200).map(t=>({pair:String(t.pair||"").slice(0,12).toUpperCase(),side:t.side==="Sell"?"Sell":"Buy",lots:Math.max(0,num(t.lots)),pnl:+num(t.pnl).toFixed(2),note:String(t.note||"").slice(0,40),setup:["A+","A","B","C","Forced"].includes(t.setup)?t.setup:"",tag:TAGS.includes(t.tag)?t.tag:"",hr:Number.isInteger(t.hr)&&t.hr>=0&&t.hr<24?t.hr:-1,ep:Math.max(0,num(t.ep)),xp:Math.max(0,num(t.xp)),sl:Math.max(0,num(t.sl)),tp:Math.max(0,num(t.tp)),sess:String(t.sess||"").slice(0,12),exq:clamp(Math.round(num(t.exq)),0,5),emo:String(t.emo||"").slice(0,12),shotE:imgOk(t.shotE),shotX:imgOk(t.shotX),strat:String(t.strat||"").slice(0,30),src:(t.src==="mt"||(!t.tk&&/^MT\d[\w.\-]*$/.test(String(t.note||""))&&!t.src))?"mt":"",tk:String(t.tk||((!t.src&&/^MT\d[\w.\-]*$/.test(String(t.note||"")))?t.note:"")).slice(0,40),tm:String(t.tm||"").slice(0,19)})).map(t=>(t.src==="mt"&&t.tk&&t.note===t.tk)?Object.assign(t,{note:""}):t);
    else tc=Math.max(0,Math.round(num(r.trades)));
    let p=Math.max(0,num(r.profit)),l=Math.max(0,num(r.loss));
    if(trades.length){p=0;l=0;trades.forEach(t=>{if(t.pnl>0)p+=t.pnl;else l-=t.pnl})}
    out[d]={shotCount:clamp(Math.round(num(r.shotCount)),0,4),date:dateOk(r.date)?r.date:"",profit:+p.toFixed(2),loss:+l.toFixed(2),note:String(r.note||"").slice(0,400),mood:clamp(Math.round(num(r.mood)),0,5),rules:Array.isArray(r.rules)?r.rules.map(x=>String(x).slice(0,60)).slice(0,8):[],rulesTotal:clamp(Math.round(num(r.rulesTotal)),0,8),trades,tradeCount:tc,sess:String(r.sess||"").slice(0,20),mkt:String(r.mkt||"").slice(0,60),prep:String(r.prep||"").slice(0,300),mist:String(r.mist||"").slice(0,300),lesson:String(r.lesson||"").slice(0,300),review:String(r.review||"").slice(0,400)};
  }
  return out;
}
function cleanSettings(s,base){
  const o=base||freshDb().settings;if(!s||typeof s!=="object")return o;
  if(typeof s.name==="string"&&s.name.trim())o.name=s.name.trim().slice(0,40);
  if(typeof s.currency==="string"&&s.currency.trim())o.currency=s.currency.trim().slice(0,4);
  if(num(s.startBalance)>=0)o.startBalance=num(s.startBalance);
  if(dateOk(s.startDate))o.startDate=s.startDate;
  const pd=Math.round(num(s.planDays));o.planDays=pd>=5&&pd<=90?pd:(Array.isArray(s.targets)&&s.targets.length>=5&&s.targets.length<=90?s.targets.length:30);
  if(Array.isArray(s.targets)&&s.targets.length&&s.targets.every(x=>Number.isFinite(Number(x))&&Number(x)>=0)){o.targets=s.targets.map(Number);}
  else o.targets=o.planDays===30?DEFAULT_30.slice():genTargets(o.planDays,1,1,Math.max(1,Math.round(o.planDays/6)));
  while(o.targets.length<o.planDays)o.targets.push(o.targets[o.targets.length-1]||1);o.targets=o.targets.slice(0,o.planDays);
  if(Object.keys(THEMES).includes(s.theme))o.theme=s.theme;
  if(num(s.dailyLossLimit)>=0)o.dailyLossLimit=num(s.dailyLossLimit);
  if(num(s.maxTrades)>=0)o.maxTrades=Math.round(num(s.maxTrades));
  if(Array.isArray(s.rules))o.rules=s.rules.map(x=>String(x).trim().slice(0,60)).filter(Boolean).slice(0,8);
  o.privacy=!!s.privacy;o.onboarded=!!s.onboarded;
  o.about=fixedAbout();
  if(s.reminder&&typeof s.reminder==="object")o.reminder={on:!!s.reminder.on,time:/^\d{2}:\d{2}$/.test(s.reminder.time)?s.reminder.time:"21:00"};
  if(s.security&&typeof s.security==="object"){const q=s.security;o.security={autoLockMin:[0,1,5,15].includes(Number(q.autoLockMin))?Number(q.autoLockMin):5,lockOnHide:!!q.lockOnHide,blockCapture:!!q.blockCapture,lastBackup:dateOk(q.lastBackup)?q.lastBackup:""}}
  o.challenge={locked:!!(s.challenge&&s.challenge.locked),startedAt:(s.challenge&&dateOk(s.challenge.startedAt))?s.challenge.startedAt:""};
  if(typeof s.cycleId==="string"&&/^[\w-]{4,16}$/.test(s.cycleId))o.cycleId=s.cycleId;
  return o;
}
function cleanAbout(a,base){const o=Object.assign({},base);if(!a||typeof a!=="object")return o;
  for(const k of ["name","tagline","email","whatsapp","youtube","telegram","instagram","fiverr","website"])if(typeof a[k]==="string")o[k]=a[k].trim().slice(0,200);
  for(const [k,m] of [["bio",600],["approach",800],["markets",120],["disclaimer",1500]])if(typeof a[k]==="string")o[k]=a[k].trim().slice(0,m);
  if(!o.disclaimer)o.disclaimer=DEFAULT_DISCLAIMER;
  if(typeof a.photo==="string")o.photo=(/^data:image\/(jpeg|png|webp);base64,/.test(a.photo)&&a.photo.length<150000)?a.photo:"";
  return o}
function cleanCash(a){return Array.isArray(a)?a.slice(0,500).map(c=>c&&typeof c==="object"&&num(c.amount)>0?{id:num(c.id)||Date.now(),date:dateOk(c.date)?c.date:isoDate(new Date()),type:c.type==="withdrawal"?"withdrawal":"deposit",amount:+num(c.amount).toFixed(2),note:String(c.note||"").slice(0,40)}:null).filter(Boolean):[]}
function cleanReviews(a){const o={};if(a&&typeof a==="object")for(const k of Object.keys(a))if(/^(w\d{1,2}|all)$/.test(k)&&typeof a[k]==="string")o[k]=a[k].slice(0,1000);return o}
function normalize(obj){
  const d=freshDb();if(!obj||typeof obj!=="object")return d;
  const legacy=!obj.records&&!obj.settings;
  d.settings=cleanSettings(legacy?null:obj.settings,d.settings);
  d.records=cleanRecords(legacy?obj:obj.records,d.settings.planDays);
  if(Array.isArray(obj.archive))d.archive=obj.archive.slice(0,50).map(a=>{if(!a||typeof a!=="object")return null;
    const st=cleanSettings({planDays:a.planDays,targets:a.targets,startDate:a.startDate,currency:a.currency},freshDb().settings);
    return{id:num(a.id)||Date.now(),name:String(a.name||"Cycle").slice(0,50),savedAt:dateOk(a.savedAt)?a.savedAt:isoDate(new Date()),startDate:st.startDate,planDays:st.planDays,targets:st.targets,currency:st.currency,records:cleanRecords(a.records,st.planDays),cycleId:(typeof a.cycleId==="string"&&/^[\w-]{4,16}$/.test(a.cycleId))?a.cycleId:newId(),reviews:cleanReviews(a.reviews),cashflow:cleanCash(a.cashflow)}}).filter(Boolean);
  d.cashflow=cleanCash(obj.cashflow);d.reviews=cleanReviews(obj.reviews);d.ext=CPX.cleanExt(obj.ext);
  if(Object.keys(d.records).length||d.archive.length)d.settings.onboarded=true;
  return d;
}

/* ============ storage & security ============ */

/* ============ profiles ============ */
const PKEY="cp_profiles";
function profLoad(){
  let r=null;try{r=JSON.parse(NATIVE_WIN?(window.__CP_PROFILES||"null"):localStorage.getItem(PKEY))}catch(e){}
  if(!r||typeof r!=="object"||!Array.isArray(r.list))r={active:"main",list:[]};
  r.list=r.list.filter(p=>p&&/^[a-z0-9]{3,16}$/.test(p.id)).slice(0,20).map(p=>({id:p.id,name:String(p.name||"").slice(0,40),cids:Array.isArray(p.cids)?p.cids.filter(c=>typeof c==="string"&&/^[\w-]{4,16}$/.test(c)).slice(0,200):[]}));
  if(!r.list.length)r.list=[{id:"main",name:"",cids:[]}];
  if(!r.list.some(p=>p.id===r.active))r.active=r.list[0].id;
  return r;
}
let PROF=profLoad();const PID=PROF.active;
const dataKey=(id)=>(id||PID)==="main"?KEY:KEY+"_"+(id||PID);
function profSave(){const s=JSON.stringify(PROF);if(NATIVE_WIN){try{hostPost("profiles:"+s)}catch(e){}}else{try{localStorage.setItem(PKEY,s)}catch(e){}}}
function syncProf(){
  const me=PROF.list.find(p=>p.id===PID);if(!me||!db)return;
  const nm=db.settings.name,cids=[db.settings.cycleId,...db.archive.map(a=>a.cycleId)].filter(Boolean);
  if(me.name!==nm||JSON.stringify(me.cids)!==JSON.stringify(cids)){me.name=nm;me.cids=cids;profSave()}
}
const profName=()=>{const me=PROF.list.find(p=>p.id===PID);return(me&&me.name)||"Trader"};
function openProfiles(){renderProfiles();$("profDlg").showModal()}
function renderProfiles(){
  $("profList").innerHTML=PROF.list.map(p=>{const nm=p.name||"Trader",act=p.id===PID;
    return`<div class="prof-row"><div class="prof-av">${esc(nm.charAt(0).toUpperCase())}</div><div style="flex:1;min-width:0"><b>${esc(nm)}</b>${act?'<span class="lockchip" style="margin-left:8px;margin-bottom:0">Active</span>':""}</div>${act?"":`<button data-act="profSwitch" data-id="${p.id}">Switch</button><button class="danger ghost" data-act="profDel" data-id="${p.id}">Delete</button>`}</div>`}).join("");
}
async function switchProfile(id){
  if(!PROF.list.some(p=>p.id===id)||id===PID)return;
  await persistChain;PROF.active=id;profSave();
  if(NATIVE_WIN){try{hostPost("reload:")}catch(e){}}else location.reload();
}
async function addProfile(){
  if(PROF.list.length>=20){alert("You can have up to 20 profiles.");return}
  const nm=await askText("Name for the new profile:","");if(!nm||!nm.trim())return;
  const id=(newId()+newId()).replace(/[^a-z0-9]/g,"").slice(0,10);
  PROF.list.push({id,name:nm.trim().slice(0,40),cids:[]});await switchProfile(id);
}
async function delProfile(id){
  const p=PROF.list.find(x=>x.id===id);if(!p||id===PID)return;
  if(!await uiConfirm(`Delete the profile "${p.name||"Trader"}" and ALL its records permanently?`))return;
  const w=await askText("Type DELETE to confirm:");if(!w||w.trim().toUpperCase()!=="DELETE")return;
  p.cids.forEach(c=>shotsDeleteCycle(c));
  if(NATIVE_WIN){try{hostPost("delprofile:"+id)}catch(e){}}else{try{localStorage.removeItem(dataKey(id))}catch(e){}}
  PROF.list=PROF.list.filter(x=>x.id!==id);profSave();renderProfiles();toast("Profile deleted");
}
const SEC={key:null,salt:null,iter:310000,locked:false,disabledUntil:0};
let lastEnv=null,persistChain=Promise.resolve(),lockResolve=null,failN=0,lockBusy=false,lastAct=Date.now();
const te=new TextEncoder(),td=new TextDecoder();
const b64=u8=>{let s="";for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s)};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function deriveKey(pw,salt,iter){const km=await crypto.subtle.importKey("raw",te.encode(pw),"PBKDF2",false,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:iter,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["encrypt","decrypt"])}
async function encText(key,text){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,te.encode(text));return{iv:b64(iv),ct:b64(new Uint8Array(ct))}}
async function decText(key,o){return td.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:unb64(o.iv)},key,unb64(o.ct)))}
const isEnv=j=>!!j&&typeof j==="object"&&j.enc===1&&typeof j.salt==="string"&&typeof j.iv==="string"&&typeof j.ct==="string";
async function unlockWith(pw,env){const key=await deriveKey(pw,unb64(env.salt),env.iter||310000);const txt=await decText(key,env);return{key,salt:env.salt,iter:env.iter||310000,db:normalize(JSON.parse(txt))}}
function readRaw(){if(NATIVE_WIN)return typeof window.__CP_DATA==="string"?window.__CP_DATA:null;try{return localStorage.getItem(dataKey())}catch(e){return null}}
function loadLegacy(){
  let raw=null;try{raw=localStorage.getItem(KEY3)}catch(e){}
  if(raw){try{return normalize(JSON.parse(raw))}catch(e){}}
  const d=freshDb();
  try{const old=localStorage.getItem(OLD_KEY);if(old){d.records=cleanRecords(JSON.parse(old),30);d.settings.onboarded=true}
    const st=localStorage.getItem(OLD_START);if(dateOk(st))d.settings.startDate=st;
    const th=localStorage.getItem(OLD_THEME);if(THEMES[th])d.settings.theme=th;}catch(e){}
  return d;
}
function purgeLegacy(){try{[KEY3,OLD_KEY,OLD_START,OLD_THEME].forEach(k=>localStorage.removeItem(k))}catch(e){}}
async function loadData(){
  const raw=readRaw();
  if(raw){try{const j=JSON.parse(raw);if(isEnv(j))return{env:j};if(j&&(j.records||j.settings))return{db:normalize(j)}}catch(e){}}
  return{db:(NATIVE_WIN||PID!=="main")?freshDb():loadLegacy()};
}
async function writeOut(text){
  let out=text;
  if(SEC.key){const e=await encText(SEC.key,text);lastEnv={enc:1,v:1,kdf:"PBKDF2-SHA256",iter:SEC.iter,salt:SEC.salt,iv:e.iv,ct:e.ct};out=JSON.stringify(lastEnv)}
  let failed=false;
  if(NATIVE_WIN){try{hostPost("save:"+PID+"|"+out)}catch(e){failed=true}}
  else{try{localStorage.setItem(dataKey(),out)}catch(e){failed=true}}
  if(failed!==saveFailed){saveFailed=failed;renderBanner()}
}
function persist(){syncProf();const text=JSON.stringify(db);persistChain=persistChain.then(()=>writeOut(text)).catch(()=>{saveFailed=true;renderBanner()})}
/* app lock */
const bumpActivity=()=>{lastAct=Date.now()};
function showLockUI(msg){{const h=$("lock").querySelector(".hint");if(h)h.textContent=`Enter the password for “${profName()}”`}
  document.body.classList.add("locked");$("lock").style.display="flex";$("lockPw").value="";$("lockErr").textContent=msg||"";setTimeout(()=>$("lockPw").focus(),60);BIO.lockUI();LKP.show()}
function hideLockUI(){document.body.classList.remove("locked");$("lock").style.display="none"}
function lockCountdown(){const left=Math.ceil((SEC.disabledUntil-Date.now())/1000);if(left>0){$("lockGo").disabled=true;$("lockErr").textContent=`Too many attempts. Try again in ${left}s.`;setTimeout(lockCountdown,1000)}else{$("lockGo").disabled=false;$("lockErr").textContent=""}}
async function submitLock(){
  if(lockBusy||Date.now()<SEC.disabledUntil)return;const pw=$("lockPw").value;if(!pw||!lastEnv)return;lockBusy=true;$("lockGo").disabled=true;
  try{
    const r=await unlockWith(pw,lastEnv);
    SEC.key=r.key;SEC.salt=r.salt;SEC.iter=r.iter;SEC.locked=false;failN=0;hideLockUI();LKP.ok(pw);bumpActivity();
    if(lockResolve){const f=lockResolve;lockResolve=null;f(r.db)}else{renderAll()}
  }catch(e){if(window.__bioTry){window.__bioTry=false;BIO.clear()}failN++;$("lockPw").value="";$("lockErr").textContent="Wrong password.";LKP.fail();
    if(failN>=5){SEC.disabledUntil=Date.now()+Math.min(300,15*(failN-4))*1000;lockCountdown()}}
  lockBusy=false;if(Date.now()>=SEC.disabledUntil)$("lockGo").disabled=false;
}
function lockNow(){if(!SEC.key||SEC.locked)return;SEC.locked=true;persistChain.then(()=>showLockUI())}
function wipeAll(){
  try{[dataKey(),"centpips_lastnotify"].concat(PID==="main"?[KEY3,OLD_KEY,OLD_START,OLD_THEME]:[]).forEach(k=>localStorage.removeItem(k))}catch(e){}
  const me=PROF.list.find(p=>p.id===PID);
  if(PROF.list.length>1||NATIVE_WIN){((me&&me.cids)||[]).forEach(c=>shotsDeleteCycle(c))}else{try{indexedDB.deleteDatabase("centpips")}catch(e){}}
  if(NATIVE_WIN){try{hostPost("wipe:"+PID);setTimeout(()=>hostPost("reload:"),500)}catch(e){}return}
  setTimeout(()=>location.reload(),600);
}
function askSecret(title,msg,confirmIt){return new Promise(res=>{const d=$("secretDlg");$("secTitle").textContent=title;$("secMsg").textContent=msg;$("sec1").value="";$("sec2").value="";$("sec2wrap").hidden=!confirmIt;$("secErr").textContent="";
  const done=v=>{d.onclose=null;d.close();res(v)};
  $("secOk").onclick=()=>{const a=$("sec1").value;if(a.length<6){$("secErr").textContent="Use at least 6 characters. A longer passphrase is much stronger.";return}if(confirmIt&&a!==$("sec2").value){$("secErr").textContent="The two entries don't match.";return}done(a)};
  $("secCancel").onclick=()=>done(null);d.oncancel=()=>{d.onclose=null;res(null)};d.showModal();$("sec1").focus()})}
async function enableLock(pw){BIO.clear();LKP.setKind(pw);const salt=crypto.getRandomValues(new Uint8Array(16));const old=SEC.key;SEC.salt=b64(salt);SEC.iter=310000;SEC.key=await deriveKey(pw,salt,SEC.iter);await rekeyShots(old,SEC.key);purgeLegacy();persist();await persistChain;CPP.nt.add("security","App lock turned on","Your data is protected with your password.","settings")}
async function disableLock(){BIO.clear();await rekeyShots(SEC.key,null);SEC.key=null;SEC.salt=null;lastEnv=null;persist();await persistChain;CPP.nt.add("security","App lock turned off","Your data is no longer password protected.","settings")}
/* screenshots store (encrypted when the app lock is on) */
const shotsRaw=k=>idbTx("readonly",s=>s.get(k)).catch(()=>undefined);
async function shotsGet(k){const v=await shotsRaw(k);if(Array.isArray(v))return v;if(v&&v.e&&SEC.key){try{return JSON.parse(await decText(SEC.key,v))}catch(e){return[]}}return[]}
async function shotsSet(k,v){try{if(!v.length){await idbTx("readwrite",s=>s.delete(k));return}let val=v;if(SEC.key){const e=await encText(SEC.key,JSON.stringify(v));val={e:1,iv:e.iv,ct:e.ct}}await idbTx("readwrite",s=>s.put(val,k))}catch(e){}}
async function rekeyShots(from,to){const mine=[db.settings.cycleId,...db.archive.map(a=>a.cycleId)];for(const k of await shotsKeys()){if(!mine.some(c=>String(k).startsWith(c+"#")))continue;const v=await shotsRaw(k);let arr=null;try{if(Array.isArray(v))arr=v;else if(v&&v.e&&from)arr=JSON.parse(await decText(from,v))}catch(e){}
  if(!arr)continue;let val=arr;if(to){const e=await encText(to,JSON.stringify(arr));val={e:1,iv:e.iv,ct:e.ct}}await idbTx("readwrite",s=>s.put(val,k)).catch(()=>{})}}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2200)}
const storageText=()=>NATIVE_WIN?"Saved to a file in %APPDATA%\\CentPipsTracker with daily backups.":NATIVE_AND?"Stored privately inside this app. Other apps cannot read it.":"Stored in this browser on this device. Export a backup regularly.";

/* ============ statistics ============ */
function ctxOf(){return{records:db.records,targets:db.settings.targets,planDays:db.settings.planDays,startDate:db.settings.startDate}}
function stats(c){
  c=c||ctxOf();const Nn=c.planDays;
  const s={tags:{},hours:{},p:0,l:0,net:0,cnt:0,ach:0,winDays:0,lossDays:0,streak:0,bestStreak:0,planned:0,plannedToLast:0,lastRec:0,best:null,worst:null,maxDD:0,plan:[],equity:[],daily:[],dd:[],weekday:Array.from({length:7},()=>({s:0,c:0})),pairs:{},setups:{},tCount:0,tWins:0,tProfit:0,tLoss:0,moodSum:0,moodN:0,ruleOk:0,ruleTot:0,lossBreaches:0,sumWin:0,sumLoss:0};
  let eq=0,peak=0,run=0;
  for(let d=1;d<=Nn;d++){
    s.planned+=c.targets[d-1];s.plan.push(s.planned);const r=c.records[d];
    if(!r){s.daily.push(null);continue}
    s.lastRec=d;s.cnt++;const net=netOf(r),t=c.targets[d-1];
    s.p+=num(r.profit);s.l+=num(r.loss);s.net+=net;s.daily.push(net);
    if(net>=t){s.ach++;s.streak++;run++;s.bestStreak=Math.max(s.bestStreak,run)}else{s.streak=0;run=0}
    if(net>0){s.winDays++;s.sumWin+=net}else if(net<0){s.lossDays++;s.sumLoss+=-net}
    if(!s.best||net>s.best.net)s.best={d,net};if(!s.worst||net<s.worst.net)s.worst={d,net};
    const wd=parseDate(r.date||addDays(c.startDate,d-1)).getDay();s.weekday[wd].s+=net;s.weekday[wd].c++;
    if(r.mood){s.moodSum+=r.mood;s.moodN++}
    if(r.rulesTotal){s.ruleOk+=r.rules.length;s.ruleTot+=r.rulesTotal}
    (r.trades||[]).forEach(t=>{s.tCount++;if(t.pnl>0){s.tWins++;s.tProfit+=t.pnl}else s.tLoss+=-t.pnl;const k=t.pair||"—";const P=s.pairs[k]||(s.pairs[k]={n:0,w:0,net:0,lots:0});P.n++;if(t.pnl>0)P.w++;P.net+=t.pnl;P.lots+=t.lots;const sk=t.setup||"Unrated",Q=s.setups[sk]||(s.setups[sk]={n:0,w:0,net:0});Q.n++;if(t.pnl>0)Q.w++;Q.net+=t.pnl;if(t.tag){const G=s.tags[t.tag]||(s.tags[t.tag]={n:0,net:0});G.n++;G.net+=t.pnl}if(t.hr>=0){const Hh=s.hours[t.hr]||(s.hours[t.hr]={n:0,w:0,net:0});Hh.n++;if(t.pnl>0)Hh.w++;Hh.net+=t.pnl}});
  }
  for(let d=1;d<=Nn;d++){const r=c.records[d];if(d<=s.lastRec){if(r)eq+=netOf(r);s.equity.push(eq);peak=Math.max(peak,eq);s.dd.push(-(peak-eq));s.maxDD=Math.max(s.maxDD,peak-eq)}}
  s.plannedToLast=s.lastRec?s.plan[s.lastRec-1]:0;
  s.avg=s.cnt?s.net/s.cnt:0;s.pf=s.l>0?s.p/s.l:(s.p>0?Infinity:0);
  s.winRate=s.cnt?s.winDays/s.cnt:0;s.avgWin=s.winDays?s.sumWin/s.winDays:0;s.avgLoss=s.lossDays?s.sumLoss/s.lossDays:0;
  s.expectancy=s.avg;s.discipline=s.ruleTot?s.ruleOk/s.ruleTot:null;s.mood=s.moodN?s.moodSum/s.moodN:null;
  return s;
}
function lossBreaches(){const L=db.settings.dailyLossLimit;return L>0?Object.values(db.records).filter(r=>num(r.loss)>L).length:0}
const fmtPF=v=>v===Infinity?"∞":v?v.toFixed(2):"—";

/* ============ charts ============ */
const cssPal=()=>{const cs=getComputedStyle(document.documentElement),g=n=>cs.getPropertyValue(n).trim();return{text:g("--muted"),line:g("--line"),green:g("--green"),red:g("--red"),accent:g("--accent2"),amber:g("--amber"),bg:g("--panel")}};
const PRINT_PAL={text:"#64748b",line:"#e3e9f1",green:"#0f8f63",red:"#c9304d",accent:"#2563eb",amber:"#b7791f",bg:"#fff"};
function prep(c,w,h){const dpr=window.devicePixelRatio||1;c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);const x=c.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);x.font="11px 'Segoe UI',Roboto,Arial";return x}
function yfmt(range){const dec=range<8?2:range<80?1:0;return v=>PRIV?"":(Math.abs(v)>=10000?(v/1000).toFixed(1)+"k":v.toFixed(dec))}
function attachTip(c){if(c._tip)return;c._tip=1;const tip=$("tip");
  const f=e=>{const r=c.getBoundingClientRect(),t=e.touches?e.touches[0]:e,mx=t.clientX-r.left,pts=c._pts||[];let b=null,bd=1e9;for(const p of pts){const dd=Math.abs(p.x-mx);if(dd<bd){bd=dd;b=p}}
    if(b&&bd<46){tip.textContent=b.t;tip.style.display="block";tip.style.left=Math.max(6,Math.min(innerWidth-190,t.clientX+12))+"px";tip.style.top=Math.max(6,t.clientY-38)+"px"}else tip.style.display="none"};
  c.addEventListener("mousemove",f);c.addEventListener("touchstart",f,{passive:true});c.addEventListener("touchmove",f,{passive:true});c.addEventListener("mouseleave",()=>tip.style.display="none");c.addEventListener("touchend",()=>{clearTimeout(c._tt);c._tt=setTimeout(()=>tip.style.display="none",1300)});c.addEventListener("touchcancel",()=>tip.style.display="none")}
function axes(x,o,w,h,mn,mx,n,P,L,Tp,B,R){
  const pw=w-L-R,ph=h-Tp-B,f=yfmt(mx-mn);x.strokeStyle=P.line;x.fillStyle=P.text;x.lineWidth=1;x.textAlign="right";
  for(let k=0;k<=4;k++){const v=mn+(mx-mn)*k/4,y=Tp+ph*(1-k/4);x.beginPath();x.moveTo(L,y);x.lineTo(w-R,y);x.stroke();x.fillText((o.yFmt||f)(v),L-7,y+4)}
  if(mn<0&&mx>0){const y=Tp+ph*(1-(0-mn)/(mx-mn));x.strokeStyle=P.text;x.globalAlpha=.55;x.beginPath();x.moveTo(L,y);x.lineTo(w-R,y);x.stroke();x.globalAlpha=1}
  x.textAlign="center";x.fillStyle=P.text;const step=Math.max(1,Math.ceil(n/8));o.labels.forEach((lb,i)=>{if((i%step===0&&(n-1-i>=step*.7||i===n-1))||i===n-1&&(n-1)%step===0||i===n-1&&step===1||i===n-1&&n-1-(Math.floor((n-1)/step)*step)>=step*.7)x.fillText(lb,n>1?L+pw*(o.bars?(i+.5)/n:i/(n-1)):L+pw/2,h-9)});
}
function lineChart(c,o,P,W,H){
  P=P||cssPal();const w=W||c.clientWidth,h=H||c.clientHeight;if(!w||!h)return;const x=prep(c,w,h),n=o.labels.length;if(!n)return;
  const L=50,R=12,Tp=12,B=26,pw=w-L-R,ph=h-Tp-B;let vals=[0];o.series.forEach(s=>s.data.forEach(v=>{if(v!=null)vals.push(v)}));
  let mn=Math.min(...vals),mx=Math.max(...vals);if(mx===mn){mx+=1;mn-=1}const pad=(mx-mn)*.07;if(mx>0)mx+=pad;if(mn<0)mn-=pad;
  axes(x,o,w,h,mn,mx,n,P,L,Tp,B,R);
  const X=i=>n>1?L+pw*i/(n-1):L+pw/2,Y=v=>Tp+ph*(1-(v-mn)/(mx-mn)),y0=Y(Math.max(mn,Math.min(0,mx)));
  o.series.forEach(s=>{
    x.save();x.lineJoin="round";x.lineWidth=s.width||2.4;x.strokeStyle=s.color;if(s.dash)x.setLineDash(s.dash);
    let started=false;x.beginPath();s.data.forEach((v,i)=>{if(v==null){started=false;return}started?x.lineTo(X(i),Y(v)):x.moveTo(X(i),Y(v));started=true});x.stroke();x.setLineDash([]);
    if(s.fill){const last=s.data.reduce((a,v,i)=>v!=null?i:a,-1);if(last>0){const g=x.createLinearGradient(0,Tp,0,Tp+ph);g.addColorStop(0,s.color+"55");g.addColorStop(1,s.color+"00");x.fillStyle=g;x.beginPath();x.moveTo(X(0),y0);s.data.forEach((v,i)=>{if(v!=null&&i<=last)x.lineTo(X(i),Y(v))});x.lineTo(X(last),y0);x.closePath();x.fill()}}
    if(s.dots){x.fillStyle=s.color;s.data.forEach((v,i)=>{if(v!=null){x.beginPath();x.arc(X(i),Y(v),n>20?2.2:3.2,0,7);x.fill()}})}
    x.restore()});
  if(!W){c._pts=o.labels.map((lb,i)=>({x:X(i),t:lb+": "+o.series.filter(s=>s.data[i]!=null).map(s=>s.name+" "+money(s.data[i])).join(" · ")}));attachTip(c)}
}
function barChart(c,o,P,W,H){
  P=P||cssPal();const w=W||c.clientWidth,h=H||c.clientHeight;if(!w||!h)return;const x=prep(c,w,h),n=o.labels.length;if(!n)return;
  const L=50,R=10,Tp=12,B=26,pw=w-L-R,ph=h-Tp-B;let vals=[0];o.values.forEach(v=>{if(v!=null)vals.push(v)});
  let mn=Math.min(...vals),mx=Math.max(...vals);if(mx===mn)mx=mn+1;const pad=(mx-mn)*.08;if(mx>0)mx+=pad;if(mn<0)mn-=pad;
  o.bars=true;axes(x,o,w,h,mn,mx,n,P,L,Tp,B,R);
  const Y=v=>Tp+ph*(1-(v-mn)/(mx-mn)),y0=Y(0),bw=Math.max(2,pw/n*.62);
  o.values.forEach((v,i)=>{if(v==null)return;const cx=L+pw*(i+.5)/n,yy=Y(v);x.fillStyle=o.color(v,i,P);const top=Math.min(yy,y0),hh=Math.max(1.5,Math.abs(yy-y0));
    x.beginPath();if(x.roundRect)x.roundRect(cx-bw/2,top,bw,hh,3);else x.rect(cx-bw/2,top,bw,hh);x.fill()});
  if(!W){c._pts=o.labels.map((lb,i)=>({x:L+pw*(i+.5)/n,t:o.values[i]==null?lb+": —":lb+": "+(o.fmt?o.fmt(o.values[i]):moneyS(o.values[i]))}));attachTip(c)}
}
function donut(c,o,P){
  P=P||cssPal();const w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const x=prep(c,w,h);
  const r=Math.min(w*.25,h/2-8),cx=Math.min(w*.3,w/2),cy=h/2,tot=o.parts.reduce((a,p)=>a+p.v,0);
  x.lineWidth=r*.34;x.lineCap="butt";
  if(!tot){x.strokeStyle=P.line;x.beginPath();x.arc(cx,cy,r*.83,0,7);x.stroke()}
  else{let a=-Math.PI/2;o.parts.forEach(p=>{if(!p.v)return;const da=p.v/tot*Math.PI*2;x.strokeStyle=p.color;x.beginPath();x.arc(cx,cy,r*.83,a,a+da-(o.parts.filter(q=>q.v).length>1?.03:0));x.stroke();a+=da})}
  x.fillStyle=getComputedStyle(document.documentElement).getPropertyValue("--text");x.textAlign="center";x.font="700 22px 'Segoe UI',Roboto,Arial";x.fillText(o.center,cx,cy+3);x.font="11px 'Segoe UI',Roboto,Arial";x.fillStyle=P.text;x.fillText(o.sub,cx,cy+19);
  x.textAlign="left";let ly=cy-o.parts.length*11+6;const lx=cx+r+18;o.parts.forEach(p=>{x.fillStyle=p.color;x.beginPath();x.arc(lx,ly-4,4.5,0,7);x.fill();x.fillStyle=P.text;x.font="11.5px 'Segoe UI',Roboto,Arial";x.fillText(p.label+" · "+p.v,lx+11,ly);ly+=22});
}

/* ============ chrome (nav, header, banner) ============ */
function buildNav(){
  $("sideNav").innerHTML=VIEWS.map(([id,t,ic])=>`<button class="nav-item" data-act="goto" data-v="${id}">${svg(ic)}<span>${t}</span></button>`).join("");
  $("botNav").innerHTML=VIEWS.filter(v=>["dashboard","journal","trades","analytics"].includes(v[0])).map(([id,t,ic,sh])=>`<button data-act="goto" data-v="${id}">${svg(ic)}<span>${sh}</span></button>`).join("")+`<button id="moreBtn">${svg("more")}<span>More</span></button>`;
}
function renderChrome(){
  $("lockBtn").innerHTML=svg("lock");$("lockBtn").style.display=SEC.key?"":"none";
  const S=db.settings;$("sideBrand").textContent="by "+S.about.author;document.title=`CentPipsTracker by ${S.about.author} · ${S.name}`;$("profBtn").textContent="👤 "+S.name;$("profBtn2").textContent="👤 "+S.name;
  document.querySelectorAll("[data-act=goto]").forEach(b=>b.classList.toggle("active",b.dataset.v===view));
  const st=stats(),t=todayIdx(),dayNow=clamp(t,1,N()),pct=clamp(st.net/st.planned*100||0,0,100);
  $("sidePlan").innerHTML=`${S.challenge.locked?`<span class="lockchip">🔒 Challenge #${db.archive.length+1}</span>`:""}<b>${t>=1&&t<=N()?`Day ${t} of ${N()}`:t>N()?"Plan finished":"Plan not started"}</b><small>${esc(fmtShort(dayDate(dayNow)))} · target ${money(T(dayNow))}</small><div class="meter" style="margin-top:8px"><div style="width:${pct}%"></div></div><small style="margin-top:5px">${pct.toFixed(0)}% of plan · net ${money(st.net)}</small>`;
  const eye=PRIV?svg("eyeoff"):svg("eye");$("privacyBtn").innerHTML=eye+`<span style="margin-left:8px">${PRIV?"Amounts hidden":"Hide amounts"}</span>`;$("privacyBtn2").innerHTML=eye;
  $("footer").textContent=QUOTES[new Date().getDate()%QUOTES.length]+"  —  "+storageText();
  document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()||"#0a1020";
  const titles=Object.assign({},CPX.titles,{trades:["Trades","Every trade, manual or from MetaTrader, plus MT4 / MT5 import"],tools:["Tools","Calculators, Risk Lab and live market sessions"],dashboard:["Dashboard",S.challenge.locked?`Challenge #${db.archive.length+1} · locked · welcome back, ${S.name}`:`Welcome back, ${S.name}`],journal:["Journal","Log your trades, mood and lessons"],calendar:["Calendar",`${N()}-day plan · starts ${fmtShort(S.startDate)}`],analytics:["Performance Lab","Historical results, charts and breakdowns from your own records"],tools:["Tools","Calculators, Risk Lab and live market sessions"],reports:["Reports & data","Exports, backups and plan cycles"],settings:["Settings","Profile, plan, risk rules and theme"],about:["About","The app, the trader and important notices"]});
  $("viewTitle").textContent=titles[view][0];$("viewSub").textContent=titles[view][1];
  renderBanner();
}
function backupDue(){const n=Object.keys(db.records).length;if(n<3)return false;const lb=db.settings.security.lastBackup;return!lb||(Date.now()-parseDate(lb).getTime())/864e5>=7}
function renderBanner(){const t=todayIdx(),lb=db.settings.security.lastBackup;$("banner").innerHTML=(saveFailed?`<div class="banner">⚠ Could not save your data. Export a backup now (Reports → Export backup).</div>`:"")+(reminderDue()?`<div class="banner">⏰ You haven't logged today yet. <button class="primary" style="padding:4px 12px;margin-left:8px" data-act="openDay" data-d="${t}">Log now</button></div>`:"")+(backupDue()?`<div class="banner">💾 Back up your data. ${lb?"Last backup: "+esc(lb)+".":"You haven't made a backup yet."} <button class="primary" style="padding:4px 12px;margin-left:8px" data-act="backup">Export now</button></div>`:"")}

/* ============ dashboard ============ */
function rDash(){
  rChallengeCard();
  const st=stats(),S=db.settings,n=N();
  const k=(l,v,sub,c)=>`<div class="kpi"><span class="eyebrow">${l}</span><strong class="${c||""}">${v}</strong><small>${sub}</small></div>`;
  const diff=st.net-st.plannedToLast;
  $("dashKpis").innerHTML=
   k("Net P/L",moneyS(st.net),st.cnt?(diff>=0?money(diff)+" ahead of plan":money(-diff)+" behind plan"):"No days logged yet",cls(st.net))+
   k(hasBalance()?"Balance":"Planned total",hasBalance()?money(curBalance()):money(st.planned),hasBalance()?(()=>{const t=cfTotals();return"Start "+money(S.startBalance)+(t.d||t.w?` · +${money(t.d)} −${money(t.w)}`:"")})():"Over "+n+" days","")+
   k("Win rate",st.cnt?Math.round(st.winRate*100)+"%":"—",`${st.winDays} up · ${st.lossDays} down days`,"")+
   k("Profit factor",fmtPF(st.pf),"Profit ÷ losses",st.pf>=1.5?"pos":st.pf&&st.pf<1?"neg":"")+
   k("Target streak",st.streak+(st.streak===1?" day":" days"),"Best "+st.bestStreak,"")+
   k("Targets hit",`${st.ach} / ${st.cnt}`,`${n-st.cnt} days to go`,"");
  const pLabels=Array.from({length:n},(_,i)=>"D"+(i+1));
  lineChart($("cEquity"),{labels:pLabels,series:[{name:"Plan",data:st.plan,color:cssPal().text,dash:[5,5],width:1.6},{name:"Actual",data:pLabels.map((_,i)=>i<st.equity.length?st.equity[i]:null),color:cssPal().green,fill:true,dots:true}]});
  barChart($("cDaily"),{labels:pLabels,values:st.daily,color:(v,i,P)=>v<0?P.red:(v>=T(i+1)?P.green:P.amber)});
  // today card
  const t=todayIdx(),tc=$("todayCard");
  if(t<1||t>n){tc.innerHTML=`<div class="eyebrow">Today</div><h2 style="margin:6px 0">${t<1?"Plan starts "+esc(fmtShort(S.startDate)):"Plan finished 🎉"}</h2><div class="hint">${t<1?"Change the start date in Settings if you want to begin sooner.":"Archive this cycle in Reports and start a new one."}</div><div class="actions"><button class="primary" data-act="goto" data-v="${t<1?"settings":"reports"}">${t<1?"Open settings":"Open reports"}</button></div>`}
  else{const r=db.records[t],tg=T(t),net=r?netOf(r):0,pc=clamp(net/tg*100||0,0,100);
    const chip=!r?`<span class="chip">Not logged</span>`:net>=tg?`<span class="chip good">Target hit</span>`:net<0?`<span class="chip bad">Loss day</span>`:`<span class="chip neutral">Below target</span>`;
    tc.innerHTML=`<div class="card-h"><div><div class="eyebrow">Today · Day ${t} of ${n}</div><div class="hint">${esc(fmtLong(dayDate(t)))}</div></div>${chip}</div><div class="target">${money(tg)}</div><div class="hint">daily target</div><div class="meter" style="margin:14px 0 6px"><div style="width:${pc}%"></div></div><div class="hint">${r?`Net ${moneyS(net)} · ${pc.toFixed(0)}% of target`:"Log your result to track progress."}</div><div class="actions"><button class="primary" data-act="openDay" data-d="${t}">${r?"Edit today":"Log today"}</button></div>`}
  // insights
  const ins=[];
  if(!st.cnt)ins.push(["","Log your first trading day to unlock insights."]);
  else{
    ins.push([diff>=0?"good":"bad",diff>=0?`You're ${money(diff)} ahead of plan after day ${st.lastRec}.`:`You're ${money(-diff)} behind plan after day ${st.lastRec}.`]);
    if(st.lastRec<n){const proj=st.net+st.avg*(n-st.lastRec);ins.push(["",`At ${money(st.avg)}/day you'd finish near ${money(proj)} vs ${money(st.planned)} planned.`])}
    if(st.streak>=2)ins.push(["good",`${st.streak}-day target streak. Keep the routine going.`]);
    if(st.cnt>=3&&st.pf>0&&st.pf<1)ins.push(["bad",`Losses outweigh profits (profit factor ${fmtPF(st.pf)}). Tighten risk.`]);
    const wd=st.weekday.map((w,i)=>({i,a:w.c?w.s/w.c:null,c:w.c})).filter(w=>w.a!=null);
    if(st.cnt>=4&&wd.length>1){const b=wd.reduce((a,w)=>w.a>a.a?w:a),w=wd.reduce((a,x)=>x.a<a.a?x:a);ins.push(["",`Best weekday: ${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][b.i]} (${money(b.a)} avg). Weakest: ${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][w.i]}.`])}
    if(st.discipline!=null)ins.push([st.discipline>=.8?"good":st.discipline<.5?"warn":"",`Rule discipline: ${Math.round(st.discipline*100)}% of checklist items followed.`]);
    const lb=lossBreaches();if(lb)ins.push(["warn",`Daily loss limit was exceeded on ${lb} day${lb>1?"s":""}.`]);
  }
  $("insights").innerHTML=ins.map(([c,t])=>`<li class="${c}">${esc(t)}</li>`).join("");
  // recent
  const recent=Object.keys(db.records).map(Number).sort((a,b)=>b-a).slice(0,7);
  $("recentTbl").innerHTML=`<tr><th>Day</th><th>Date</th><th>Target</th><th>Net</th><th>Result</th><th>Trades</th><th>Mood</th></tr>`+(recent.length?recent.map(d=>{const r=db.records[d],net=netOf(r),tg=T(d);
    return`<tr class="click" data-act="openDay" data-d="${d}"><td>Day ${d}</td><td>${esc(fmtShort(r.date||dayDate(d)))}</td><td>${money(tg)}</td><td class="${cls(net)}">${moneyS(net)}</td><td><span class="chip ${net>=tg?"good":net<0?"bad":"neutral"}">${net>=tg?"Target hit":net<0?"Loss":"Below target"}</span></td><td>${tradeCount(r)||"—"}${r.shotCount?" 📷":""}</td><td>${r.mood?MOODS[r.mood-1]:"—"}</td></tr>`}).join(""):`<tr><td colspan="7" style="text-align:center;color:var(--muted)">No days logged yet.</td></tr>`);
}

/* ============ journal ============ */
function newDraft(d){const r=db.records[d];return r?JSON.parse(JSON.stringify(r)):{date:dayDate(d),profit:"",loss:"",note:"",mood:0,rules:[],rulesTotal:db.settings.rules.length,trades:[],tradeCount:0}}
function loadDraft(){draft=newDraft(selected);draft.shots=[];draft.shotsLoaded=false;dirty=false;const tok=draft,key=shotKey(db.settings.cycleId,selected);shotsGet(key).then(a=>{if(draft===tok){draft.shots=a;draft.shotsLoaded=true;if(view==="journal")renderShots()}})}
function draftTotals(){
  if(draft.trades.length){let p=0,l=0;draft.trades.forEach(t=>{const v=num(t.pnl);if(v>0)p+=v;else l-=v});return{p:+p.toFixed(2),l:+l.toFixed(2),auto:true}}
  return{p:num(draft.profit),l:num(draft.loss),auto:false};
}
async function selectDay(d,force){
  d=clamp(d,1,N());if(d===selected&&draft&&!force)return;
  if(dirty&&!await uiConfirm("You have unsaved changes for this day. Discard them?"))return;
  selected=d;loadDraft();if(view==="journal")rJournal();else renderAll();
}
async function openDay(d){if(dirty&&d!==selected&&!await uiConfirm("You have unsaved changes for this day. Discard them?"))return;selected=clamp(d,1,N());loadDraft();goto("journal")}
function rJournal(){
  if(!draft)loadDraft();const S=db.settings,n=N();
  $("dayStrip").innerHTML=Array.from({length:n},(_,i)=>{const d=i+1,r=db.records[d],net=r?netOf(r):0;const c=r?(net>=T(d)?" done":net<0?" loss":" partial"):"";
    return`<div class="chipday${d===selected?" active":""}${c}" data-act="selDay" data-d="${d}" id="cd${d}"><span>${esc(fmtShort(dayDate(d)))}</span><b>Day ${d}</b></div>`}).join("");
  const act=$("cd"+selected);if(act&&act.scrollIntoView)act.scrollIntoView({block:"nearest",inline:"center"});
  $("jTitle").textContent=`Day ${selected} of ${n}`;$("jDate").textContent=fmtLong(draft.date||dayDate(selected));$("jTarget").textContent=money(T(selected));
  $("jDateIn").value=draft.date||dayDate(selected);$("jProfit").value=draft.profit;$("jLoss").value=draft.loss;$("jNote").value=draft.note;
  $("jMoods").innerHTML=MOODS.map((m,i)=>`<button class="mood${draft.mood===i+1?" on":""}" data-act="mood" data-m="${i+1}" title="${MOOD_NAMES[i]}">${m}</button>`).join("");
  $("jRules").innerHTML=S.rules.length?S.rules.map((r,i)=>`<label class="rule"><input type="checkbox" data-rule="${i}" ${draft.rules.includes(r)?"checked":""}> ${esc(r)}</label>`).join(""):`<div class="hint">No checklist yet — add rules in Settings.</div>`;
  $("jPrev").disabled=selected<=1;$("jNext").disabled=selected>=n;
  renderTrades();renderShots();journalLive();
  $("jSaved").textContent=db.records[selected]?(dirty?"Unsaved changes":"Saved"):"Not saved yet";CPP.jfill();
}
function renderTrades(){
  const tr=draft.trades;
  $("tradeTbl").innerHTML=`<tr><th>Pair</th><th>Side</th><th>Setup</th><th>Tag</th><th>Lots</th><th>Result</th><th>Note</th><th></th></tr>`+(tr.length?tr.map((t,i)=>`<tr><td>${esc(t.pair||"—")}</td><td>${esc(t.side)}</td><td>${esc(t.setup||"—")}</td><td>${esc(t.tag||"—")}</td><td>${t.lots||"—"}</td><td class="${cls(t.pnl)}">${moneyS(t.pnl)}</td><td style="text-align:left;color:var(--muted)">${esc(t.note)}</td><td><button class="ghost icon" data-act="delTrade" data-i="${i}" title="Remove">✕</button></td></tr>`).join(""):`<tr><td colspan="8" style="text-align:center;color:var(--muted)">No trades added.</td></tr>`);
}
function journalLive(){
  const tot=draftTotals(),net=tot.p-tot.l,tg=T(selected),S=db.settings;
  $("jProfit").disabled=$("jLoss").disabled=tot.auto;
  if(tot.auto){$("jProfit").value=tot.p;$("jLoss").value=tot.l}
  $("jDerived").textContent=tot.auto?"Profit and loss are calculated from your trades.":"";
  const pc=clamp(net/tg*100||0,0,100);$("jMeter").style.width=pc+"%";
  const hasInput=tot.p||tot.l||tot.auto;
  $("jMeterTxt").textContent=hasInput?`Net ${moneyS(net)} · ${(net/tg*100).toFixed(0)}% of target`:"Enter your result to see progress.";
  const st=$("jStatus");
  if(!hasInput){st.className="status";st.textContent="No result entered for this day yet."}
  else if(net>=tg){st.className="status good";st.textContent=`TARGET ACHIEVED · Net ${moneyS(net)} · ${money(net-tg)} above target.`}
  else if(net<0){st.className="status bad";st.textContent=`LOSS DAY · Net ${moneyS(net)}. Target missed by ${money(tg-net)}.`}
  else{st.className="status neutral";st.textContent=`PROFIT RECORDED · Net ${moneyS(net)}. Target missed by ${money(tg-net)}.`}
  const al=[];
  if(S.dailyLossLimit>0&&tot.l>S.dailyLossLimit)al.push(`Daily loss limit (${money(S.dailyLossLimit)}) exceeded — stop trading for today.`);
  const cnt=draft.trades.length||num(draft.tradeCount);if(S.maxTrades>0&&cnt>S.maxTrades)al.push(`You took ${cnt} trades; your max is ${S.maxTrades}.`);
  $("jAlerts").innerHTML=al.map(a=>`<div class="banner" style="margin:12px 0 0">⚠ ${esc(a)}</div>`).join("");
}
function markDirty(){dirty=true;$("jSaved").textContent="Unsaved changes"}
function saveDay(){
  if(view!=="journal")return;const tot=draftTotals();
  if(!tot.auto&&(draft.profit!==""&&num(draft.profit)<0||draft.loss!==""&&num(draft.loss)<0||!Number.isFinite(Number(draft.profit||0))||!Number.isFinite(Number(draft.loss||0)))){toast("Profit and loss must be 0 or more");return}
  if(!tot.auto&&!tot.p&&!tot.l){toast("Enter a profit or a loss first");return}
  const rec={date:draft.date||dayDate(selected),profit:tot.p,loss:tot.l,note:draft.note.trim(),mood:draft.mood,rules:draft.rules,rulesTotal:db.settings.rules.length,trades:draft.trades,tradeCount:draft.tradeCount||0,sess:draft.sess||"",mkt:draft.mkt||"",prep:draft.prep||"",mist:draft.mist||"",lesson:draft.lesson||"",review:draft.review||"",shotCount:draft.shotsLoaded?draft.shots.length:(db.records[selected]?num(db.records[selected].shotCount):0)};
  db.records[selected]=rec;if(draft.shotsLoaded)shotsSet(shotKey(db.settings.cycleId,selected),draft.shots);persist();loadDraft();renderAll();toast(`Day ${selected} saved`);CPP.afterSave();
}
async function clearDay(){if(db.records[selected]&&await uiConfirm("Clear the saved record for this day?")){delete db.records[selected];shotsSet(shotKey(db.settings.cycleId,selected),[]);persist();loadDraft();renderAll()}else if(!db.records[selected]){loadDraft();rJournal()}}
function addTrade(){
  const pnlRaw=$("tPnl").value.trim();if(pnlRaw===""||!Number.isFinite(Number(pnlRaw))){toast("Enter the trade result (use − for a loss)");return}
  if(draft.trades.length>=200){toast("Trade limit reached for one day");return}
  draft.trades.push({pair:$("tPair").value.trim().toUpperCase().slice(0,12),side:$("tSide").value,lots:Math.max(0,num($("tLots").value)),pnl:+Number(pnlRaw).toFixed(2),note:$("tNote").value.trim().slice(0,40),setup:$("tSetup").value,tag:$("tTag").value,strat:$("tStrat").value.trim().slice(0,30)});
  ["tPair","tLots","tPnl","tNote","tSetup","tTag"].forEach(i=>$(i).value="");markDirty();renderTrades();journalLive();$("tPair").focus();
}

/* ============ calendar ============ */
function rCal(){
  const S=db.settings,n=N(),off=(parseDate(S.startDate).getDay()+6)%7,cells=[];
  for(let i=0;i<off;i++)cells.push(null);for(let d=1;d<=n;d++)cells.push(d);while(cells.length%7)cells.push(null);
  let h=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d=>`<div class="cal-h">${d}</div>`).join("")+`<div class="cal-h wk">Week</div>`;
  for(let w=0;w<cells.length;w+=7){let wk=0,any=false;
    for(let i=0;i<7;i++){const d=cells[w+i];if(!d){h+=`<div class="cal-cell blank"></div>`;continue}
      const r=db.records[d],net=r?netOf(r):0,c=r?(net>=T(d)?" done":net<0?" loss":" partial"):"";if(r){wk+=net;any=true}
      const dt=parseDate(dayDate(d)),lab=(dt.getDate()===1||d===1)?dt.toLocaleDateString(undefined,{month:"short"})+" ":"";
      h+=`<button class="cal-cell${c}${d===selected?" sel":""}" data-act="openDay" data-d="${d}"><b>${lab}${dt.getDate()}</b><span>D${d} · ${money(T(d))}</span><span class="${r?cls(net):""}">${r?moneyS(net):"—"}${r&&r.shotCount?" 📷":""}</span></button>`}
    h+=`<div class="cal-week"><span>Week ${w/7+1}</span><b class="${any?cls(wk):""}">${any?moneyS(wk):"—"}</b></div>`}
  $("calGrid").innerHTML=h;
}

/* ============ analytics ============ */
function rAnalytics(){
  const st=stats(),n=N(),P=cssPal(),labels=Array.from({length:n},(_,i)=>"D"+(i+1));
  lineChart($("aEquity"),{labels,series:[{name:"Plan",data:st.plan,color:P.text,dash:[5,5],width:1.6},{name:"Actual",data:labels.map((_,i)=>i<st.equity.length?st.equity[i]:null),color:P.green,fill:true,dots:true}]});
  const pend=n-st.cnt;donut($("aDonut"),{parts:[{label:"Target hit",v:st.ach,color:P.green},{label:"Below target",v:st.cnt-st.ach-st.lossDays,color:P.amber},{label:"Loss",v:st.lossDays,color:P.red},{label:"Pending",v:pend,color:P.line}],center:st.cnt?Math.round(st.ach/st.cnt*100)+"%":"—",sub:"targets hit"});
  barChart($("aDaily"),{labels,values:st.daily,color:(v,i,P)=>v<0?P.red:(v>=T(i+1)?P.green:P.amber)});
  lineChart($("aDD"),{labels:labels.slice(0,st.dd.length||1),series:[{name:"Drawdown",data:st.dd.length?st.dd:[0],color:P.red,fill:true}]});
  const WD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],order=[1,2,3,4,5,6,0];
  barChart($("aWeek"),{labels:order.map(i=>WD[i]),values:order.map(i=>st.weekday[i].c?st.weekday[i].s/st.weekday[i].c:null),color:(v,i,P)=>v<0?P.red:P.accent});
  const m=(l,v)=>`<div><span>${l}</span><b>${v}</b></div>`;
  $("metrics").innerHTML=m("Net P/L",money(st.net))+m("Profit factor",fmtPF(st.pf))+m("Win rate (days)",st.cnt?Math.round(st.winRate*100)+"%":"—")+m("Avg win day",st.winDays?money(st.avgWin):"—")+m("Avg loss day",st.lossDays?money(-st.avgLoss):"—")+m("Expectancy / day",st.cnt?money(st.expectancy):"—")+m("Max drawdown",st.cnt?money(-st.maxDD):"—")+m("Best streak",st.bestStreak+" days")+m("Total trades",st.tCount||"—")+m("Trade win rate",st.tCount?Math.round(st.tWins/st.tCount*100)+"%":"—")+m("Rule discipline",st.discipline!=null?Math.round(st.discipline*100)+"%":"—")+m("Avg mood",st.mood!=null?MOODS[Math.round(st.mood)-1]+" "+st.mood.toFixed(1):"—");
  rWeekly();
  const pk=Object.keys(st.pairs).sort((a,b)=>st.pairs[b].net-st.pairs[a].net);
  $("pairTbl").innerHTML=`<tr><th>Pair</th><th>Trades</th><th>Win rate</th><th>Lots</th><th>Net</th></tr>`+(pk.length?pk.map(k=>{const p=st.pairs[k];return`<tr><td>${esc(k)}</td><td>${p.n}</td><td>${Math.round(p.w/p.n*100)}%</td><td>${+p.lots.toFixed(2)}</td><td class="${cls(p.net)}">${moneyS(p.net)}</td></tr>`}).join(""):`<tr><td colspan="5" style="text-align:center;color:var(--muted)">Add trades in the journal to see a breakdown by pair.</td></tr>`);
  const sk=["A+","A","B","C","Forced","Unrated"].filter(k=>st.setups[k]);
  rInsights2(st);
  $("setupTbl").innerHTML=`<tr><th>Setup</th><th>Trades</th><th>Win rate</th><th>Net</th></tr>`+(sk.length?sk.map(k=>{const p=st.setups[k];return`<tr><td>${esc(k)}</td><td>${p.n}</td><td>${Math.round(p.w/p.n*100)}%</td><td class="${cls(p.net)}">${moneyS(p.net)}</td></tr>`}).join(""):`<tr><td colspan="4" style="text-align:center;color:var(--muted)">Rate your trades A+ to Forced to see which setups really pay.</td></tr>`);
}

/* ============ tools ============ */
function rTools(){
  if(!$("pcBal").value)$("pcBal").value=hasBalance()?curBalance().toFixed(2):"";
  if(!$("gpBal").value)$("gpBal").value=hasBalance()?curBalance().toFixed(2):"";
  toolsCalc();
}
function toolsCalc(){
  const bal=num($("pcBal").value),rk=num($("pcRisk").value),sl=num($("pcSl").value),pv=num($("pcPip").value),tp=num($("pcTp").value);
  const risk=bal*rk/100,lots=sl>0&&pv>0?risk/(sl*pv):0,reward=lots*tp*pv,rr=sl>0?tp/sl:0;const o=(a,b)=>`<div><span>${a}</span><strong>${b}</strong></div>`;
  $("pcOut").innerHTML=o("Amount at risk",money(risk))+o("Position size",lots?lots.toFixed(2)+" lots":"—")+o("Potential reward",lots?money(reward):"—")+o("Reward : risk",rr?"1 : "+rr.toFixed(2):"—")+(rk>2?`<div style="display:block;color:var(--amber);font-size:12.5px;margin-top:6px">Risk above 2% per trade is aggressive; a losing streak can hurt a small account fast.</div>`:"");
  const gb=num($("gpBal").value),gp=num($("gpPct").value)/100,gd=clamp(Math.round(num($("gpDays").value)),0,1000),goal=num($("gpGoal").value);
  const fin=gb*Math.pow(1+gp,gd);let need="—";if(gb>0&&goal>gb&&gp>0)need=Math.ceil(Math.log(goal/gb)/Math.log(1+gp))+" days";
  $("gpOut").innerHTML=o("Final balance",gb?money(fin):"—")+o("Total gain",gb?money(fin-gb)+" ("+((fin/gb-1)*100).toFixed(0)+"%)":"—")+o("Days to reach goal",need)+`<div class="hint" style="display:block;margin-top:6px">A projection, not a promise — real results vary.</div>`;
  const dd=clamp(num($("lrPct").value),0,99),need2=dd>0?dd/(100-dd)*100:0;
  $("lrOut").innerHTML=o("Gain needed to recover",dd?need2.toFixed(1)+"%":"—");
  $("lrTbl").innerHTML=`<tr><th>Loss</th><th>Gain to recover</th></tr>`+[5,10,20,30,40,50,60].map(x=>`<tr><td>${x}%</td><td>${(x/(100-x)*100).toFixed(1)}%</td></tr>`).join("");
}

/* ============ reports & exports ============ */
const PRINT_CSS=`body{font-family:Arial,sans-serif;color:#17243a;margin:36px;line-height:1.5}h1{margin:0;font-size:25px}h2{margin:4px 0 20px;color:#52647d;font-size:16px;font-weight:normal}.top{border-bottom:2px solid #b8892a;padding-bottom:14px;display:flex;justify-content:space-between;align-items:flex-end}.brand{color:#9a7414;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase}.box{border:1px solid #d8e0eb;border-radius:10px;padding:12px 18px;margin:16px 0}.row{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #edf0f5}.row:last-child{border:0}.label{color:#64748b}.value{font-weight:bold}.status{padding:12px;background:#edf7f2;border-radius:8px;color:#146c43;font-weight:bold}.note{margin-top:14px;white-space:pre-wrap}table{width:100%;border-collapse:collapse;font-size:12px;margin-top:12px}th,td{border-bottom:1px solid #e3e9f1;padding:6px 8px;text-align:right}th:first-child,td:first-child,th:nth-child(2),td:nth-child(2){text-align:left}th{background:#f1f5fa}.g{color:#0f8f63}.r{color:#c9304d}.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px}.kpi{border:1px solid #d8e0eb;border-radius:8px;padding:8px 10px}.kpi small{display:block;color:#64748b}h3{margin:22px 0 4px}.foot{margin-top:28px;color:#8190a5;font-size:11px}img{max-width:100%}@media print{button{display:none}body{margin:14mm}}`;
function openPrint(title,body){
  const html=`<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>${PRINT_CSS}</style></head><body>${body}</body></html>`;
  if(NATIVE_AND&&window.AndroidNative.printHtml){window.AndroidNative.printHtml(html,title);return}
  if(window.cpHost&&window.cpHost.print){window.cpHost.print(html,title);return}
  const f=document.createElement("iframe");f.setAttribute("aria-hidden","true");f.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0";document.body.appendChild(f);
  const d=f.contentWindow.document;d.open();d.write(html);d.close();
  setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){toast("Printing isn't available here")}setTimeout(()=>f.remove(),90000)},500);
}
const pm=n=>(n<0?"-":"")+(db.settings.currency.length>1?db.settings.currency+" ":db.settings.currency)+Math.abs(n).toFixed(2);   // report money ignores privacy mode on purpose
function dailyPDF(){
  const d=selected,rec=db.records[d];if(!rec){toast("Save this day first");return}
  const tg=T(d),net=netOf(rec),p=num(rec.profit),l=num(rec.loss),S=db.settings;
  const trades=rec.trades.length?`<h3>Trades</h3><table><tr><th>Pair</th><th>Side</th><th>Lots</th><th>Result</th><th>Note</th></tr>${rec.trades.map(t=>`<tr><td>${esc(t.pair||"—")}</td><td>${esc(t.side)}</td><td>${t.lots||"—"}</td><td class="${t.pnl>=0?"g":"r"}">${pm(t.pnl)}</td><td>${esc(t.note)}</td></tr>`).join("")}</table>`:"";
  openPrint("Daily Trading Report",`<div class="top"><div><div style="display:flex;gap:12px;align-items:center"><img src="${LOGO_MARK}" width="44" height="44" style="border-radius:10px"><div class="brand">CentPipsTracker by ${esc(S.about.author)} · CentPips Academy<br>${esc(S.name)}</div></div><h1>Daily Trading Report</h1></div><div style="color:#52647d">${esc(fmtLong(rec.date||dayDate(d)))} · Day ${d} of ${N()}</div></div>
  <div class="box"><div class="row"><span class="label">Daily target</span><span class="value">${pm(tg)}</span></div><div class="row"><span class="label">Profit</span><span class="value">${pm(p)}</span></div><div class="row"><span class="label">Loss</span><span class="value">${pm(l)}</span></div><div class="row"><span class="label">Net result</span><span class="value">${pm(net)}</span></div>${rec.mood?`<div class="row"><span class="label">Mood</span><span class="value">${MOODS[rec.mood-1]} ${MOOD_NAMES[rec.mood-1]}</span></div>`:""}${rec.rulesTotal?`<div class="row"><span class="label">Checklist</span><span class="value">${rec.rules.length} / ${rec.rulesTotal} followed</span></div>`:""}</div>
  <div class="status">${net>=tg?"Target achieved · exceeded by "+pm(net-tg):net<0?"Loss day · target missed by "+pm(tg-net):"Target not achieved · short by "+pm(tg-net)}</div>${trades}${rec.note?`<div class="note"><b>Notes:</b><br>${esc(rec.note)}</div>`:""}<div class="foot">Generated by CentPipsTracker · personal record. Not financial advice; trading carries a high risk of loss.</div>`);
}
function fullPDF(){
  const st=stats(),S=db.settings,n=N();let rows="";
  for(let d=1;d<=n;d++){const r=db.records[d];
    if(r){const net=netOf(r);rows+=`<tr><td>Day ${d}</td><td>${esc(r.date||dayDate(d))}</td><td>${pm(T(d))}</td><td>${pm(num(r.profit))}</td><td>${pm(num(r.loss))}</td><td class="${net>=0?"g":"r"}">${pm(net)}</td><td style="text-align:left">${net>=T(d)?"Achieved":net<0?"Loss":"Below target"}${r.note?" · "+esc(r.note):""}</td></tr>`}
    else rows+=`<tr><td>Day ${d}</td><td>${esc(dayDate(d))}</td><td>${pm(T(d))}</td><td>—</td><td>—</td><td>—</td><td style="text-align:left">Not recorded</td></tr>`}
  const labels=Array.from({length:n},(_,i)=>"D"+(i+1)),cv=document.createElement("canvas");
  lineChart(cv,{labels,yFmt:v=>v.toFixed(0),series:[{name:"Plan",data:st.plan,color:"#94a3b8",dash:[5,5],width:1.6},{name:"Actual",data:labels.map((_,i)=>i<st.equity.length?st.equity[i]:null),color:PRINT_PAL.green,fill:true,dots:true}]},PRINT_PAL,760,240);
  const img=st.cnt?`<h3>Equity vs plan</h3><img src="${cv.toDataURL("image/png")}">`:"";
  const k=(a,b)=>`<div class="kpi"><small>${a}</small><b>${b}</b></div>`;
  openPrint("Trading Report",`<div class="top"><div><div style="display:flex;gap:12px;align-items:center"><img src="${LOGO_MARK}" width="44" height="44" style="border-radius:10px"><div class="brand">CentPipsTracker by ${esc(S.about.author)} · CentPips Academy<br>${esc(S.name)}</div></div><h1>${n}-Day Trading Report</h1></div><div style="color:#52647d">From ${esc(S.startDate)}</div></div>
  <div class="kpis">${k("Planned total",pm(st.planned))}${k("Net P/L",pm(st.net))}${k("Total profit",pm(st.p))}${k("Total losses",pm(st.l))}${k("Days recorded",st.cnt+" / "+n)}${k("Targets achieved",st.ach)}${k("Win rate",st.cnt?Math.round(st.winRate*100)+"%":"—")}${k("Profit factor",fmtPF(st.pf))}${k("Max drawdown",pm(-st.maxDD))}${k("Best day",st.best?pm(st.best.net):"—")}${k("Worst day",st.worst?pm(st.worst.net):"—")}${k("Rule discipline",st.discipline!=null?Math.round(st.discipline*100)+"%":"—")}</div>${img}
  <h3>Day by day</h3><table><tr><th>Day</th><th>Date</th><th>Target</th><th>Profit</th><th>Loss</th><th>Net</th><th>Result</th></tr>${rows}</table><div class="foot">Generated by CentPipsTracker · personal record. Not financial advice; trading carries a high risk of loss.</div>`);
}
function download(name,data,type){
  const blob=data instanceof Blob?data:new Blob([data],{type});
  if(NATIVE_AND&&window.AndroidNative.saveFile){const r=new FileReader();r.onload=()=>{const b=String(r.result).split(",")[1]||"";const ok=window.AndroidNative.saveFile(name,type||blob.type||"application/octet-stream",b);toast(ok?"Saved to Downloads/CentPipsTracker":"Couldn't save the file")};r.readAsDataURL(blob);return}
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},600)}
const csvCell=v=>{const s=String(v??"");return/[",\n\r]/.test(s)||/^[=+\-@]/.test(s)?'"'+(/^[=+\-@]/.test(s)?"'":"")+s.replace(/"/g,'""')+'"':s};
function exportCSV(){
  const L=[["Day","Date","Target","Profit","Loss","Net","Trades","Mood","Checklist","Result","Note"]];
  for(let d=1;d<=N();d++){const r=db.records[d];if(r){const net=netOf(r);L.push([d,r.date||dayDate(d),T(d),r.profit,r.loss,net.toFixed(2),tradeCount(r)||"",r.mood?MOOD_NAMES[r.mood-1]:"",r.rulesTotal?`${r.rules.length}/${r.rulesTotal}`:"",net>=T(d)?"Achieved":net<0?"Loss":"Below target",r.note])}else L.push([d,dayDate(d),T(d),"","","","","","","Not recorded",""])}
  download(`trading-days-${isoDate(new Date())}.csv`,"﻿"+L.map(r=>r.map(csvCell).join(",")).join("\r\n"),"text/csv");
}
function exportTradesCSV(){
  const L=[["Day","Date","Time","Source","Pair","Side","Lots","Result","Setup","Tag","Note"]];Object.keys(db.records).map(Number).sort((a,b)=>a-b).forEach(d=>{const r=db.records[d];r.trades.forEach(t=>L.push([d,r.date||dayDate(d),t.tm||"",t.src==="mt"?"MT4/MT5":"Manual",t.pair,t.side,t.lots,t.pnl,t.setup||"",t.tag||"",t.note]))});
  if(L.length===1){toast("No trades logged yet");return}
  download(`trading-trades-${isoDate(new Date())}.csv`,"﻿"+L.map(r=>r.map(csvCell).join(",")).join("\r\n"),"text/csv");
}
async function exportBackup(encrypted){
  if(encrypted===true&&!HAS_CRYPTO){alert("Encryption isn't available in this browser context.");return}
  const out=JSON.parse(JSON.stringify(db));out.shots={};
  const cids=[db.settings.cycleId,...db.archive.map(a=>a.cycleId)];
  for(const k of await shotsKeys())if(cids.some(c=>String(k).startsWith(c+"#"))){const v=await shotsGet(k);if(v.length)out.shots[k]=v}
  let text=JSON.stringify(out),name=`centpips-backup-${isoDate(new Date())}.json`;
  if(encrypted===true){const pw=await askSecret("Encrypt this backup","Choose a backup password. You will need it to restore, and it cannot be recovered.",true);if(!pw)return;
    const salt=crypto.getRandomValues(new Uint8Array(16)),key=await deriveKey(pw,salt,310000),e=await encText(key,text);
    text=JSON.stringify({enc:1,v:1,kind:"cpbackup",kdf:"PBKDF2-SHA256",iter:310000,salt:b64(salt),iv:e.iv,ct:e.ct});name=`centpips-backup-${isoDate(new Date())}.encrypted.json`}
  download(name,text,"application/json");db.settings.security.lastBackup=isoDate(new Date());persist();renderBanner();CPP.nt.add("backup","Backup created","Your data was exported"+(encrypted===true?" (encrypted).":"."),"reports");CPP.onBackup();toast(encrypted===true?"Encrypted backup downloaded":"Backup downloaded");
}
async function doImport(){
  const txt=$("iText").value.trim();if(!txt){alert("Choose a file or paste backup text first.");return}
  let obj;try{obj=JSON.parse(txt)}catch(e){alert("That isn't valid backup data.");return}
  if(isEnv(obj)){if(!HAS_CRYPTO){alert("Encrypted backups need a secure context (https or an installed app).");return}
    const pw=await askSecret("Encrypted backup","Enter the password for this backup.",false);if(!pw)return;
    try{const key=await deriveKey(pw,unb64(obj.salt),obj.iter||310000);obj=JSON.parse(await decText(key,obj))}catch(e){alert("Wrong password, or the backup is damaged.");return}}
  const nd=normalize(obj),n=Object.keys(nd.records).length;
  if(!n&&!nd.archive.length&&!(obj&&obj.settings)){alert("No records found in that data.");return}
  if(!await uiConfirm(`Import ${n} day record(s)? This replaces the data currently stored here.`))return;
  nd.settings.onboarded=true;db=nd;PRIV=db.settings.privacy;
  if(obj&&obj.shots&&typeof obj.shots==="object")for(const k of Object.keys(obj.shots)){const v=obj.shots[k];if(/^[\w-]{4,16}#\d{1,2}$/.test(k)&&Array.isArray(v))await shotsSet(k,v.filter(x=>typeof x==="string"&&/^data:image\/(jpeg|png|webp);base64,/.test(x)&&x.length<400000).slice(0,4))}
  persist();$("importDlg").close();applyTheme();loadDraft();renderAll();toast("Backup imported");
}
async function shareCard(){
  const st=stats(),S=db.settings,n=N(),hide=PRIV||!(await uiChoice("Share card","Include money amounts on the card?","Include amounts","Percentages only"));
  const W=1080,c=document.createElement("canvas");c.width=c.height=W;const x=c.getContext("2d"),F="'Segoe UI',Roboto,Arial,sans-serif";
  const g=x.createLinearGradient(0,0,W,W);g.addColorStop(0,"#050b24");g.addColorStop(1,"#12399a");x.fillStyle=g;x.fillRect(0,0,W,W);
  const img=new Image();img.src=LOGO_MARK;try{await img.decode()}catch(e){}if(img.naturalWidth)x.drawImage(img,70,70,130,130);
  x.textAlign="left";x.fillStyle="#eef4ff";x.font="700 54px "+F;x.fillText("CentPipsTracker",225,125);x.fillStyle="#8fa6d6";x.font="30px "+F;x.fillText(S.name+"  ·  "+n+"-day plan",225,172);
  const base=S.startBalance+cfTotals().d,ret=base>0?st.net/base*100:null;
  const big=hide?(ret!=null?(ret>=0?"+":"")+ret.toFixed(1)+"%":(st.cnt?Math.round(st.ach/st.cnt*100)+"%":"—")):(st.net>=0?"+":"")+pm(st.net);
  x.textAlign="center";x.fillStyle=st.net>=0?"#6be04a":"#ff6b81";x.font="800 "+(big.length>9?112:150)+"px "+F;x.fillText(big,W/2,470);
  x.fillStyle="#8fa6d6";x.font="32px "+F;x.fillText(hide&&ret==null?"targets hit":"net result",W/2,525);
  const boxes=[["Days logged",st.cnt+" / "+n],["Targets hit",st.ach+" / "+st.cnt],["Win rate",st.cnt?Math.round(st.winRate*100)+"%":"—"],["Profit factor",fmtPF(st.pf)]];
  boxes.forEach((b,i)=>{const bx=90+(i%2)*450,by=610+Math.floor(i/2)*170;x.fillStyle="#ffffff14";x.beginPath();x.roundRect?x.roundRect(bx,by,410,140,22):x.rect(bx,by,410,140);x.fill();x.textAlign="left";x.fillStyle="#8fa6d6";x.font="28px "+F;x.fillText(b[0],bx+28,by+52);x.fillStyle="#eef4ff";x.font="700 54px "+F;x.fillText(b[1],bx+28,by+112)});
  x.textAlign="center";x.fillStyle="#8fa6d6";x.font="26px "+F;const yt=(S.about.youtube||"").replace(/^https?:\/\/(www\.)?/,"");x.fillText("CentPipsTracker by "+S.about.author+(yt?"  ·  "+yt:""),W/2,1000);x.font="22px "+F;x.fillText("Personal record. Not financial advice; trading carries a high risk of loss.",W/2,1038);
  c.toBlob(b=>{if(b)download(`centpips-summary-${isoDate(new Date())}.png`,b,"image/png")},"image/png");
}
function rReports(){
  $("rStore").textContent=storageText();rCash();
  const h=$("histList");
  h.innerHTML=db.archive.length?db.archive.slice().reverse().map(a=>{const st=stats({records:a.records,targets:a.targets,planDays:a.planDays,startDate:a.startDate});
    return`<div class="hist"><div><b>${esc(a.name)}</b><div class="hint">${esc(a.startDate)} · ${a.planDays} days · archived ${esc(a.savedAt)}</div></div><div style="text-align:right"><b class="${cls(st.net)}">${a.currency}${st.net.toFixed(2)}</b><div class="hint">${st.cnt} days · ${st.ach} targets hit</div></div><div class="actions" style="margin:0"><button data-act="histExport" data-id="${a.id}">Export</button><button class="danger ghost" data-act="histDel" data-id="${a.id}">Delete</button></div></div>`}).join(""):`<div class="hint" style="padding:12px 0">No archived cycles yet.</div>`;
}
async function archiveCycle(){
  if(!Object.keys(db.records).length){alert("There are no records to archive yet.");return}
  const name=await askText("Name for this cycle:",db.settings.challenge.locked?`Challenge #${db.archive.length+1}`:`Cycle from ${db.settings.startDate}`);if(name===null)return;
  if(!await uiConfirm("Archive this cycle and clear the current records? Your plan settings are kept, and your ending balance becomes the new starting balance."))return;
  const S=db.settings,bal=hasBalance()?curBalance():0;db.archive.push({id:Date.now(),name:name.trim().slice(0,50)||"Cycle",savedAt:isoDate(new Date()),startDate:S.startDate,planDays:S.planDays,targets:S.targets.slice(),currency:S.currency,records:db.records,cycleId:S.cycleId,reviews:db.reviews,cashflow:db.cashflow});
  S.challenge={locked:false,startedAt:""};db.records={};db.reviews={};db.cashflow=[];S.cycleId=newId();S.startBalance=bal>0?+bal.toFixed(2):0;S.startDate=isoDate(new Date());wkKey=null;persist();selected=1;loadDraft();renderAll();renderChallenge();toast("Cycle archived — new cycle started today");
}

/* ============ settings ============ */
/* ============ trade tags, hour stats, risk check, certificate ============ */
function rInsights2(st){
  const tk=Object.keys(st.tags).sort((a,b)=>st.tags[a].net-st.tags[b].net);
  const worst=tk.find(k=>MISTAKES.includes(k)&&st.tags[k].net<0);
  $("tagTbl").innerHTML=`<tr><th>Tag</th><th>Trades</th><th>Net</th></tr>`+(tk.length?tk.map(k=>`<tr><td>${esc(k)}</td><td>${st.tags[k].n}</td><td class="${cls(st.tags[k].net)}">${moneyS(+st.tags[k].net.toFixed(2))}</td></tr>`).join(""):`<tr><td colspan="3" style="text-align:center;color:var(--muted)">Tag trades in the journal (FOMO, Revenge…) to see what your mistakes cost.</td></tr>`);
  $("tagNote").textContent=worst?`Your costliest mistake: ${worst}, ${money(-st.tags[worst].net)} lost over ${st.tags[worst].n} trade(s).`:"";
  const hk=Object.keys(st.hours).map(Number).sort((a,b)=>a-b);
  $("hourTbl").innerHTML=`<tr><th>Hour</th><th>Trades</th><th>Win rate</th><th>Net</th></tr>`+(hk.length?hk.map(h=>{const H=st.hours[h];return`<tr><td>${String(h).padStart(2,"0")}:00</td><td>${H.n}</td><td>${Math.round(H.w/H.n*100)}%</td><td class="${cls(H.net)}">${moneyS(+H.net.toFixed(2))}</td></tr>`}).join(""):`<tr><td colspan="4" style="text-align:center;color:var(--muted)">Import your MT4/MT5 history to see which hours work for you.</td></tr>`);
  // risk check
  const S=db.settings,n=N();let worstDay=null,lossRun=0,maxRun=0,overLoss=0,overMax=0;
  for(let d=1;d<=n;d++){const r=db.records[d];if(!r)continue;const net=netOf(r);
    if(!worstDay||net<worstDay.net)worstDay={d,net};
    if(net<0){lossRun++;maxRun=Math.max(maxRun,lossRun)}else lossRun=0;
    if(S.dailyLossLimit>0&&-net>S.dailyLossLimit)overLoss++;
    const tc=(r.trades&&r.trades.length)||r.tradeCount||0;if(S.maxTrades>0&&tc>S.maxTrades)overMax++}
  const base=S.startBalance+cfTotals().d,ddp=base>0?st.maxDD/base*100:null;
  const m=(l,v,c)=>`<div><span>${l}</span><b class="${c||""}">${v}</b></div>`;
  $("riskBox").innerHTML=m("Max drawdown",st.cnt?money(st.maxDD)+(ddp!=null?` (${ddp.toFixed(1)}%)`:""):"—",st.maxDD>0?"neg":"")+m("Worst day",worstDay?`${moneyS(worstDay.net)} · Day ${worstDay.d}`:"—",worstDay&&worstDay.net<0?"neg":"")+m("Longest losing streak",maxRun?maxRun+" day"+(maxRun>1?"s":""):"—")+m("Days over loss limit",S.dailyLossLimit>0?String(overLoss):"limit off",overLoss?"neg":"")+m("Days over max trades",S.maxTrades>0?String(overMax):"limit off",overMax?"neg":"");
}
function certStatus(){
  const S=db.settings,n=N(),need=[];
  if(!S.challenge.locked)need.push("Start the 30-day challenge (Dashboard).");
  else if(todayIdx()<=n)need.push(`Finish the challenge: all ${n} days must have passed (day ${Math.max(0,todayIdx())} of ${n} now).`);
  const days=[];for(let d=1;d<=n;d++){const r=db.records[d];if(r&&(r.trades||[]).some(x=>String(x.note).startsWith("MT")))days.push(d)}
  if(!days.length)need.push("Import your MT4/MT5 trading history (Dashboard → Import MT5 / MT4 history).");
  else{
    if(days.length<10)need.push(`The imported history covers only ${days.length} trading day(s); at least 10 are needed. Import the full 30-day history.`);
    if(days[0]>7||days[days.length-1]<n-6)need.push("The imported history must cover the whole challenge, from the first week to the last week.");
  }
  return{ok:!need.length,need};
}
async function certificate(){
  const st=stats(),S=db.settings,n=N(),cs=certStatus();
  if(!cs.ok){alert("The certificate is only available once these are done:\n\n• "+cs.need.join("\n• "));return}
  const cname=(await askText("Name to print on the certificate:",S.name==="Trader"?"":S.name)||"").trim().slice(0,40);
  if(!cname)return;
  const hide=PRIV||!(await uiChoice("Certificate","Show money amounts on the certificate?","Show amounts","Percentages only"));
  const W=1600,H=1130,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d"),F="Georgia,'Times New Roman',serif",G="'Segoe UI',Roboto,Arial,sans-serif",gold="#e9c46a";
  const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,"#050b24");g.addColorStop(1,"#10328a");x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle=gold;x.lineWidth=6;x.strokeRect(40,40,W-80,H-80);x.lineWidth=2;x.strokeRect(62,62,W-124,H-124);
  const img=new Image();img.src=LOGO_MARK;try{await img.decode()}catch(e){}if(img.naturalWidth)x.drawImage(img,W/2-55,95,110,110);
  x.textAlign="center";x.fillStyle=gold;x.font="700 30px "+G;x.fillText("CENTPIPS ACADEMY",W/2,255);
  x.fillStyle="#eef4ff";x.font="700 78px "+F;x.fillText("Certificate of Completion",W/2,350);
  x.fillStyle="#8fa6d6";x.font="30px "+G;x.fillText("This certifies that",W/2,425);
  x.fillStyle=gold;x.font="italic 700 84px "+F;x.fillText(cname,W/2,520);
  x.fillStyle="#eef4ff";x.font="34px "+G;x.fillText(`completed the ${n}-day trading challenge #${db.archive.length+1}`,W/2,590);
  x.fillStyle="#8fa6d6";x.font="28px "+G;x.fillText(`${fmtShort(S.startDate)} – ${fmtShort(addDays(S.startDate,n-1))}`,W/2,636);
  const base=S.startBalance+cfTotals().d,ret=base>0?st.net/base*100:null;
  const big=hide?(ret!=null?(ret>=0?"+":"")+ret.toFixed(1)+"%":Math.round(st.ach/Math.max(1,st.cnt)*100)+"% targets hit"):(st.net>=0?"+":"")+pm(st.net);
  x.fillStyle=st.net>=0?"#6be04a":"#ff6b81";x.font="800 110px "+G;x.fillText(big,W/2,780);
  x.fillStyle="#8fa6d6";x.font="26px "+G;x.fillText(hide&&ret==null?"":"net result",W/2,820);
  const b=[["Days logged",`${st.cnt} / ${n}`],["Targets hit",`${st.ach} / ${st.cnt}`],["Win rate",st.cnt?Math.round(st.winRate*100)+"%":"—"],["Profit factor",fmtPF(st.pf)]];
  b.forEach((q,i)=>{const cx=W/2+(i-1.5)*330;x.fillStyle="#eef4ff";x.font="700 44px "+G;x.fillText(q[1],cx,925);x.fillStyle="#8fa6d6";x.font="24px "+G;x.fillText(q[0],cx,962)});
  x.fillStyle="#8fa6d6";x.font="22px "+G;x.fillText("Based on MT4/MT5 history imported into CentPipsTracker by "+S.about.author+". Not independently verified. Not financial advice.",W/2,1012);
  x.fillStyle=gold;x.font="22px "+G;const yt=(S.about.youtube||"").replace(/^https?:\/\/(www\.)?/,"");x.fillText(yt,W/2,1048);
  c.toBlob(bl=>{if(bl)download(`centpips-certificate-${isoDate(new Date())}.png`,bl,"image/png")},"image/png");
}

/* ============ dashboard challenge card, animations ============ */
let celebrated=false;
function confetti(){
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const c=document.createElement("canvas");c.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999";
  c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);const x=c.getContext("2d");
  const cols=["#7aa7ff","#2fd39a","#fbbf24","#ff6b81","#ffffff"];
  const ps=Array.from({length:140},()=>({x:c.width/2,y:c.height*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*13-3,s:4+Math.random()*6,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cols[Math.floor(Math.random()*cols.length)]}));
  const t0=performance.now();
  (function f(now){const k=(now-t0)/2600;x.clearRect(0,0,c.width,c.height);
    ps.forEach(p=>{p.vy+=.28;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.globalAlpha=Math.max(0,1-k);x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.6);x.restore()});
    if(k<1)requestAnimationFrame(f);else c.remove()})(t0);
}
function rChallengeCard(){
  const S=db.settings,c=S.challenge,n=N(),st=stats(),t=todayIdx(),num=db.archive.length+1,el=$("chalCard");
  const imp="";
  if(!c.locked){
    el.innerHTML=`<div class="chal-in"><div class="chal-ico">🚀</div><div style="flex:1;min-width:220px"><div class="eyebrow">Challenge #${num}</div><h2 class="chal-h">Start your 30-day challenge</h2><div class="hint">One tap locks your start date, starting balance and daily targets for 30 days, so the plan can't be bent halfway. When it ends you archive it and begin a brand-new challenge.</div><div class="actions"><button class="primary pulse" data-act="chStart">Start challenge #${num}</button>${imp}</div></div></div>`;
    return;
  }
  const done=t>n,day=clamp(t,0,n),pct=Math.round(clamp(day/n,0,1)*100),circ=213.63;
  const status=done?"🏁 Challenge complete! Archive it to begin a new one.":t<1?`Starts ${esc(fmtShort(S.startDate))}`:`Day ${t} of ${n} · ${n-t} day${n-t===1?"":"s"} left`;
  const miles=[7,14,21,30].filter(m=>m<=n).map(m=>`<span class="mile${day>=m?" got":""}">${day>=m?"✓ ":""}Day ${m}</span>`).join("");
  el.innerHTML=`<div class="chal-in"><div class="ring"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" class="rg-bg"/><circle cx="40" cy="40" r="34" class="rg-fg" id="chRing" stroke-dasharray="${circ}" stroke-dashoffset="${circ}"/></svg><div class="ring-t"><b class="cnt">${day}</b><small>of ${n}</small></div></div>
  <div style="flex:1;min-width:230px"><span class="lockchip">🔒 Challenge #${num} · locked</span><h2 class="chal-h">${status}</h2>
  <div class="hint" style="margin:-2px 0 8px">✅ Challenge #${num} has already started (${esc(fmtShort(S.startDate))}). A new challenge can only begin after this one is finished and archived.</div>
  <div class="chal-stats"><div><b class="${cls(st.net)}">${moneyS(st.net)}</b>Net P/L</div><div><b>${st.cnt}</b>Days logged</div><div><b>${st.ach}</b>Targets hit</div><div><b>${st.streak}</b>Day streak</div></div>
  <div class="meter"><div id="chBar" style="width:0"></div></div><div class="miles">${miles}</div>
  <div class="actions">${done?`<button class="primary pulse" data-act="chFinish">Finish &amp; start a new challenge</button><button data-act="cert">🏆 Certificate</button>`:`<button class="primary" data-act="openDay" data-d="${clamp(t,1,n)}">Log today</button>`}${imp}${done?"":`<button class="ghost" data-act="chFinish">Finish early</button>`}</div></div></div>`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const r=$("chRing"),b=$("chBar");if(r)r.style.strokeDashoffset=String(circ*(1-pct/100));if(b)b.style.width=pct+"%"}));
  if(done&&!celebrated){celebrated=true;setTimeout(confetti,500)}
}
let animT;
function countUps(){
  if(matchMedia("(prefers-reduced-motion:reduce)").matches||PRIV)return;
  document.querySelectorAll("#v-dashboard .kpi strong,#v-dashboard .cnt,#v-dashboard .chal-stats b").forEach(el=>{
    const txt=el.textContent,m=txt.match(/\d+(?:\.\d+)?/);if(!m)return;
    const val=parseFloat(m[0]),dec=(m[0].split(".")[1]||"").length,pre=txt.slice(0,m.index),post=txt.slice(m.index+m[0].length),t0=performance.now();
    (function f(now){const k=Math.min(1,(now-t0)/850),e=1-Math.pow(1-k,3);el.textContent=k<1?pre+(val*e).toFixed(dec)+post:txt;if(k<1)requestAnimationFrame(f)})(t0);
  });
}
function playEnter(){const b=document.body;b.classList.remove("anim");void b.offsetWidth;b.classList.add("anim");clearTimeout(animT);animT=setTimeout(()=>b.classList.remove("anim"),1200);countUps()}

/* ============ 30-day challenge lock ============ */
function renderChallenge(){
  const S=db.settings,c=S.challenge,L=c.locked;
  $("chStatus").innerHTML=L?`✅ <b>Challenge already started</b> on ${esc(S.startDate)} · ${S.planDays} days. You can't start another until you finish and archive this one. The start date, starting balance, plan length and daily targets are locked so the plan can't be bent along the way.`:`No challenge running. Start one to lock your start date, starting balance and the 30-day targets until it is finished.`;
  $("chStart").style.display=L?"none":"";$("chFinish").style.display=L?"":"none";$("chUnlock").style.display=L?"":"none";
  ["sBal","sStart","sDays","gStart","gStep","gEvery","gGen","gDef"].forEach(i=>{if($(i))$(i).disabled=L});
  document.querySelectorAll("#tgrid input").forEach(i=>i.disabled=L);
}
async function startChallenge(){
  const S=db.settings;
  if(S.challenge.locked){alert(`Challenge #${db.archive.length+1} has already started (${S.startDate}).\n\nOnly one challenge can run at a time. Finish and archive it first, then you can start a new one.`);return}
  if(Object.keys(db.records).length){alert("This cycle already has records. Archive it first (Reports & data → Plan cycles), then start the challenge.");return}
  const sd=await askText("Challenge start date (YYYY-MM-DD):",isoDate(new Date()));if(sd===null)return;
  if(!dateOk(sd.trim())){alert("Please enter a valid date like 2026-12-14.");return}
  const bs=await askText("Starting balance (0 to skip):",String(S.startBalance||0));if(bs===null)return;
  const b=Number(bs);if(!Number.isFinite(b)||b<0){alert("The balance must be a number, 0 or more.");return}
  if(!await uiConfirm("Start the 30-day challenge from "+sd.trim()+"?\n\nThis LOCKS the start date, starting balance, plan length and daily targets until you finish and archive the challenge."))return;
  S.planDays=30;S.targets=DEFAULT_30.slice();S.startDate=sd.trim();S.startBalance=+b.toFixed(2);S.challenge={locked:true,startedAt:isoDate(new Date())};
  selected=1;wkKey=null;persist();loadDraft();renderAll();renderChallenge();confetti();toast("30-day challenge started and locked");
}
async function finishChallenge(){
  const t=todayIdx();
  if(t<N()&&!await uiConfirm(`The challenge is on day ${Math.max(t,0)} of ${N()}. Finish and archive it anyway?`))return;
  archiveCycle();
}
async function unlockChallenge(){
  const w=await askText("Cancelling the lock lets you change the start date, balance and targets again. Your records are kept.\n\nType UNLOCK to confirm:");
  if(w&&w.trim().toUpperCase()==="UNLOCK"){db.settings.challenge={locked:false,startedAt:""};persist();rSettings();toast("Challenge lock removed")}
}

/* ============ broker history import (MT4 / MT5, e.g. Exness) ============ */
function decodeBuf(buf){
  const u=new Uint8Array(buf);
  if(u[0]===0xFF&&u[1]===0xFE)return new TextDecoder("utf-16le").decode(buf);
  if(u[0]===0xFE&&u[1]===0xFF)return new TextDecoder("utf-16be").decode(buf);
  let z=0;for(let i=1;i<Math.min(u.length,400);i+=2)if(u[i]===0)z++;
  if(z>60)return new TextDecoder("utf-16le").decode(buf);
  return new TextDecoder("utf-8").decode(buf);
}
function csvRows(text){
  const first=text.split(/\r?\n/).find(l=>/profit/i.test(l))||text.split(/\r?\n/)[0]||"";
  const cnt=c=>first.split(c).length;const del=[",",";","\t"].sort((a,b)=>cnt(b)-cnt(a))[0];
  const rows=[];let row=[],cur="",q=false;
  for(let i=0;i<text.length;i++){const ch=text[i];
    if(q){if(ch==='"'){if(text[i+1]==='"'){cur+='"';i++}else q=false}else cur+=ch}
    else if(ch==='"')q=true;else if(ch===del){row.push(cur);cur=""}
    else if(ch==="\n"){row.push(cur.replace(/\r$/,""));rows.push(row);row=[];cur=""}
    else cur+=ch}
  if(cur||row.length){row.push(cur);rows.push(row)}
  return rows.map(r=>r.map(x=>x.trim()));
}
function tableRows(text){
  if(/<table/i.test(text)){
    const doc=new DOMParser().parseFromString(text,"text/html");
    return[...doc.querySelectorAll("tr")].map(tr=>[...tr.children].map(c=>(c.textContent||"").replace(/[\s ]+/g," ").trim()));
  }
  return csvRows(text);
}
function bnum(s){
  s=String(s==null?"":s).replace(/[\s ]/g,"");if(!s)return 0;
  if(s.includes(",")&&s.includes("."))s=s.replace(/,/g,"");else if(/^-?\d+,\d{1,2}$/.test(s))s=s.replace(",",".");else s=s.replace(/,/g,"");
  const v=parseFloat(s);return Number.isFinite(v)?v:0;
}
function bdate(s){const m=String(s||"").match(/(\d{4})[.\-\/](\d{1,2})[.\-\/](\d{1,2})/);return m?`${m[1]}-${m[2].padStart(2,"0")}-${m[3].padStart(2,"0")}`:""}
function parseBroker(rows){
  const pos=[],deals=[];let H=null;
  const find=(h,re)=>h.findIndex(c=>re.test(c));
  for(const r of rows){
    const low=r.map(c=>c.toLowerCase());
    if(low.includes("profit")&&low.some(c=>/^(symbol|item|instrument)$/.test(c))&&low.includes("type")){
      const times=[];low.forEach((c,i)=>{if(/time|date/.test(c))times.push(i)});
      const ci=find(low,/close.*(time|date)/);
      H={type:low.indexOf("type"),sym:find(low,/^(symbol|item|instrument)$/),vol:find(low,/^(volume|size|lots?)$/),
         close:ci>=0?ci:(times.length>1?times[1]:times[0]),
         com:find(low,/^commission$/),swap:find(low,/^swap$/),fee:find(low,/^(fee|taxes|tax)$/),profit:low.indexOf("profit"),
         id:find(low,/^(position|ticket|deal|order)$/),dir:find(low,/^direction$/)};
      continue;
    }
    if(!H||r.length<H.profit+1)continue;
    const ty=(r[H.type]||"").toLowerCase();if(ty!=="buy"&&ty!=="sell")continue;
    const date=bdate(r[H.close]);if(!date)continue;
    const g=i=>i>=0?bnum(r[i]):0;
    const net=g(H.profit)+g(H.com)+g(H.swap)+g(H.fee);
    const sym=String(r[H.sym]||"").replace(/[^A-Za-z0-9.]/g,"").toUpperCase().slice(0,12);
    const id=H.id>=0?String(r[H.id]||"").replace(/[^\w]/g,""):"";
    const base={date,time:r[H.close],hr:(()=>{const mm=String(r[H.close]||"").match(/\s(\d{1,2}):\d{2}/);return mm?+mm[1]:-1})(),pair:sym,lots:Math.max(0,g(H.vol)),pnl:+net.toFixed(2),id};
    if(H.dir>=0){const d=(r[H.dir]||"").toLowerCase();if(d==="out"||d==="in/out")deals.push(Object.assign(base,{side:ty==="buy"?"Sell":"Buy"}))}
    else pos.push(Object.assign(base,{side:ty==="sell"?"Sell":"Buy"}));
  }
  return pos.length?pos:deals;
}
const dayIdxOf=iso=>Math.round((parseDate(iso)-parseDate(db.settings.startDate))/864e5)+1;
/* importBroker: see the Import page (v7 additions) */
function buildTargetGrid(vals){
  const g=$("tgrid");g.innerHTML=vals.map((v,i)=>`<div><label for="tg${i+1}">Day ${i+1}</label><input id="tg${i+1}" type="number" inputmode="decimal" min="0" step="0.01" value="${v}"></div>`).join("");
}
function readGrid(){const out=[];for(let i=1;$("tg"+i);i++)out.push($("tg"+i).value===""?NaN:Number($("tg"+i).value));return out}
function rSettings(){
  renderSecurity();
  const S=db.settings;$("sName").value=S.name;$("sCur").value=S.currency;$("sBal").value=S.startBalance||"";$("sStart").value=S.startDate;$("sPriv").checked=PRIV;
  $("sRemOn").checked=S.reminder.on;$("sRemTime").value=S.reminder.time;$("sLoss").value=S.dailyLossLimit||"";$("sMax").value=S.maxTrades||"";$("sRules").value=S.rules.join("\n");$("sDays").value=S.planDays;buildTargetGrid(S.targets);renderChallenge();
  $("sThemes").innerHTML=Object.keys(THEMES).map(t=>`<button class="sw${S.theme===t?" on":""}" data-act="theme" data-t="${t}" title="${t}" style="background:${THEMES[t]}"></button>`).join("");CPP.settingsHub();
}
function renderSecurity(){
  const on=!!SEC.key,q=db.settings.security;
  $("secStatus").textContent=!HAS_CRYPTO?"Encryption needs a secure context (the installed app, https, or a local file). It isn't available here.":on?"App lock is ON. Your records and screenshots are encrypted on this device.":"App lock is OFF. Turn it on to encrypt your data and require a password.";
  $("secEnable").style.display=on?"none":"";$("secChange").style.display=on?"":"none";$("secLockNow").style.display=on?"":"none";$("secDisable").style.display=on?"":"none";$("secEnable").disabled=!HAS_CRYPTO;
  $("secAuto").value=String(q.autoLockMin);$("secHide").checked=q.lockOnHide;$("secCap").checked=q.blockCapture;$("secCapWrap").style.display=(NATIVE_AND||window.cpHost)?"flex":"none";BIO.sec();
}
function resizeGrid(){
  const n=clamp(Math.round(num($("sDays").value)),5,90),cur=readGrid().map(v=>Number.isFinite(v)?v:1);
  while(cur.length<n)cur.push(cur[cur.length-1]||1);buildTargetGrid(cur.slice(0,n));
}
function saveSettings(){
  {const S0=db.settings;if(S0.challenge.locked){$("sDays").value=S0.planDays;$("sBal").value=S0.startBalance||"";$("sStart").value=S0.startDate;buildTargetGrid(S0.targets)}}
  const n=Math.round(num($("sDays").value));if(n<5||n>90){alert("Plan length must be between 5 and 90 days.");return}
  const tg=readGrid();if(tg.length!==n){resizeGrid();alert("The targets list was out of date — please check it and save again.");return}
  if(tg.some(v=>!Number.isFinite(v)||v<0)){alert("Every daily target must be a number, 0 or more.");return}
  const maxRec=Math.max(0,...Object.keys(db.records).map(Number));if(n<maxRec){alert(`You already have records up to day ${maxRec}. Choose a plan length of at least ${maxRec}.`);return}
  const sb=$("sBal").value===""?0:Number($("sBal").value),sl=$("sLoss").value===""?0:Number($("sLoss").value),sm=$("sMax").value===""?0:Number($("sMax").value);
  if(![sb,sl,sm].every(v=>Number.isFinite(v)&&v>=0)){alert("Balance, loss limit and max trades must be 0 or more.");return}
  if(!dateOk($("sStart").value)){alert("Please choose a valid start date.");return}
  const S=db.settings;S.name=$("sName").value.trim().slice(0,40)||"Trader";S.currency=$("sCur").value;S.startBalance=sb;S.startDate=$("sStart").value;S.planDays=n;S.targets=tg;
  S.dailyLossLimit=sl;S.maxTrades=Math.round(sm);S.rules=$("sRules").value.split("\n").map(x=>x.trim().slice(0,60)).filter(Boolean).slice(0,8);
  S.reminder={on:$("sRemOn").checked,time:/^\d{2}:\d{2}$/.test($("sRemTime").value)?$("sRemTime").value:"21:00"};
  PRIV=$("sPriv").checked;S.privacy=PRIV;selected=clamp(selected,1,n);persist();loadDraft();renderAll();toast("Settings saved");
}
function applyTheme(){const t=db.settings.theme;document.documentElement.dataset.theme=THEMES[t]?t:"centpips"}

/* ============ routing & render ============ */
const RENDER=Object.assign({},CPX.render,{trades:rTrades,dashboard:()=>{rDash();CPP.dash()},journal:rJournal,calendar:rCal,analytics:()=>CPP.labHub(rAnalytics),tools:()=>CPX.hub(rTools),reports:rReports,settings:rSettings,about:rAbout});
function goto(v){
  v=CPP.alias(v);if(!RENDER[v])v="dashboard";view=v;
  document.querySelectorAll(".view").forEach(s=>s.classList.toggle("active",s.id==="v-"+v));
  try{history.replaceState(null,"","#"+v)}catch(e){}
  renderChrome();RENDER[v]();window.scrollTo(0,0);playEnter();
}
function renderAll(){renderChrome();if(view==="settings"){/* keep unsaved form */}else if(view==="tools"){toolsCalc()}else RENDER[view]()}


/* ============ links, About ============ */
function linkFor(kind,v){v=(v||"").trim();if(!v)return null;
  if(kind==="email")return/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(v)?"mailto:"+v:null;
  if(kind==="whatsapp"){const d=v.replace(/\D/g,"");return d.length>=8&&d.length<=15?"https://wa.me/"+d:null}
  if(kind==="telegram"&&!/^https?:/i.test(v)){const u=v.replace(/^@/,"").replace(/[^\w]/g,"");return u?"https://t.me/"+u:null}
  if(kind==="instagram"&&!/^https?:/i.test(v)){const u=v.replace(/^@/,"").replace(/[^\w.]/g,"");return u?"https://instagram.com/"+u:null}
  if(/^https:\/\/[^\s]+$/i.test(v))return v;
  if(/^[\w-]+(\.[\w-]+)+(\/[^\s]*)?$/.test(v))return"https://"+v;return null}
function rAbout(){
  const S=db.settings,A=S.about,name=A.name||S.name;
  $("abName").textContent=name;$("abTag").textContent=A.tagline;$("abBio").textContent=A.bio;
  const av=$("abAvatar");av.innerHTML="";
  if(A.photo){const i=document.createElement("img");i.src=A.photo;i.alt=name;av.appendChild(i)}else av.textContent=(name.trim().split(/\s+/).map(w=>w[0]).join("").slice(0,2)||"T").toUpperCase();
  $("abLinks").innerHTML=SOCIALS.map(([k,l,ic])=>{const u=linkFor(k,A[k]);return u?`<a class="linkbtn" href="${esc(u)}" target="_blank" rel="noopener noreferrer"><span>${ic}</span>${l}</a>`:""}).join("")||`<div class="hint">Add your links in about-config.js.</div>`;
  $("abApproach").textContent=A.approach;$("abMarkets").textContent=A.markets?"Markets: "+A.markets:"";
  $("abDisc").textContent=A.disclaimer;
  $("abPrivacy").innerHTML=`<li>No account, no sign-up and no tracking.</li><li>${esc(storageText())}</li><li>Screenshots are kept in this device's browser database.</li><li>Nothing is uploaded anywhere. Use Export backup to move data between devices.</li><li>Optional app lock with AES-256 encryption (Settings → Security).</li>`;
  $("abVer").textContent=`CentPipsTracker by ${A.author} · CentPips Academy · Version ${APP_VERSION} · works offline · Windows and Android`;
}
let pendingPhoto=null;
function openAboutEdit(){const A=db.settings.about;
  $("aName").value=A.name||db.settings.name;$("aTag").value=A.tagline;$("aBio").value=A.bio;$("aApproach").value=A.approach;$("aMarkets").value=A.markets;
  $("aYt").value=A.youtube;$("aWa").value=A.whatsapp;$("aEmail").value=A.email;$("aTg").value=A.telegram;$("aIg").value=A.instagram;$("aFv").value=A.fiverr;$("aWeb").value=A.website;$("aDisc").value=A.disclaimer;
  pendingPhoto=A.photo;$("aPhoto").value="";$("aPhotoInfo").textContent=A.photo?"A photo is set.":"No photo set.";$("aboutDlg").showModal()}
function squarePhoto(file,size=256){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),img=new Image();img.onload=()=>{const m=Math.min(img.width,img.height),c=document.createElement("canvas");c.width=c.height=size;c.getContext("2d").drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,size,size);URL.revokeObjectURL(u);res(c.toDataURL("image/jpeg",.82))};img.onerror=()=>{URL.revokeObjectURL(u);rej()};img.src=u})}
function saveAbout(){
  const f={youtube:$("aYt").value,whatsapp:$("aWa").value,email:$("aEmail").value,telegram:$("aTg").value,instagram:$("aIg").value,fiverr:$("aFv").value,website:$("aWeb").value};
  const bad=SOCIALS.filter(([k])=>f[k].trim()&&!linkFor(k,f[k])).map(x=>x[1]);
  if(bad.length){alert("These links don't look valid: "+bad.join(", ")+".\nUse a full https:// link (or a username for Telegram/Instagram, a number for WhatsApp).");return}
  const A=db.settings.about;A.name=$("aName").value.trim().slice(0,60);A.tagline=$("aTag").value.trim().slice(0,100);A.bio=$("aBio").value.trim().slice(0,600);A.approach=$("aApproach").value.trim().slice(0,800);A.markets=$("aMarkets").value.trim().slice(0,120);
  Object.keys(f).forEach(k=>A[k]=f[k].trim().slice(0,200));A.disclaimer=$("aDisc").value.trim().slice(0,1500)||DEFAULT_DISCLAIMER;A.photo=pendingPhoto||"";
  persist();$("aboutDlg").close();rAbout();toast("Profile saved")}

/* ============ screenshots (IndexedDB) ============ */
let _idb=null;
function idbOpen(){if(_idb)return _idb;_idb=new Promise((res,rej)=>{try{const q=indexedDB.open("centpips",1);q.onupgradeneeded=()=>q.result.createObjectStore("shots");q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}});return _idb}
async function idbTx(mode,fn){const d=await idbOpen();return new Promise((res,rej)=>{const t=d.transaction("shots",mode),r=fn(t.objectStore("shots"));t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
const shotKey=(cid,d)=>cid+"#"+d;
const shotsKeys=()=>idbTx("readonly",s=>s.getAllKeys()).then(k=>k||[]).catch(()=>[]);
async function shotsDeleteCycle(cid){const ks=await shotsKeys();for(const k of ks)if(String(k).startsWith(cid+"#"))await shotsSet(k,[])}
function compressImage(file,max=900,q=.6){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),img=new Image();img.onload=()=>{const sc=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc);c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL("image/jpeg",q))};img.onerror=()=>{URL.revokeObjectURL(u);rej()};img.src=u})}
function renderShots(){
  if(!draft)return;const g=$("shotGrid");
  if(!draft.shotsLoaded){g.innerHTML=`<div class="hint">Loading…</div>`;return}
  g.innerHTML=draft.shots.map((s,i)=>`<div class="shot"><img src="${esc(s)}" alt="Screenshot ${i+1}" data-act="zoom" data-i="${i}"><button data-act="delShot" data-i="${i}" title="Remove">✕</button></div>`).join("")||`<div class="hint">No screenshots for this day.</div>`;
  $("shotAdd").disabled=draft.shots.length>=4;
}

/* ============ weekly & monthly review ============ */
let wkKey=null;
function weekRanges(){const n=N(),out=[];for(let a=1,i=1;a<=n;a+=7,i++){const b=Math.min(n,a+6);out.push({key:"w"+i,a,b,label:`Week ${i} (D${a}–D${b})`})}out.push({key:"all",a:1,b:n,label:"Whole plan (monthly)"});return out}
function periodStats(a,b){const rec={};for(let d=a;d<=b;d++)if(db.records[d])rec[d-a+1]=db.records[d];return stats({records:rec,targets:db.settings.targets.slice(a-1,b),planDays:b-a+1,startDate:dayDate(a)})}
function weekAdvice(s,r){
  if(!s.cnt)return[["","No days logged in this period yet."]];const out=[],ab=d=>d+r.a-1,hit=s.ach/s.cnt;
  if(hit>=.8)out.push(["good",`Hit the target on ${s.ach} of ${s.cnt} days. Excellent consistency.`]);else if(hit<.5)out.push(["bad",`Only ${s.ach} of ${s.cnt} days reached the target. Try fewer, higher-quality setups.`]);else out.push(["",`${s.ach} of ${s.cnt} days reached the target.`]);
  if(s.net>0)out.push(["good",`Positive net result: ${moneyS(s.net)}.`]);else if(s.net<0)out.push(["bad",`Net loss of ${money(-s.net)}. Review risk per trade before the next session.`]);
  if(s.cnt>=3&&s.pf>0&&s.pf<1)out.push(["bad",`Losses outweighed profits (profit factor ${fmtPF(s.pf)}). Check where your stops sit.`]);
  if(s.discipline!=null)out.push([s.discipline>=.8?"good":s.discipline<.6?"warn":"",`Checklist followed ${Math.round(s.discipline*100)}% of the time.${s.discipline<.6?" Focus on following your rules before chasing targets.":""}`]);
  if(s.mood!=null&&s.mood<3)out.push(["warn","Your mood averaged low. Consider a break after losing days."]);
  if(s.best&&s.best.net>0)out.push(["good",`Best day: Day ${ab(s.best.d)} (${moneyS(s.best.net)}).`]);
  if(s.worst&&s.worst.net<0)out.push(["bad",`Worst day: Day ${ab(s.worst.d)} (${moneyS(s.worst.net)}). What would you do differently?`]);
  const L=db.settings.dailyLossLimit;if(L>0){let c=0;for(let d=r.a;d<=r.b;d++)if(db.records[d]&&num(db.records[d].loss)>L)c++;if(c)out.push(["warn",`Daily loss limit exceeded on ${c} day${c>1?"s":""}.`])}
  return out;
}
function rWeekly(){
  const R=weekRanges();
  if(!wkKey){const t=todayIdx(),st=stats(),ref=t>=1&&t<=N()?t:(st.lastRec||1);wkKey="w"+Math.ceil(ref/7)}
  if(!R.some(x=>x.key===wkKey))wkKey="all";
  $("wkSel").innerHTML=R.map(x=>`<option value="${x.key}"${x.key===wkKey?" selected":""}>${x.label}</option>`).join("");
  const r=R.find(x=>x.key===wkKey),s=periodStats(r.a,r.b),plan=s.planned;
  const k=(a,b,c)=>`<div class="kpi"><span class="eyebrow">${a}</span><strong class="${c||""}">${b}</strong></div>`;
  $("wkBody").innerHTML=`<div class="kpis" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr))">${k("Net P/L",s.cnt?moneyS(s.net):"—",cls(s.net))}${k("Planned",money(plan))}${k("Targets hit",`${s.ach} / ${s.cnt}`)}${k("Win rate",s.cnt?Math.round(s.winRate*100)+"%":"—")}${k("Discipline",s.discipline!=null?Math.round(s.discipline*100)+"%":"—")}${k("Trades",s.tCount||"—")}</div>
   <h3 style="margin:18px 0 8px">What the numbers say</h3><ul class="insights">${weekAdvice(s,r).map(([c,t])=>`<li class="${c}">${esc(t)}</li>`).join("")}</ul>
   <label for="wkNote">My review notes</label><textarea id="wkNote" maxlength="1000" placeholder="What went well? What will I change next week?">${esc(db.reviews[wkKey]||"")}</textarea>
   <div class="actions"><button class="primary" id="wkSave">Save review notes</button></div>`;
  $("wkSave").onclick=()=>{db.reviews[wkKey]=$("wkNote").value.slice(0,1000);persist();toast("Review notes saved")};
}

/* ============ deposits & withdrawals ============ */
const cfTotals=()=>{let d=0,w=0;db.cashflow.forEach(c=>c.type==="deposit"?d+=c.amount:w+=c.amount);return{d,w}};
const hasBalance=()=>db.settings.startBalance>0||db.cashflow.length>0;
const curBalance=()=>{const t=cfTotals();return db.settings.startBalance+t.d-t.w+stats().net};
function rCash(){
  if(!$("cfDate").value)$("cfDate").value=isoDate(new Date());const t=cfTotals();
  $("cfSum").textContent=db.cashflow.length?`Deposited ${money(t.d)} · Withdrawn ${money(t.w)}`:"No entries yet";
  $("cfTbl").innerHTML=`<tr><th>Date</th><th>Type</th><th>Amount</th><th>Note</th><th></th></tr>`+(db.cashflow.length?db.cashflow.slice().sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id).map(c=>`<tr><td>${esc(c.date)}</td><td><span class="chip ${c.type==="deposit"?"good":"neutral"}">${c.type==="deposit"?"Deposit":"Withdrawal"}</span></td><td class="${c.type==="deposit"?"pos":"neg"}">${c.type==="deposit"?"+":"−"}${money(c.amount)}</td><td style="text-align:left;color:var(--muted)">${esc(c.note)}</td><td><button class="ghost icon" data-act="delCash" data-id="${c.id}" title="Remove">✕</button></td></tr>`).join(""):`<tr><td colspan="5" style="text-align:center;color:var(--muted)">Record deposits and withdrawals so your balance stays accurate.</td></tr>`);
}
function addCash(){
  const amt=Number($("cfAmt").value);if(!Number.isFinite(amt)||amt<=0){toast("Enter an amount above 0");return}
  if(!dateOk($("cfDate").value)){toast("Choose a date");return}
  if(db.cashflow.length>=500){toast("Entry limit reached");return}
  db.cashflow.push({id:Date.now(),date:$("cfDate").value,type:$("cfType").value,amount:+amt.toFixed(2),note:$("cfNote").value.trim().slice(0,40)});
  $("cfAmt").value="";$("cfNote").value="";persist();rCash();renderChrome();toast("Entry added");
}

/* ============ daily reminder ============ */
function reminderDue(){const R=db.settings.reminder;if(!R||!R.on)return false;const t=todayIdx();if(t<1||t>N()||db.records[t])return false;const now=new Date(),[h,m]=R.time.split(":").map(Number);return now.getHours()*60+now.getMinutes()>=h*60+m}
function notify(title,body){try{if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration){navigator.serviceWorker.getRegistration().then(r=>r?r.showNotification(title,{body,icon:"icons/icon-192.png",tag:"centpips"}):new Notification(title,{body,icon:"icons/icon-192.png"}))}else new Notification(title,{body})}catch(e){}}
function reminderTick(){
  renderBanner();CPP.remTick();
  if(true)return;
  const key=isoDate(new Date());let last="";try{last=localStorage.getItem("centpips_lastnotify")||""}catch(e){}
  if(last===key)return;try{localStorage.setItem("centpips_lastnotify",key)}catch(e){}
  const t=todayIdx();notify("Time to log your trading day","Day "+t+" target: "+money(T(t)));
}

/* ============ events ============ */
document.addEventListener("click",async e=>{
  const b=e.target.closest("[data-act]");if(!b)return;const d=b.dataset;
  switch(d.act){
    case"goto":goto(d.v);break;
    case"openDay":openDay(Number(d.d));break;
    case"selDay":selectDay(Number(d.d));break;
    case"mood":draft.mood=draft.mood===Number(d.m)?0:Number(d.m);markDirty();rJournal();break;
    case"delTrade":draft.trades.splice(Number(d.i),1);markDirty();renderTrades();journalLive();break;
    case"zoom":$("lbImg").src=draft.shots[Number(d.i)];$("lightbox").showModal();break;
    case"delShot":draft.shots.splice(Number(d.i),1);markDirty();renderShots();break;
    case"delCash":db.cashflow=db.cashflow.filter(c=>String(c.id)!==d.id);persist();rCash();renderChrome();break;
    case"profSwitch":switchProfile(d.id);break;
    case"profDel":delProfile(d.id);break;
    case"cert":certificate();break;
    case"chStart":startChallenge();break;
    case"chFinish":finishChallenge();break;
    case"bkPick":goto("trades");break;
    case"backup":exportBackup(false);break;
    case"theme":db.settings.theme=d.t;applyTheme();persist();rSettings();renderChrome();break;
    case"histDel":if(await uiConfirm("Delete this archived cycle permanently?")){const ar=db.archive.find(a=>String(a.id)===d.id);if(ar)shotsDeleteCycle(ar.cycleId);db.archive=db.archive.filter(a=>String(a.id)!==d.id);persist();rReports()}break;
    case"histExport":{const a=db.archive.find(x=>String(x.id)===d.id);if(a)download(`cycle-${a.startDate}.json`,JSON.stringify({version:4,settings:{...db.settings,startDate:a.startDate,planDays:a.planDays,targets:a.targets,currency:a.currency},records:a.records}),"application/json")}break;
  }
});
function togglePriv(){PRIV=!PRIV;db.settings.privacy=PRIV;persist();renderAll();if(view==="settings")$("sPriv").checked=PRIV}
$("privacyBtn").onclick=$("privacyBtn2").onclick=togglePriv;
$("quickLog").onclick=()=>{const t=todayIdx();openDay(t>=1&&t<=N()?t:selected)};
$("jPrev").onclick=()=>selectDay(selected-1);$("jNext").onclick=()=>selectDay(selected+1);
$("jDateIn").onchange=e=>{if(dateOk(e.target.value)){draft.date=e.target.value;$("jDate").textContent=fmtLong(draft.date);markDirty()}};
["jProfit","jLoss"].forEach(id=>{$(id).addEventListener("input",()=>{draft[id==="jProfit"?"profit":"loss"]=$(id).value;markDirty();journalLive()});$(id).addEventListener("keydown",e=>{if(e.key==="Enter")saveDay()})});
$("jNote").addEventListener("input",()=>{draft.note=$("jNote").value;markDirty()});
$("jRules").addEventListener("change",e=>{const i=e.target.dataset.rule;if(i==null)return;const r=db.settings.rules[i];draft.rules=draft.rules.filter(x=>x!==r);if(e.target.checked)draft.rules.push(r);markDirty()});
$("jSave").onclick=saveDay;$("jClear").onclick=clearDay;$("jPdf").onclick=dailyPDF;$("tAdd").onclick=addTrade;
["tPair","tLots","tPnl","tNote"].forEach(id=>$(id).addEventListener("keydown",e=>{if(e.key==="Enter")addTrade()}));
document.querySelectorAll("#v-tools input,#v-tools select").forEach(i=>i.addEventListener("input",()=>{if(i.id==="pcPreset")$("pcPip").value=i.value;toolsCalc()}));
$("rMonth").onclick=fullPDF;$("rDay").onclick=()=>{selected=clamp(selected,1,N());dailyPDF()};$("rCsv").onclick=exportCSV;$("rTradesCsv").onclick=exportTradesCSV;$("rExport").onclick=()=>exportBackup(false);
$("rImport").onclick=()=>{$("iText").value="";$("iFile").value="";$("importDlg").showModal()};$("iCancel").onclick=()=>$("importDlg").close();$("iGo").onclick=doImport;
$("iFile").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{$("iText").value=String(r.result)};r.readAsText(f)};
$("rArchive").onclick=archiveCycle;
$("sSave").onclick=saveSettings;
$("secEnable").onclick=async()=>{const pw=await askSecret("Create an app password","Pick a password you will remember. If you forget it, your data cannot be recovered. Tip: export an encrypted backup afterwards.",true);if(!pw)return;try{await enableLock(pw);renderSecurity();renderChrome();toast("App lock is on")}catch(e){SEC.key=null;alert("Could not turn on encryption in this environment.")}};
$("secChange").onclick=async()=>{const cur=await askSecret("Current password","Enter your current password.",false);if(!cur)return;try{await unlockWith(cur,lastEnv)}catch(e){alert("Wrong password.");return}
  const nw=await askSecret("New password","Choose your new password. Tip: exactly 6 digits gives you a PIN keypad lock screen; anything longer is a passphrase.",true);if(!nw)return;const old=SEC.key;const salt=crypto.getRandomValues(new Uint8Array(16));const nk=await deriveKey(nw,salt,310000);await rekeyShots(old,nk);SEC.key=nk;SEC.salt=b64(salt);SEC.iter=310000;BIO.clear();LKP.setKind(nw);persist();await persistChain;toast("Password changed. Turn fingerprint unlock on again if you use it")};
$("secDisable").onclick=async()=>{const cur=await askSecret("Turn off app lock","Enter your password to decrypt your data and turn the lock off.",false);if(!cur)return;try{await unlockWith(cur,lastEnv)}catch(e){alert("Wrong password.");return}await disableLock();renderSecurity();renderChrome();toast("App lock is off")};
$("secLockNow").onclick=lockNow;$("lockBtn").onclick=lockNow;
$("secAuto").onchange=()=>{db.settings.security.autoLockMin=Number($("secAuto").value);persist()};
$("secHide").onchange=()=>{db.settings.security.lockOnHide=$("secHide").checked;persist()};
$("secCap").onchange=()=>{db.settings.security.blockCapture=$("secCap").checked;persist();if(NATIVE_AND)window.AndroidNative.setSecure(db.settings.security.blockCapture);else if(window.cpHost)window.cpHost.secure(db.settings.security.blockCapture)};
$("lockGo").onclick=submitLock;$("lockPw").addEventListener("keydown",e=>{if(e.key==="Enter")submitLock()});
$("lockForgot").onclick=async()=>{if(await uiConfirm("Forgot your password? The only way forward is to ERASE all data on this device and start fresh (you can import a backup afterwards). Erase everything?")&&await uiConfirm("This permanently deletes your encrypted data. Continue?"))wipeAll()};
["pointerdown","keydown","touchstart","wheel"].forEach(ev=>document.addEventListener(ev,bumpActivity,{passive:true}));
setInterval(()=>{const m=db.settings.security.autoLockMin;if(SEC.key&&!SEC.locked&&m>0&&Date.now()-lastAct>m*60000)lockNow()},5000);
document.addEventListener("visibilitychange",()=>{if(document.hidden&&SEC.key&&!SEC.locked&&db.settings.security.lockOnHide)lockNow()});
$("rShare").onclick=shareCard;$("rCert").onclick=certificate;$("rExportEnc").onclick=()=>exportBackup(true);
$("aCancel").onclick=()=>$("aboutDlg").close();$("aSave").onclick=saveAbout;
$("aReset").onclick=()=>{$("aDisc").value=DEFAULT_DISCLAIMER};$("aPhotoClear").onclick=()=>{pendingPhoto="";$("aPhoto").value="";$("aPhotoInfo").textContent="Photo will be removed when you save."};
$("aPhoto").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{pendingPhoto=await squarePhoto(f);$("aPhotoInfo").textContent="New photo ready. Press Save."}catch(x){alert("Couldn't read that image.")}};
$("shotAdd").onclick=()=>$("shotFile").click();
$("shotFile").onchange=async e=>{const files=[...e.target.files];e.target.value="";if(!draft||!draft.shotsLoaded)return;
  for(const f of files){if(draft.shots.length>=4){toast("Maximum 4 screenshots per day");break}try{draft.shots.push(await compressImage(f))}catch(x){toast("Couldn't read that image")}}
  markDirty();renderShots()};
$("lbClose").onclick=()=>$("lightbox").close();$("lightbox").addEventListener("click",e=>{if(e.target.id==="lightbox")$("lightbox").close()});
$("cfAdd").onclick=addCash;$("cfAmt").addEventListener("keydown",e=>{if(e.key==="Enter")addCash()});
$("wkSel").onchange=e=>{wkKey=e.target.value;rWeekly()};
$("sRemOn").onchange=async()=>{if($("sRemOn").checked&&"Notification" in window&&Notification.permission==="default"){try{const p=await Notification.requestPermission();toast(p==="granted"?"Notifications enabled":"Notifications blocked — in-app reminder will still show")}catch(x){}}};
$("sRemTest").onclick=async()=>{if(!("Notification" in window)){toast("This browser doesn't support notifications");return}
  let p=Notification.permission;if(p==="default")p=await Notification.requestPermission();
  if(p==="granted"){notify("CentPipsTracker","Test notification — reminders are working.");toast("Test notification sent")}else toast("Notifications are blocked in this browser")};$("sDays").addEventListener("change",resizeGrid);
$("profBtn").onclick=openProfiles;$("profBtn2").onclick=openProfiles;$("profClose").onclick=()=>$("profDlg").close();$("profAdd").onclick=addProfile;$("lockSwitch").onclick=openProfiles;
$("chStart").onclick=startChallenge;$("chFinish").onclick=finishChallenge;$("chUnlock").onclick=unlockChallenge;
$("bkBtn").onclick=()=>$("bkFile").click();$("bkFile").onchange=e=>{const f=e.target.files[0];e.target.value="";importBroker(f)};
$("gGen").onclick=()=>{const n=clamp(Math.round(num($("sDays").value)),5,90);$("sDays").value=n;buildTargetGrid(genTargets(n,num($("gStart").value),num($("gStep").value),Math.round(num($("gEvery").value))||1))};
$("gDef").onclick=()=>{$("sDays").value=30;buildTargetGrid(DEFAULT_30)};
$("sPriv").onchange=()=>{PRIV=$("sPriv").checked;db.settings.privacy=PRIV;persist();renderChrome()};
$("sWipe").onclick=async()=>{if(!await uiConfirm("Delete ALL records and archived cycles? Export a backup first if you may need them."))return;if(!await uiConfirm("Really delete everything? This cannot be undone."))return;
  const ids=[db.settings.cycleId,...db.archive.map(a=>a.cycleId)];db.records={};db.archive=[];db.cashflow=[];db.reviews={};ids.forEach(shotsDeleteCycle);db.settings.cycleId=newId();db.settings.challenge={locked:false,startedAt:""};persist();loadDraft();goto("dashboard");toast("All records deleted")};
document.addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="s"){e.preventDefault();saveDay();return}
  if(e.target.closest&&e.target.closest("input,textarea,select,dialog"))return;
  if(/^[1-8]$/.test(e.key)){goto(VIEWS[Number(e.key)-1][0]);return}
  if(e.key==="ArrowLeft"&&view==="journal")selectDay(selected-1);else if(e.key==="ArrowRight"&&view==="journal")selectDay(selected+1);
  else if(e.key.toLowerCase()==="p")togglePriv();
  else if(e.key.toLowerCase()==="t"){const t=todayIdx();if(t>=1&&t<=N())openDay(t)}
});
let rsz;window.addEventListener("resize",()=>{clearTimeout(rsz);rsz=setTimeout(()=>{if(view==="dashboard"||view==="analytics")RENDER[view]()},150)});
window.addEventListener("beforeunload",e=>{if(dirty){e.preventDefault();e.returnValue=""}});
setInterval(reminderTick,30000);
window.addEventListener("hashchange",()=>{const v=location.hash.slice(1);if(RENDER[v]&&v!==view)goto(v)});

/* ============ welcome wizard ============ */
function showWelcome(){$("wName").value=db.settings.name==="Trader"?"":db.settings.name;$("wStart").value=db.settings.startDate;$("welcomeDlg").showModal()}
$("wGo").onclick=()=>{
  const S=db.settings,n=Math.round(num($("wDays").value))||30,sb=num($("wBal").value);
  S.name=$("wName").value.trim().slice(0,40)||"Trader";S.currency=$("wCur").value;S.startBalance=sb>0?sb:0;if(dateOk($("wStart").value))S.startDate=$("wStart").value;
  S.planDays=n;S.targets=n===30?DEFAULT_30.slice():genTargets(n,1,1,Math.max(1,Math.round(n/6)));S.onboarded=true;persist();$("welcomeDlg").close();loadDraft();renderAll();goto("dashboard");toast("You're all set — happy trading!");
};
$("welcomeDlg").addEventListener("cancel",e=>e.preventDefault());

/* ============ init ============ */
/* ============ v7 additions ============ */
/* ---- small in-app text prompt (desktop shells have no window.prompt) ---- */
function askText(msg,def){return new Promise(res=>{
  const d=$("askDlg");$("askTitle").textContent=msg;$("askIn").value=def||"";let done=false;
  const fin=v=>{if(done)return;done=true;d.close();res(v)};
  $("askOk").onclick=()=>fin($("askIn").value);$("askCancel").onclick=()=>fin(null);d.oncancel=()=>fin(null);
  $("askIn").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();fin($("askIn").value)}};
  d.showModal();$("askIn").focus();$("askIn").select()})}

/* ---- "More" sheet for phones ---- */
document.addEventListener("click",e=>{if(e.target.closest("#moreBtn")){$("moreList").innerHTML=VIEWS.map(([id,t,ic])=>`<button data-act="goto" data-v="${id}">${svg(ic)}<span>${esc(t)}</span></button>`).join("");$("moreDlg").showModal()}});
$("moreClose").onclick=()=>$("moreDlg").close();
$("moreDlg").addEventListener("click",e=>{if(e.target===$("moreDlg")||e.target.closest("button[data-act=goto]"))$("moreDlg").close()});

/* ---- trade helpers ---- */
const trKey=t=>("MT"+(t.id||String(t.time).replace(/\D/g,"")+t.pair+t.pnl)).slice(0,40);
function recalc(rec){let p=0,l=0;rec.trades.forEach(x=>{if(x.pnl>0)p+=x.pnl;else l-=x.pnl});rec.profit=+p.toFixed(2);rec.loss=+l.toFixed(2);rec.tradeCount=0}
function ensureRec(d){let rec=db.records[d];if(!rec)rec=db.records[d]={date:dayDate(d),profit:0,loss:0,note:"",mood:0,rules:[],rulesTotal:db.settings.rules.length,trades:[],tradeCount:0,shotCount:0};return rec}
function allTrades(){const out=[];Object.keys(db.records).map(Number).forEach(d=>{const r=db.records[d];(r.trades||[]).forEach((t,i)=>out.push({d,i,t,date:r.date||dayDate(d)}))});return out}

/* ============ Trades page ============ */
let trShow=150,trEdit=null;
function rTrades(){
  rImport();CPP.stratFilter();
  const q=($("trQ").value||"").trim().toLowerCase(),src=$("trSrc").value,res=$("trRes").value;
  const all=allTrades();
  let rows=all.filter(x=>{const t=x.t;if(src==="mt"&&t.src!=="mt")return false;if(src==="manual"&&t.src==="mt")return false;
    if(res==="win"&&!(t.pnl>0))return false;if(res==="loss"&&!(t.pnl<0))return false;
    const sf=$("trSF")?$("trSF").value:"";if(sf&&t.strat!==sf)return false;if(q&&!`${t.pair} ${t.note} ${t.setup} ${t.tag} ${t.strat} ${t.sess||""} ${x.date}`.toLowerCase().includes(q))return false;return true});
  rows.sort((a,b)=>b.d-a.d||String(b.t.tm||"").localeCompare(String(a.t.tm||""))||b.i-a.i);
  const net=rows.reduce((s,x)=>s+x.t.pnl,0),wins=rows.filter(x=>x.t.pnl>0).length,mt=all.filter(x=>x.t.src==="mt").length;
  $("trSum").innerHTML=`<div><b>${rows.length}</b><small>shown of ${all.length}</small></div><div><b class="${cls(net)}">${moneyS(+net.toFixed(2))}</b><small>net result</small></div><div><b>${rows.length?Math.round(wins/rows.length*100)+"%":"—"}</b><small>win rate</small></div><div><b>${mt}</b><small>from MT4/MT5 · ${all.length-mt} by hand</small></div>`;
  const vis=rows.slice(0,trShow);
  $("trTbl").innerHTML=`<tr><th>Date</th><th>Source</th><th>Pair</th><th>Side</th><th>Lots</th><th>Result</th><th>Strategy</th><th>Setup</th><th>Tag</th><th>Note</th><th></th></tr>`+
   (vis.length?vis.map(x=>{const t=x.t;return`<tr><td style="white-space:nowrap">${esc(x.date)}${t.tm?`<div class="hint" style="font-size:11px">${esc(String(t.tm).slice(11,16))}</div>`:""}</td><td><span class="src-chip${t.src==="mt"?" mt":""}">${t.src==="mt"?"MT4/5":"Manual"}</span></td><td>${esc(t.pair||"—")}</td><td>${esc(t.side)}</td><td>${t.lots||"—"}</td><td class="${cls(t.pnl)}">${moneyS(t.pnl)}</td><td>${esc(t.strat||"—")}</td><td>${esc(t.setup||"—")}</td><td>${esc(t.tag||"—")}</td><td style="text-align:left;color:var(--muted)">${esc(t.note)}</td><td style="white-space:nowrap"><button class="icon" data-tr="edit" data-d="${x.d}" data-i="${x.i}" title="Edit">✎ Edit</button></td></tr>`}).join(""):`<tr><td colspan="11" style="text-align:center;color:var(--muted)">${all.length?"No trades match your filters.":"No trades yet. Add one here, in the Journal, or import your MT4 / MT5 history."}</td></tr>`);
  $("trMore").style.display=rows.length>trShow?"":"none";
}
function openTradeDlg(d,i){
  const S=db.settings;trEdit={d,i};const nw=i<0,t=nw?{pair:"",side:"Buy",lots:"",pnl:"",setup:"",tag:"",note:""}:db.records[d].trades[i];
  $("trTitle").textContent=nw?"Add a trade":"Edit trade";
  $("trInfo").textContent=nw?"Manual trade":(t.src==="mt"?`Imported from MetaTrader${t.tk?" · "+t.tk.replace(/^MT/,"#"):""}${t.tm?" · "+t.tm:""}. You can correct anything; re-importing the same file will not duplicate it.`:"Added by hand");
  $("trDate").min=S.startDate;$("trDate").max=addDays(S.startDate,N()-1);$("trDate").value=nw?isoDate(new Date()):(db.records[d].date||dayDate(d));
  if(nw){const ti=todayIdx();if(ti<1||ti>N())$("trDate").value=S.startDate}
  $("trPair").value=t.pair;$("trSide").value=t.side;$("trLots").value=t.lots===""?"":t.lots;$("trPnl").value=t.pnl;$("trSetup").value=t.setup||"";$("trStrat").value=t.strat||"";$("trTag").value=t.tag||"";$("trNote").value=t.note||"";CPP.txFill(nw?null:t);
  $("trDel").style.display=nw?"none":"";$("trDlg").showModal();$("trPair").focus();
}
async function trGuard(...days){if(dirty&&days.includes(selected)&&!await uiConfirm("You have unsaved Journal changes for that day. Saving here will discard them. Continue?"))return false;return true}
async function saveTradeDlg(){
  const S=db.settings,iso=$("trDate").value;if(!dateOk(iso)){toast("Choose a valid date");return}
  const nd=dayIdxOf(iso);if(nd<1||nd>N()){alert(`That date is outside your plan (${S.startDate} → ${addDays(S.startDate,N()-1)}).`);return}
  const pr=$("trPnl").value.trim();if(pr===""||!Number.isFinite(Number(pr))){toast("Enter the result (use − for a loss)");return}
  const {d,i}=trEdit;if(!await trGuard(d,nd))return;
  const base=i>=0?db.records[d].trades[i]:{};
  const t=Object.assign({},base,{pair:$("trPair").value.trim().toUpperCase().slice(0,12),side:$("trSide").value==="Sell"?"Sell":"Buy",lots:Math.max(0,num($("trLots").value)),pnl:+Number(pr).toFixed(2),setup:$("trSetup").value,strat:$("trStrat").value.trim().slice(0,30),tag:$("trTag").value,note:$("trNote").value.trim().slice(0,40)},CPP.txRead());
  if(i<0)Object.assign(t,{src:"",tk:"",tm:"",hr:-1});
  const target=db.records[nd];
  if(target&&(i<0||nd!==d)&&!target.trades.length&&(target.profit||target.loss)&&!await uiConfirm(`Day ${nd} has manual profit/loss totals. Adding a trade replaces them with the total of its trades. Continue?`))return;
  if(i>=0&&nd===d){db.records[d].trades[i]=t;recalc(db.records[d])}
  else{
    if(i>=0){const rec=db.records[d];rec.trades.splice(i,1);recalc(rec)}
    const dest=ensureRec(nd);if(dest.trades.length>=200){toast("That day already has 200 trades");return}
    dest.trades.push(t);recalc(dest);
  }
  $("trDlg").close();persist();loadDraft();renderAll();toast(i<0?"Trade added":"Trade saved");
}
async function deleteTradeDlg(){
  const {d,i}=trEdit;if(i<0||!await trGuard(d))return;if(!await uiConfirm("Delete this trade? You can bring an imported one back by importing the file again."))return;
  const rec=db.records[d];rec.trades.splice(i,1);recalc(rec);$("trDlg").close();persist();loadDraft();renderAll();toast("Trade deleted");
}
$("trAdd").onclick=()=>openTradeDlg(0,-1);$("trSave").onclick=saveTradeDlg;$("trDel").onclick=deleteTradeDlg;$("trCancel").onclick=()=>$("trDlg").close();
$("trMore").onclick=()=>{trShow+=150;rTrades()};$("trCsv").onclick=exportTradesCSV;
["trQ","trSrc","trRes","trSF"].forEach(i=>$(i).addEventListener("input",()=>{trShow=150;rTrades()}));
$("trTbl").addEventListener("click",e=>{const b=e.target.closest("[data-tr=edit]");if(b)openTradeDlg(Number(b.dataset.d),Number(b.dataset.i))});
$("trDlg").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.tagName==="INPUT"){e.preventDefault();saveTradeDlg()}});

/* ============ Import page (MT4 / MT5) ============ */
let IMP=null;
function annotateImport(tr){
  const n=N();
  return tr.map(t=>{const d=dayIdxOf(t.date),key=trKey(t);let st="new";
    if(d<1||d>n)st="outside";
    else{const rec=db.records[d];if(rec){if(rec.trades.some(x=>(x.tk||x.note)===key))st="dup";else if(!rec.trades.length&&(rec.profit||rec.loss))st="manual"}}
    return Object.assign({},t,{d,key,st})});
}
async function importBroker(file){
  if(!file)return;
  if(file.size>30e6){alert("That file is too large.");return}
  let tr;try{tr=parseBroker(tableRows(decodeBuf(await file.arrayBuffer())))}catch(e){alert("Could not read that file.");return}
  if(!tr.length){alert("No closed trades were found.\n\nExport the history from MT5/MT4 as HTML or CSV (Account History → right-click → Report) and make sure it includes closed trades with the Profit column.");return}
  IMP={name:file.name,rows:annotateImport(tr)};goto("trades");setTimeout(()=>{const p=$("impPrev");if(p)p.scrollIntoView({behavior:"smooth",block:"start"})},150);
}
function rImport(){
  const el=$("impPrev");if(!IMP){el.style.display="none";return}
  const S=db.settings,r=IMP.rows,c=k=>r.filter(x=>x.st===k).length,nw=c("new"),dup=c("dup"),out=c("outside"),man=c("manual");
  const netNew=r.filter(x=>x.st==="new").reduce((s,x)=>s+x.pnl,0),days=new Set(r.filter(x=>x.st==="new").map(x=>x.d)).size;
  const lab={new:"Will be added",dup:"Already imported",outside:"Outside plan dates",manual:"Day has manual totals"};
  el.style.display="";
  el.innerHTML=`<div class="card-h"><h3>Preview · ${esc(IMP.name)}</h3><button class="ghost" id="impCancel">Cancel</button></div>
   <div class="sumrow"><div><b>${r.length}</b><small>closed trades found</small></div><div><b class="${nw?"pos":""}">${nw}</b><small>new, across ${days} day(s)</small></div><div><b class="${cls(netNew)}">${moneyS(+netNew.toFixed(2))}</b><small>net of new trades</small></div><div><b>${dup}</b><small>already in the app</small></div><div><b>${out}</b><small>outside ${esc(S.startDate)} → ${esc(addDays(S.startDate,N()-1))}</small></div></div>
   ${man?`<label style="display:flex;gap:10px;align-items:center;margin:6px 0;color:var(--text)"><input type="checkbox" id="impRepl" style="width:auto"> Replace the manual totals on ${man} trade(s)' days with the imported trades</label>`:""}
   <div class="tscroll" style="max-height:340px;overflow:auto"><table><tr><th>Date</th><th>Time</th><th>Pair</th><th>Side</th><th>Lots</th><th>Result</th><th>Status</th></tr>${r.slice(0,150).map(x=>`<tr><td>${esc(x.date)}</td><td>${esc(String(x.time).slice(11,16))}</td><td>${esc(x.pair)}</td><td>${esc(x.side)}</td><td>${x.lots}</td><td class="${cls(x.pnl)}">${moneyS(x.pnl)}</td><td><span class="st ${x.st}">${lab[x.st]}</span></td></tr>`).join("")}</table></div>
   ${r.length>150?`<div class="hint">Showing the first 150 of ${r.length}.</div>`:""}
   <div class="hint" style="margin-top:8px">Report times are your broker's server time, so a trade near midnight can land on the neighbouring day. You can fix any trade afterwards in the table below.</div>
   <div class="actions"><button class="primary" id="impGo" ${nw||(man&&true)?"":"disabled"}>Import ${nw} new trade(s)</button><button id="impCancel2">Cancel</button></div>`;
  $("impCancel").onclick=$("impCancel2").onclick=()=>{IMP=null;rImport()};
  $("impGo").onclick=commitImport;
}
async function commitImport(){
  const S=db.settings,repl=!!($("impRepl")&&$("impRepl").checked);let added=0,skipped=0;const touched=new Set();
  if(dirty&&IMP.rows.some(x=>x.d===selected&&(x.st==="new"||(x.st==="manual"&&repl)))&&!await uiConfirm("You have unsaved Journal changes for a day that is being imported. Continue and discard them?"))return;
  IMP.rows.forEach(t=>{
    if(t.st==="dup"||t.st==="outside"||(t.st==="manual"&&!repl))return;
    const rec=ensureRec(t.d);if(t.st==="manual"){rec.profit=0;rec.loss=0}
    if(rec.trades.length>=200){skipped++;return}
    rec.trades.push({pair:t.pair,side:t.side,lots:+t.lots.toFixed(2),pnl:t.pnl,note:"",setup:"",tag:"",hr:t.hr,src:"mt",tk:t.key,tm:String(t.time||"").slice(0,19)});touched.add(t.d);added++;
  });
  touched.forEach(d=>recalc(db.records[d]));
  const n=added;IMP=null;persist();loadDraft();renderAll();
  toast(`Imported ${n} trade(s)${skipped?`, ${skipped} skipped (200 per day max)`:""}`);
  if(n){$("impPrev").style.display="";$("impPrev").innerHTML=`<h3>✅ Imported ${n} trade(s)</h3><div class="hint">Day totals were calculated from the trades. Review or correct any trade on the Trades page.</div><div class="actions"><button data-act="goto" data-v="dashboard">Back to dashboard</button></div>`}
}
(()=>{const dz=$("impDrop");["dragenter","dragover"].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add("over")}));
  ["dragleave","drop"].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove("over")}));
  dz.addEventListener("drop",e=>{const f=e.dataTransfer&&e.dataTransfer.files[0];if(f)importBroker(f)})})();

/* ============ Fingerprint / Windows Hello ============ */
const BIO={map:{},n:0,flag:()=>"cp_bio_"+PID,
  has(){try{return localStorage.getItem(BIO.flag())==="1"}catch(e){return false}},
  async avail(){try{if(NATIVE_AND&&window.AndroidNative.bioAvailable)return !!window.AndroidNative.bioAvailable();if(window.cpHost&&window.cpHost.bio)return !!(await window.cpHost.bio.available())}catch(e){}return false},
  call(fn,...a){return new Promise(res=>{const id=String(++BIO.n);BIO.map[id]=res;try{window.AndroidNative[fn](id,...a)}catch(e){delete BIO.map[id];res({ok:false})}})},
  async enroll(secret){let ok=false;try{if(NATIVE_AND){ok=!!(await BIO.call("bioEnroll",PID,secret)).ok}else if(window.cpHost&&window.cpHost.bio){ok=!!(await window.cpHost.bio.enroll(PID,secret))}}catch(e){}
    if(ok){try{localStorage.setItem(BIO.flag(),"1")}catch(e){}}return ok},
  async unlock(){try{if(NATIVE_AND){const r=await BIO.call("bioUnlock",PID);return r.ok?r.payload:null}if(window.cpHost&&window.cpHost.bio)return await window.cpHost.bio.unlock(PID)}catch(e){}return null},
  clear(){try{localStorage.removeItem(BIO.flag())}catch(e){}try{if(NATIVE_AND&&window.AndroidNative.bioClear)window.AndroidNative.bioClear(PID);else if(window.cpHost&&window.cpHost.bio)window.cpHost.bio.clear(PID)}catch(e){}if($("secBio"))BIO.sec()},
  async lockUI(){const b=$("lockBio");b.style.display="none";if(!BIO.has()||!(await BIO.avail()))return;b.style.display="";setTimeout(()=>{if(document.body.classList.contains("locked"))b.click()},250)},
  async sec(){const b=$("secBio");if(!SEC.key||!(await BIO.avail())){b.style.display="none";return}b.style.display="";b.textContent=BIO.has()?"👆 Turn off "+(NATIVE_AND?"fingerprint":"biometric")+" unlock":"👆 Turn on "+(NATIVE_AND?"fingerprint":"Windows Hello")+" unlock"}};
window.__cpBio=(id,ok,payload)=>{const f=BIO.map[id];if(f){delete BIO.map[id];f({ok:!!ok,payload})}};
$("lockBio").onclick=async()=>{const pw=await BIO.unlock();if(pw){window.__bioTry=true;$("lockPw").value=pw;await submitLock();window.__bioTry=false}};
$("secBio").onclick=async()=>{
  if(BIO.has()){BIO.clear();toast("Biometric unlock turned off");return}
  const pw=await askSecret("Biometric unlock","Enter your app password once to confirm. After that you can unlock with your fingerprint.",false);if(!pw)return;
  try{if(lastEnv)await unlockWith(pw,lastEnv)}catch(e){alert("That password is not correct.");return}
  const ok=await BIO.enroll(pw);toast(ok?"Biometric unlock is on":"Biometric setup was cancelled");BIO.sec();
};

(async function init(){
  const t0=Date.now();CPX.mount();buildNav();$("logoMark").src=LOGO_MARK;
  ["splashLogo","lockLogo","abBanner"].forEach(id=>{const i=$(id),fb=()=>{i.src=LOGO_MARK;i.style.maxWidth="150px"};i.addEventListener("error",fb,{once:true});if(i.complete&&!i.naturalWidth)fb()});
  const hideSplash=()=>{const sp=$("splash");if(!sp)return;sp.style.opacity="0";setTimeout(()=>sp.remove(),450)};
  const L=await loadData();
  if(L.env){lastEnv=L.env;hideSplash();db=await new Promise(res=>{lockResolve=res;showLockUI()})}else db=L.db;
  {const me=PROF.list.find(p=>p.id===PID);if(!db.settings.onboarded&&me&&me.name&&db.settings.name==="Trader")db.settings.name=me.name;syncProf()}
  PRIV=db.settings.privacy;applyTheme();CPP.afterLoad();
  const t=todayIdx();selected=t>=1&&t<=N()?t:1;loadDraft();
  const h=location.hash.slice(1);goto(RENDER[h]?h:"dashboard");
  if(!db.settings.onboarded)showWelcome();
  if(NATIVE_AND&&window.AndroidNative.setSecure)window.AndroidNative.setSecure(!!db.settings.security.blockCapture);else if(window.cpHost)window.cpHost.secure(!!db.settings.security.blockCapture);
  if("serviceWorker" in navigator&&location.protocol==="https:"&&!NATIVE_WIN&&!NATIVE_AND&&!/claude\.ai|anthropic/.test(location.hostname)){navigator.serviceWorker.register("sw.js").catch(()=>{})}
  setTimeout(hideSplash,Math.max(0,700-(Date.now()-t0)));
})();
