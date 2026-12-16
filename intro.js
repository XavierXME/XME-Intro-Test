
(() => {
 'use strict';
 // Mode démo GitHub Pages : seules l'intro et ses interactions sont publiées.
 // Mettre false lors de l'intégration au site complet (routes et API /api/contact).
 const PREVIEW_ONLY=true;
 const previewMode=PREVIEW_ONLY||location.protocol==='file:';
 const root=document.querySelector('#intro'),video=document.querySelector('#xoVideo'),still=document.querySelector('#xoStill'),skip=document.querySelector('#skip'),choices=document.querySelector('#choices'),header=document.querySelector('#site-header'),menuButton=document.querySelector('#menuButton'),drawer=document.querySelector('#menuDrawer');
 const shadow=document.querySelector('#xoShadow');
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
 // Un appareil mobile ne décode pas la vidéo. Le PNG/WebP de fin est déjà embarqué.
 if(!mobile){video.preload='auto';video.src=video.dataset.src;}

 // Séquence V28 — la disparition du logo précède toujours le header.
 // Les seuils de la vidéo sont exprimés en secondes média.
 // Les durées de sortie correspondent aux transitions CSS de la signature.
 const timing={
  logoLead:1650, promise:3.75, dock:5.25, choices:6.98,
  sloganFull:2550, mobileHold:2000,
  desktopExit:1650, mobileExit:1600, separation:80
 };
 let complete=false, startup=null, lastProgress=performance.now(), previous=-1, watch=null;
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
   root.classList.add('ready');choices.inert=false;
  }
 }
 function finish(){
  if(complete)return;
  complete=true;clearTimeout(startup);clearTimeout(dockTimer);clearTimeout(revealTimer);clearTimeout(logoWait);clearInterval(watch);
  video.pause();video.hidden=true;still.hidden=false;syncShadow((shadowTrack.length-1)/24);
  root.classList.add('xo-on','promise-on','docked','ready','finished');
  skip.hidden=true;choices.inert=false;header.inert=false;header.removeAttribute('aria-hidden');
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
  if(performance.now()-lastProgress>10000){finish();return;}
 }
 function begin(){
  if(complete||mobile)return;
  root.classList.add('xo-on');
  video.muted=true;
  lastProgress=performance.now();
  video.play().catch(finish);
  watch=setInterval(monitor,35);
  if(typeof video.requestVideoFrameCallback==='function'){
   const frame=(_now,meta)=>{if(complete||video.ended)return;sync(meta.mediaTime);video.requestVideoFrameCallback(frame);};
   video.requestVideoFrameCallback(frame);
  }
 }
 video.addEventListener('timeupdate',()=>sync(video.currentTime));
 video.addEventListener('ended',endDesktop);
 video.addEventListener('error',()=>{if(!mobile)finish();});
 skip.addEventListener('click',finish);
 function startBrand(){
  if(complete||brandStarted)return;
  brandStarted=true;clearTimeout(logoWait);
  root.classList.add('brand-live');
  if(mobile){
   // 0–1,7 s : logo ; 1,65–2,55 s : slogan ;
   // 2,55–4,55 s : signature nette et immobile ;
   // 4,55–6,15 s : remontée et fondu, puis arrivée du header et des cartes.
   dockTimer=setTimeout(revealAfterDock,timing.sloganFull+timing.mobileHold);
  }else startup=setTimeout(begin,timing.logoLead);
 }
 if(reduced.matches)finish();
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
  if(!complete)finish();
 });
 reduced.addEventListener('change',e=>{if(e.matches)finish();});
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
