
(() => {
 'use strict';
 // Mode démo GitHub Pages : seules l'intro et ses interactions sont publiées.
 // Mettre false lors de l'intégration au site complet (routes et API /api/contact).
 const PREVIEW_ONLY=true;
 const previewMode=PREVIEW_ONLY||location.protocol==='file:';
 const root=document.querySelector('#intro'),video=document.querySelector('#xoVideo'),still=document.querySelector('#xoStill'),skip=document.querySelector('#skip'),choices=document.querySelector('#choices'),header=document.querySelector('#site-header'),menuButton=document.querySelector('#menuButton'),drawer=document.querySelector('#menuDrawer');
 const shadow=document.querySelector('#xoShadow'), frameCanvas=document.querySelector('#xoFrames'), replay=document.querySelector('#replayIntro');
 const shadowTrack=[[0.0,91.0,0.0,0.0],[0.0,91.0,0.0,0.0],[0.156,35.711,5.0,0.052],[0.486,51.785,5.0,0.248],[1.319,68.625,5.382,0.615],[2.396,84.798,6.419,1.0],[3.299,85.785,7.703,1.0],[3.819,87.02,8.768,1.0],[4.035,87.958,9.276,1.0],[4.174,88.946,9.604,1.0],[4.278,89.686,9.85,1.0],[4.34,89.983,9.997,1.0],[5.069,89.859,11.554,1.0],[6.562,89.612,14.75,1.0],[8.472,89.736,18.765,1.0],[9.861,90.353,21.551,1.0],[10.486,91.094,22.535,1.0],[11.111,91.835,22.043,1.0],[12.5,92.328,19.421,1.0],[13.958,92.699,16.635,1.0],[15.312,92.699,15.242,1.0],[16.643,92.575,17.726,1.0],[18.379,92.328,21.168,1.0],[20.185,92.205,23.954,1.0],[21.215,92.081,24.911,1.0],[22.153,91.835,24.665,1.0],[23.472,91.341,22.862,1.0],[25.312,90.723,19.503,1.0],[27.153,90.23,16.962,1.0],[29.167,89.859,17.782,1.0],[31.16,89.736,21.109,1.0],[33.243,90.106,24.059,1.0],[34.528,90.723,24.96,1.0],[35.556,91.464,24.174,1.0],[36.953,92.081,21.532,1.0],[38.689,92.575,18.09,1.0],[40.078,92.822,15.304,1.0],[41.424,92.699,16.225,1.0],[43.021,92.575,19.503,1.0],[44.931,92.328,22.862,1.0],[46.285,92.205,24.583,1.0],[47.153,91.958,24.829,1.0],[48.333,91.588,23.846,1.0],[49.931,90.97,21.224,1.0],[51.667,90.353,17.782,1.0],[53.646,89.859,17.044,1.0],[55.66,89.736,19.339,1.0],[57.812,89.859,22.944,1.0],[59.444,90.477,24.665,1.0],[60.521,91.094,24.583,1.0],[61.701,91.835,22.944,1.0],[63.368,92.328,19.667,1.0],[64.967,92.699,16.392,1.0],[65.974,92.822,14.344,1.0],[66.397,92.822,14.852,1.0],[67.194,92.822,16.733,1.0],[68.271,92.822,19.109,1.0],[69.236,92.822,21.224,1.0],[69.792,92.822,22.371,1.0],[70.069,92.822,23.026,1.0],[70.243,92.822,23.436,1.0],[70.347,92.822,23.682,1.0],[70.347,92.822,23.682,1.0],[70.278,92.822,23.518,1.0],[70.208,92.822,23.354,1.0],[70.208,92.822,23.354,1.0],[70.208,92.822,23.354,1.0],[70.208,92.699,23.354,1.0],[70.208,92.452,23.354,1.0],[70.208,91.958,23.354,1.0],[70.208,91.464,23.354,1.0],[70.208,90.847,23.354,1.0],[70.208,90.477,23.354,1.0],[70.174,90.23,23.436,1.0],[70.104,90.23,23.6,1.0],[69.965,90.23,23.928,1.0],[69.792,90.23,24.337,1.0],[69.549,90.23,24.747,1.0],[69.306,90.353,25.157,1.0],[69.132,90.6,25.403,1.0],[69.062,90.847,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0],[69.062,90.97,25.567,1.0]];
 // Shadow interpolation is driven by actual media time, including seeks and skipped playback.
 function syncShadow(t){
  const k=Math.max(0,Math.min(shadowTrack.length-1,t*24)),i=Math.floor(k),j=Math.min(i+1,shadowTrack.length-1),f=k-i;
  const a=shadowTrack[i],b=shadowTrack[j];
  const p=a.map((v,n)=>v+(b[n]-v)*f);
  shadow.style.setProperty('--sx',p[0]+'%');
  shadow.style.setProperty('--sy',p[1]+'%');
  shadow.style.setProperty('--sw',p[2]+'%');
  shadow.style.setProperty('--so',p[3]);
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const compact=matchMedia('(orientation: portrait), (max-width: 820px), (max-height: 439px)');
 let mobile=compact.matches;
 root.dataset.layout=mobile?'mobile':'desktop';
 let dockTimer=null, revealTimer=null, dockStarted=null, logoWait=null, brandStarted=false;
 // V30 : certains WebKit décodent le VP9 mais ignorent son canal alpha.
 // iPadOS peut annoncer un Macintosh : les points tactiles identifient alors l'iPad.
 const ua=navigator.userAgent||'';
 const appleTouch=/iPad|iPhone|iPod/i.test(ua)||(
    /Macintosh|MacIntel/i.test(ua+' '+(navigator.platform||''))&&navigator.maxTouchPoints>1);
 const appleWebKit=/AppleWebKit/i.test(ua)&&/Safari/i.test(ua)&&
    !/Chrome|Chromium|CriOS|FxiOS|Edg|OPR|Firefox/i.test(ua);
 const supportsVP9=typeof video.canPlayType!=='function'||!!video.canPlayType('video/webm; codecs="vp9"');
 const useFrames=appleTouch||appleWebKit||!supportsVP9;

 // V32 — une première découverte par navigateur, puis accès direct.
 // Seul ce choix fonctionnel est enregistré. Il ne contient aucun identifiant.
 const SEEN_KEY='xme.intro.seen.v1';
 let seen=false;
 for(const storageName of ['localStorage','sessionStorage']){
  try{if(window[storageName].getItem(SEEN_KEY)==='1')seen=true;}catch(e){}
 }
 let replayRequested=false;
 try{
  const url=new URL(location.href);
  replayRequested=url.searchParams.get('xme_replay')==='1';
  if(replayRequested){
   url.searchParams.delete('xme_replay');
   try{window.history.replaceState(window.history.state,'',url.href);}catch(e){}
  }
 }catch(e){}
 for(const storageName of ['localStorage','sessionStorage']){
  try{window[storageName].setItem(SEEN_KEY,'1');break;}catch(e){}
 }
 const entryMode=reduced.matches?'reduced':replayRequested?'replay':seen?'return':'first';
 const quickEntry=entryMode==='return'||entryMode==='reduced';
 root.dataset.entryMode=entryMode;
 if(quickEntry)root.classList.add('quick-entry');

 // X&ME Control — contrat de télémétrie v1. Aucune transmission réseau
 // ni persistance de données analytiques par défaut. Le raccordement
 // à un collecteur se fera avec connect() lorsque celui-ci sera configuré.
 const analyticsStart=performance.now();
 const device=/iPad|Tablet/i.test(ua)||(appleTouch&&!/iPhone|iPod/i.test(ua))||
  (/Android/i.test(ua)&&!/Mobile/i.test(ua))?'tablet':
  /iPhone|iPod|Android|Mobile/i.test(ua)?'phone':'desktop';
 const viewId=typeof crypto!=='undefined'&&typeof crypto.randomUUID==='function'
  ?crypto.randomUUID():Math.random().toString(36).slice(2)+'-'+Date.now().toString(36);
 let eventNumber=0,availableAt=null,selectedUniverse=null,exitRecorded=false,replayPending=false;
 let completionReason='natural';
 const analyticsEvents=[],analyticsSinks=new Set();
 function sendEvent(sink,event){
  try{const p=sink({...event});if(p&&typeof p.catch==='function')p.catch(()=>{});}catch(e){}
 }
 const analyticsApi=Object.freeze({
  schema:'xme.intro.v1',
  getEvents:()=>analyticsEvents.map(e=>({...e})),
  connect(sink){
   if(typeof sink!=='function')throw new TypeError('XMEIntroAnalytics.connect attend une fonction');
   if(!analyticsSinks.has(sink)){
    analyticsSinks.add(sink);
    for(const ev of analyticsEvents)sendEvent(sink,ev);
   }
   return ()=>analyticsSinks.delete(sink);
  }
 });
 window.XMEIntroAnalytics=analyticsApi;
 function track(event,details={}){
  const ev=Object.freeze({
   schema:'xme.intro.v1',intro_version:33,event,
   view_id:viewId,event_id:viewId+':'+(++eventNumber),
   at:new Date().toISOString(),
   elapsed_ms:Math.max(0,Math.round(performance.now()-analyticsStart)),
   entry_mode:entryMode,device,layout:root.dataset.layout,
   playback:root.dataset.xoPlayback||'still',
   orientation:matchMedia('(orientation: portrait)').matches?'portrait':'landscape',
   preview:previewMode,...details
  });
  analyticsEvents.push(ev);
  for(const sink of analyticsSinks)sendEvent(sink,ev);
  try{window.dispatchEvent(new CustomEvent('xme:analytics',{detail:{...ev}}));}catch(e){}
  return ev;
 }
 function markChoicesAvailable(){
  if(availableAt!==null)return;
  availableAt=performance.now();
  track('intro_choices_ready');
 }
 // Le collecteur de Control peut être préchargé avant intro.js.
 // Aucun envoi sans fonction explicitement raccordée par le site.
 if(typeof window.XMEIntroAnalyticsSink==='function')analyticsApi.connect(window.XMEIntroAnalyticsSink);
 const framePack={"width":960,"height":540,"fps":24,"duration":8,"files":["xo-01.webp","xo-02.webp","xo-03.webp","xo-04.webp","xo-05.webp","xo-06.webp"],"frames":[[0,2,2,1,1,0,0],[0,7,2,1,1,0,0],[0,12,2,5,52,0,140],[0,21,2,12,77,0,131],[0,37,2,26,353,0,103],[0,67,2,54,366,0,95],[0,125,2,76,386,0,83],[0,205,2,82,401,0,74],[0,291,2,85,413,0,68],[0,380,2,89,422,0,63],[0,473,2,92,431,0,58],[0,569,2,92,437,0,56],[0,665,2,108,435,0,54],[0,777,2,134,436,0,52],[0,915,2,180,436,0,52],[0,1099,2,202,438,0,55],[0,1305,2,209,438,0,60],[0,1518,2,212,441,0,59],[0,1734,2,213,439,0,62],[0,2,447,210,444,6,61],[0,216,447,210,444,20,60],[0,430,447,210,447,35,58],[0,644,447,242,449,51,55],[0,890,447,255,443,66,59],[0,1149,447,253,442,79,60],[0,1406,447,253,440,80,62],[0,1663,447,245,438,91,62],[0,2,900,213,435,123,61],[0,219,900,209,429,140,60],[0,432,900,209,433,155,56],[0,645,900,236,431,170,55],[0,885,900,255,434,183,55],[0,1144,900,252,439,200,57],[0,1400,900,253,442,202,58],[0,1657,900,249,442,208,59],[0,2,1346,223,446,237,59],[0,229,1346,209,445,259,59],[0,442,1346,210,449,274,56],[0,656,1346,230,450,288,54],[0,890,1346,253,446,303,56],[0,1147,1346,255,443,318,59],[0,1406,1346,253,443,324,59],[0,1663,1346,250,438,328,62],[1,2,2,230,437,351,61],[1,236,2,209,433,379,60],[1,449,2,210,431,394,58],[1,663,2,221,432,408,55],[1,888,2,249,435,423,54],[1,1141,2,253,438,439,55],[1,1398,2,252,443,447,55],[1,1654,2,252,444,448,56],[1,2,450,239,444,465,58],[1,245,450,209,447,495,58],[1,458,450,210,450,507,55],[1,672,450,209,450,519,55],[1,885,450,211,450,527,55],[1,1100,450,221,451,536,54],[1,1325,450,230,453,542,52],[1,1559,450,234,454,546,51],[1,1797,450,235,451,548,54],[1,2,908,234,450,551,55],[1,240,908,236,450,552,55],[1,480,908,237,449,552,56],[1,721,908,232,447,553,58],[1,957,908,231,446,553,59],[1,1192,908,232,446,552,59],[1,1428,908,233,446,551,59],[1,1665,908,233,446,551,59],[1,2,1362,234,446,550,58],[1,240,1362,237,445,547,56],[1,481,1362,237,441,547,56],[1,722,1362,240,439,544,55],[1,966,1362,241,440,543,52],[1,1211,1362,245,441,539,51],[1,1460,1362,246,442,538,50],[1,1710,1362,249,445,535,47],[2,2,2,249,445,535,47],[2,255,2,250,446,534,46],[2,509,2,250,449,534,43],[2,763,2,250,450,534,43],[2,1017,2,252,451,532,43],[2,1273,2,253,453,531,43],[2,1530,2,253,453,531,43],[2,1787,2,253,453,531,43],[2,2,459,253,453,531,43],[2,259,459,253,453,531,43],[2,516,459,252,453,532,43],[2,772,459,250,453,534,43],[2,1026,459,250,453,534,43],[2,1280,459,251,453,533,43],[2,1535,459,251,453,533,43],[2,1790,459,252,453,532,43],[2,2,916,252,453,532,43],[2,258,916,252,453,532,43],[2,514,916,252,453,532,43],[2,770,916,252,453,532,43],[2,1026,916,252,453,532,43],[2,1282,916,252,453,532,43],[2,1538,916,252,453,532,43],[2,1794,916,252,453,532,43],[2,2,1373,252,453,532,43],[2,258,1373,252,453,532,43],[2,514,1373,252,453,532,43],[2,770,1373,252,453,532,43],[2,1026,1373,252,453,532,43],[2,1282,1373,252,453,532,43],[2,1538,1373,252,453,532,43],[2,1794,1373,252,453,532,43],[3,2,2,252,453,532,43],[3,258,2,252,453,532,43],[3,514,2,252,453,532,43],[3,770,2,252,453,532,43],[3,1026,2,252,453,532,43],[3,1282,2,252,453,532,43],[3,1538,2,252,453,532,43],[3,1794,2,252,453,532,43],[3,2,459,252,453,532,43],[3,258,459,252,453,532,43],[3,514,459,252,453,532,43],[3,770,459,252,453,532,43],[3,1026,459,252,453,532,43],[3,1282,459,252,453,532,43],[3,1538,459,252,453,532,43],[3,2,916,253,453,531,43],[3,259,916,252,453,532,43],[3,515,916,252,453,532,43],[3,771,916,252,453,532,43],[3,1027,916,252,453,532,43],[3,1283,916,251,452,533,43],[3,1538,916,252,452,532,43],[3,1794,916,252,452,532,43],[3,2,1373,252,452,532,43],[3,258,1373,252,452,532,43],[3,514,1373,252,452,532,43],[3,770,1373,252,452,532,43],[3,1026,1373,251,452,533,43],[3,1281,1373,251,452,533,43],[3,1536,1373,250,452,534,43],[3,1790,1373,250,452,534,43],[4,2,2,250,452,534,43],[4,256,2,252,452,532,43],[4,512,2,252,452,532,43],[4,768,2,253,452,531,43],[4,1025,2,253,452,531,43],[4,1282,2,253,452,531,43],[4,1539,2,253,452,531,43],[4,2,458,253,452,531,43],[4,259,458,253,452,531,43],[4,516,458,253,452,531,43],[4,773,458,253,452,531,43],[4,1030,458,253,452,531,43],[4,1287,458,253,453,531,42],[4,1544,458,253,453,531,42],[4,2,915,253,453,531,42],[4,259,915,253,453,531,42],[4,516,915,254,453,530,42],[4,774,915,255,453,529,42],[4,1033,915,257,453,527,42],[4,1294,915,257,453,527,42],[4,1555,915,258,453,526,42],[4,2,1372,260,452,524,43],[4,266,1372,261,452,523,43],[4,531,1372,262,452,522,43],[4,797,1372,265,452,519,43],[4,1066,1372,264,451,520,44],[4,1334,1372,265,452,519,43],[4,1603,1372,266,451,518,44],[5,2,2,266,451,518,44],[5,272,2,267,451,517,44],[5,543,2,267,451,517,44],[5,814,2,267,452,517,43],[5,1085,2,267,452,517,43],[5,1356,2,267,452,517,43],[5,1627,2,267,452,517,43],[5,2,458,267,452,517,43],[5,273,458,267,452,517,43],[5,544,458,267,452,517,43],[5,815,458,267,452,517,43],[5,1086,458,267,452,517,43],[5,1357,458,267,452,517,43],[5,1628,458,267,452,517,43],[5,2,914,267,452,517,43],[5,273,914,267,452,517,43],[5,544,914,267,452,517,43],[5,815,914,267,452,517,43],[5,1086,914,267,452,517,43],[5,1357,914,267,452,517,43],[5,1628,914,267,452,517,43],[5,2,1370,267,452,517,43],[5,273,1370,267,452,517,43],[5,544,1370,267,452,517,43],[5,815,1370,267,452,517,43]]};
 let frameLoad=null, frameRequest=null, frameWait=null, frameAbandoned=false, brandTime=0;
 // Les six planches ne sont téléchargées qu'en mode grand écran compatible Safari.
 // Aucun média animé supplémentaire sur smartphone/portrait.
 function loadAtlas(){
  return Promise.all(framePack.files.map(name=>new Promise((resolve,reject)=>{
   const img=new Image();
   img.decoding='async';
   img.onload=()=>{
    if(typeof img.decode==='function')img.decode().then(()=>resolve(img),()=>resolve(img));
    else resolve(img);
   };
   img.onerror=reject;
   img.src='assets/xo-alpha/'+name;
  }))).catch(()=>null);
 }

 // Séquence V28 — la disparition du logo précède toujours le header.
 // Les seuils de la vidéo sont exprimés en secondes média.
 // Les durées de sortie correspondent aux transitions CSS de la signature.
 const timing={
  logoLead:1650, promise:3.75, dock:5.25, choices:6.98,
  sloganFull:2550, mobileHold:2000,
  desktopExit:1650, mobileExit:1600, separation:80
 };
 let complete=false, startup=null, lastProgress=performance.now(), previous=-1, watch=null;
 if(!mobile&&!quickEntry){
  if(useFrames){
   video.hidden=true;root.dataset.xoPlayback='frames';
   frameLoad=loadAtlas();
  }else{
   root.dataset.xoPlayback='webm';video.preload='auto';video.src=video.dataset.src;
  }
 }else root.dataset.xoPlayback='still';
 track('intro_view',{first_visit:!seen,explicit_replay:replayRequested});
 function exitDuration(){return mobile?timing.mobileExit:timing.desktopExit;}
 function startDock(){
  if(complete||dockStarted!==null)return;
  dockStarted=performance.now();
  root.classList.add('docked');
 }
 function exitRemaining(){
  return dockStarted===null?exitDuration()+timing.separation:
    Math.max(0,exitDuration()+timing.separation-(performance.now()-dockStarted));
 }
 function sync(t) {
  if(complete||mobile)return;
  syncShadow(t);
  if(t>=timing.promise)root.classList.add('promise-on');
  if(t>=timing.dock)startDock();
  // L'apparition des cartes sur desktop reste guidée par la vidéo.
  // Une avance/une reprise de lecture ne doit pas recouvrir le logo.
  if(t>=timing.choices&&dockStarted!==null&&exitRemaining()===0){
   root.classList.add('ready');choices.inert=false;markChoicesAvailable();
  }
 }
 function finish(outcome=completionReason){
  if(complete)return;
  complete=true;clearTimeout(startup);clearTimeout(dockTimer);clearTimeout(revealTimer);clearTimeout(logoWait);clearInterval(watch);
  clearTimeout(frameWait);
  if(frameRequest!==null)cancelAnimationFrame(frameRequest);
  frameAbandoned=true;frameLoad=null;
  video.pause();video.hidden=true;frameCanvas.hidden=true;
  still.hidden=false;syncShadow((shadowTrack.length-1)/24);
  root.classList.add('xo-on','promise-on','docked','ready','finished');
  skip.hidden=true;choices.inert=false;header.inert=false;header.removeAttribute('aria-hidden');
  markChoicesAvailable();
  // Le lien de relance est disponible seulement sur la vue finale.
  replay.hidden=reduced.matches;
  track('intro_complete',{outcome});
 }
 function revealAfterDock(){
  if(complete||revealTimer!==null)return;
  startDock();
  const remaining=exitRemaining();
  if(remaining===0){finish();return;}
  revealTimer=setTimeout(()=>{revealTimer=null;revealAfterDock();},Math.ceil(remaining));
 }
 function endDesktop(){
  if(mobile||complete)return;
  clearInterval(watch);
  // Même si la vidéo se termine après un saut dans le temps, attendre
  // la fin du fondu du logo plutôt que superposer les deux signatures.
  revealAfterDock();
 }
 function monitor(){
  if(complete)return;
  const t=video.currentTime;
  sync(t);
  if(t!==previous){lastProgress=performance.now();previous=t;}
  if(video.ended){endDesktop();return;}
  if(performance.now()-lastProgress>10000){finish('media_timeout');return;}
 }
 // Si le réseau est lent ou une planche manque, passer proprement à la
 // signature et à la pose fixe transparentes, sans essayer le VP9 sur Safari.
 function abandonFrames(){
  if(complete||frameAbandoned)return;
  frameAbandoned=true;clearTimeout(frameWait);frameLoad=null;
  frameCanvas.hidden=true;
  const wait=Math.max(0,brandTime+timing.sloganFull+timing.mobileHold-performance.now());
  completionReason='media_fallback';
  root.dataset.xoPlayback='still';
  track('intro_media_fallback');
  dockTimer=setTimeout(revealAfterDock,wait);
 }
 function beginFrames(){
  if(complete||mobile||frameAbandoned)return;
  frameWait=setTimeout(abandonFrames,8000);
  (frameLoad||Promise.resolve(null)).then(atlas=>{
   if(complete||mobile||frameAbandoned)return;
   clearTimeout(frameWait);frameLoad=null;
   if(!atlas){abandonFrames();return;}
   const ctx=frameCanvas.getContext('2d',{alpha:true});
   if(!ctx){abandonFrames();return;}
   frameCanvas.hidden=false;root.classList.add('xo-on');
   const start=performance.now();
   let last=-1;
   function frame(now){
    if(complete||mobile||frameAbandoned)return;
    const t=Math.max(0,Math.min(framePack.duration,(now-start)/1000));
    const i=Math.min(framePack.frames.length-1,Math.floor(t*framePack.fps));
    if(i!==last){
     const [sheet,sx,sy,w,h,dx,dy]=framePack.frames[i];
     try{
      ctx.clearRect(0,0,framePack.width,framePack.height);
      ctx.drawImage(atlas[sheet],sx,sy,w,h,dx,dy,w,h);
     }catch(e){abandonFrames();return;}
     last=i;
    }
    sync(t);
    if(t>=framePack.duration){frameRequest=null;endDesktop();return;}
    frameRequest=requestAnimationFrame(frame);
   }
   frame(start);
  }).catch(abandonFrames);
 }
 function begin(){
  if(complete||mobile)return;
  if(useFrames){beginFrames();return;}
  root.classList.add('xo-on');
  video.muted=true;
  lastProgress=performance.now();
  video.play().catch(()=>finish('media_error'));
  watch=setInterval(monitor,35);
  if(typeof video.requestVideoFrameCallback==='function'){
   const frame=(_now,meta)=>{if(complete||video.ended)return;sync(meta.mediaTime);video.requestVideoFrameCallback(frame);};
   video.requestVideoFrameCallback(frame);
  }
 }
 video.addEventListener('timeupdate',()=>sync(video.currentTime));
 video.addEventListener('ended',endDesktop);
 video.addEventListener('error',()=>{if(!mobile&&!useFrames&&!quickEntry)finish('media_error');});
 skip.addEventListener('click',()=>{
  if(complete)return;
  track('intro_skip');finish('skipped');
 });
 replay.addEventListener('click',()=>{
  if(!complete||replayPending||reduced.matches)return;
  replayPending=true;replay.classList.add('replay-pressed');
  track('intro_replay');
  try{
   const url=new URL(location.href);
   url.searchParams.set('xme_replay','1');
   setTimeout(()=>window.location.replace(url.href),200);
  }catch(e){replayPending=false;replay.classList.remove('replay-pressed');}
 });
 // Mesurer une sortie (best effort, notamment sur iOS). Une sortie
 // vers un univers ou une relance volontaire n'est pas un abandon.
 window.addEventListener('pagehide',e=>{
  if(exitRecorded)return;
  exitRecorded=true;
  track('intro_exit',{
   phase:complete?'after_complete':'before_complete',
   exit_reason:replayPending?'replay':selectedUniverse?'universe_selected':'pagehide',
   selected_universe:selectedUniverse,
   persisted:!!e.persisted
  });
 });
 window.addEventListener('pageshow',e=>{if(e.persisted)exitRecorded=false;});
 function startBrand(){
  if(complete||brandStarted)return;
  brandStarted=true;brandTime=performance.now();clearTimeout(logoWait);
  root.classList.add('brand-live');
  track('intro_animation_start');
  if(mobile){
   // 0–1,7 s : logo ; 1,65–2,55 s : slogan ;
   // 2,55–4,55 s : signature nette et immobile ;
   // 4,55–6,15 s : rétrécissement et fondu, puis arrivée du header et des cartes.
   dockTimer=setTimeout(revealAfterDock,timing.sloganFull+timing.mobileHold);
  }else startup=setTimeout(begin,timing.logoLead);
 }
 if(quickEntry)finish(entryMode==='reduced'?'reduced_motion':'returning');
 else{
  // Ne pas consommer l'animation d'entrée pendant le chargement du PNG.
  const logo=document.querySelector('.brand-intro img');
  if(!logo||logo.complete)startBrand();
  else{
   logo.addEventListener('load',startBrand,{once:true});
   logo.addEventListener('error',startBrand,{once:true});
   // Ne jamais bloquer l'accès à la page si la ressource ne répond pas.
   logoWait=setTimeout(startBrand,4000);
   if(logo.complete)startBrand();
  }
 }
 // Une rotation ou un redimensionnement pendant l'intro bascule vers la
 // composition finale appropriée. Jamais de redémarrage de l'introduction.
 compact.addEventListener('change',()=>{
  const next=compact.matches;if(next===mobile)return;
  mobile=next;root.dataset.layout=mobile?'mobile':'desktop';
  if(!complete)finish('layout_change');
 });
 reduced.addEventListener('change',e=>{if(e.matches){if(!complete)finish('reduced_motion');replay.hidden=true;}else if(complete)replay.hidden=false;});
 function closeMenu(){if(drawer.open)drawer.close();}
 menuButton.addEventListener('click',()=>{
  if(complete&&!drawer.open){
   drawer.showModal();menuButton.setAttribute('aria-expanded','true');document.body.classList.add('menu-open');
  }
 });
 document.querySelector('#menuClose').addEventListener('click',closeMenu);
 drawer.addEventListener('click',e=>{if(e.target===drawer){const r=drawer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeMenu();}});
 drawer.addEventListener('close',()=>{menuButton.setAttribute('aria-expanded','false');if(!contactDialog.open){document.body.classList.remove('menu-open');menuButton.focus();}});

 // Contact: same-origin direct delivery on the deployed site; explicit mailto
 // fallback when opened locally. Never pretend a draft is a sent message.
 const contactDialog=document.querySelector('#contactDialog'),contactForm=document.querySelector('#contactForm');
 const contactSend=document.querySelector('#contactSend'),contactFallback=document.querySelector('#contactFallback');
 const contactStatus=document.querySelector('#contactStatus'),contactLocal=document.querySelector('#contactLocal');
 const emailDestination='contact@xandme.fr';
 let sending=false;
 contactLocal.hidden=!previewMode;
 function messageStatus(text,kind=''){
  contactStatus.textContent=text;contactStatus.className='contact-status'+(kind?' '+kind:'');contactStatus.hidden=false;
 }
 function contactData(){
  const data={};
  for(const key of ['firstName','lastName','email','phone','company','message','website'])data[key]=String(contactForm.elements.namedItem(key).value||'').trim();
  return data;
 }
 function draftMail(data){
  const subject='X&ME – Nouveau message de contact';
  const lines=[
   'Prénom : '+data.firstName,'Nom : '+data.lastName,'E-mail : '+data.email,
   'Téléphone : '+(data.phone||'Non renseigné'),'Entreprise : '+(data.company||'Non renseignée'),
   '', 'Message :',data.message
  ];
  messageStatus('Votre message est préparé. Merci de confirmer son envoi dans votre messagerie.');
  window.location.href='mailto:'+emailDestination+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lines.join('\r\n'));
 }
 document.querySelector('#contactOpen').addEventListener('click',()=>{
  closeMenu();
  contactDialog.showModal();document.body.classList.add('menu-open');
  document.querySelector('#contactFirst').focus();
 });
 document.querySelector('#contactClose').addEventListener('click',()=>contactDialog.close());
 contactDialog.addEventListener('click',e=>{if(e.target===contactDialog){const r=contactDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)contactDialog.close();}});
 contactDialog.addEventListener('close',()=>{document.body.classList.remove('menu-open');menuButton.focus();});
 contactFallback.addEventListener('click',()=>{if(contactForm.reportValidity())draftMail(contactData());});
 contactForm.addEventListener('submit',async e=>{
  e.preventDefault();
  if(sending||!contactForm.reportValidity())return;
  const data=contactData();
  if(!data.firstName||!data.lastName||!data.message||data.website){messageStatus('Merci de vérifier les champs du formulaire.','error');return;}
  if(previewMode){draftMail(data);return;}
  sending=true;contactSend.disabled=true;contactSend.textContent='Envoi en cours…';contactFallback.hidden=true;
  messageStatus('Envoi en cours…');
  const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),20000);
  try{
   const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:controller.signal});
   const result=await response.json();
   if(!response.ok||result.ok!==true)throw new Error('Envoi non confirmé');
   contactForm.reset();messageStatus('Merci ! Votre message a bien été transmis au service de messagerie X&ME.','success');
  }catch(err){
   messageStatus('L’envoi n’a pas pu être confirmé. Vous pouvez patienter, réessayer ou utiliser votre messagerie.','error');
   contactFallback.hidden=false;
  }finally{
   clearTimeout(timeout);sending=false;contactSend.disabled=false;contactSend.textContent='Envoyer';
  }
 });

 // Mesurer les deux destinations, y compris via le menu, avant que
 // le mode de démonstration remplace les href par des ancres.
 document.querySelectorAll('a[href="/entrepreneurs"],a[href="/entreprises"]').forEach(a=>{
  const universe=a.getAttribute('href')==='/entrepreneurs'?'entrepreneurs_tpe':'dirigeants_pme_grands_comptes';
  const source=a.classList.contains('choice')?'card':'menu';
  a.addEventListener('click',()=>{
   const firstChoice=selectedUniverse===null;
   selectedUniverse=universe;
   track('universe_select',{
    universe,source,first_choice:firstChoice,
    choice_delay_ms:availableAt===null?null:Math.max(0,Math.round(performance.now()-availableAt))
   });
  });
 });
 // Routes from standalone preview are intentionally not fetched from disk.
 // For integration, connect the proposed legal/contact routes to the actual pages.
 const note=document.querySelector('#previewNote');
 document.querySelector('#noteClose').addEventListener('click',()=>note.hidden=true);
 if(previewMode)document.querySelectorAll('a[href^="/"]').forEach(a=>{
  const route=a.getAttribute('href');
  a.dataset.route=route;
  a.setAttribute('href','#'+route.slice(1));
  a.addEventListener('click',e=>{
   e.preventDefault();closeMenu();
   document.querySelector('#previewText').textContent='Page « '+a.textContent.trim().replace(/\s+/g,' ')+' » : à raccorder au site X&ME.';
   note.hidden=false;
  });
 });
})();
