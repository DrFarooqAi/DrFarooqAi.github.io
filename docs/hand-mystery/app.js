const $=i=>document.getElementById(i),C={heart:'#D3103F',head:'#1557C0',life:'#0B8F57',fate:'#F29A00',one:'#8A2BE2'};
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---- the report ---- */
const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
const row=({t,says,k})=>{const d=el('div','r'),h=el('h3','',t);if(k){const m=el('i');m.style.background=C[k];h.append(m)}d.append(h,el('p','',says));return d};
/* ---- photos ---- */
const photo={L:null,R:null};let detector=null,loading=null;
async function toCanvas(file){const u=URL.createObjectURL(file),i=new Image();i.src=u;try{await i.decode()}catch{URL.revokeObjectURL(u);throw Error('open')}
 const s=Math.min(1,1700/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*s);c.height=Math.round(i.naturalHeight*s);c.getContext('2d',{willReadFrequently:true}).drawImage(i,0,0,c.width,c.height);return{c,u}}
for(const k of['L','R'])$('f'+k).addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;$('msg').hidden=true;
 try{const p=await toCanvas(f);if(photo[k])URL.revokeObjectURL(photo[k].u);photo[k]=p;const s=$('s'+k);s.querySelectorAll('img,canvas').forEach(x=>x.remove());const im=new Image();im.src=p.u;im.alt='';s.insertBefore(im,s.querySelector('b'));s.classList.add('full');load().catch(()=>{})}
 catch{say('This file could not be opened. Choose a JPG or PNG photo.')}e.target.value='';go()});
function say(t){$('msg').textContent=t;$('msg').hidden=false;$('msg').scrollIntoView({block:'center',behavior:RM?'auto':'smooth'})}
function prog(t,p){$('busy').hidden=false;$('busyT').textContent=t;$('busy').style.setProperty('--p',p+'%')}
/* ---- hand finder ---- */
let pct=0;
async function bytes(url,total,on){const r=await fetch(url);if(!r.ok)throw Error('net');if(!r.body)return new Uint8Array(await r.arrayBuffer());const rd=r.body.getReader(),a=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;a.push(value);n+=value.length;on(Math.min(1,n/total))}const o=new Uint8Array(n);let q=0;for(const x of a){o.set(x,q);q+=x.length}return o}
function load(){return loading||(loading=(async()=>{
 const V='vendor/',m=[0,0],up=()=>{pct=Math.round((m[0]*13.8+m[1]*7.8)/21.6*100);if(!$('busy').hidden&&!detector)prog('Getting the hand reader, first time only: '+pct+'%',5+pct*.6)};
 const[lib,wasm,model]=await Promise.all([import('./vendor/vision_bundle.mjs'),bytes(V+'vision_wasm_internal.wasm',13793926,x=>{m[0]=x;up()}),bytes(V+'hand_landmarker.bin',7819105,x=>{m[1]=x;up()})]);
 const w=URL.createObjectURL(new Blob([wasm],{type:'application/wasm'}));
 detector=await lib.HandLandmarker.createFromOptions({wasmLoaderPath:new URL(V+'vision_wasm_internal.js',location.href).href,wasmBinaryPath:w},{baseOptions:{modelAssetBuffer:model,delegate:'CPU'},numHands:1,runningMode:'IMAGE',minHandDetectionConfidence:.4});return detector})().catch(e=>{loading=null;throw e}))}
const tick=()=>new Promise(r=>setTimeout(r,30));
function look(p){const c=p.c,r=detector.detect(c);if(!r.landmarks[0])return{err:'none'};const lm=r.landmarks[0].map(q=>[q.x*c.width,q.y*c.height]),h=r.handedness[0][0];
 const thumbRight=((lm[5][0]-lm[0][0])*(lm[17][1]-lm[0][1])-(lm[5][1]-lm[0][1])*(lm[17][0]-lm[0][0]))<0;
 const size=Math.hypot(lm[5][0]-lm[17][0],lm[5][1]-lm[17][1]);if(size<110)return{err:'small'};
 if((h.categoryName==='Right')!==thumbRight&&h.score>.85)return{err:'back'};
 const M=PALM.affine(lm),g=PALM.warp(c.getContext('2d').getImageData(0,0,c.width,c.height),M),lines=PALM.lines(PALM.ridges(g));
 const n=['heart','head','life'].filter(k=>lines[k].ok).length+(lines.one.ok?1:0);if(n<2)return{err:'faint'};
 return{c,M,lines,world:r.worldLandmarks[0].map(q=>[q.x,q.y,q.z]),side:thumbRight?'R':'L'}}
const WHY={none:n=>`I can't find a hand in your ${n} hand picture. Show the whole open palm, from wrist to fingertips, and try again.`,small:n=>`Your ${n} hand is too far away. Move closer so it fills the photo.`,back:n=>`Your ${n} picture shows the back of the hand. Turn it over so I can see the palm.`,faint:n=>`I can't see the lines on your ${n} palm clearly enough, and I won't make them up. Try again near a window, with the light coming from the side.`};
// the report starts by itself as soon as both pictures are in
let running=false;
async function go(){if(!photo.L||!photo.R||running)return;running=true;$('msg').hidden=true;$('out').hidden=true;$('busy').scrollIntoView({block:'center',behavior:RM?'auto':'smooth'});
 try{prog('Getting the hand reader, first time only: '+pct+'%',5+pct*.6);await load();prog('Finding the lines on your left palm',72);await tick();const l=look(photo.L);
  if(l.err)return say(WHY[l.err]('left'));prog('Finding the lines on your right palm',86);await tick();const r=look(photo.R);if(r.err)return say(WHY[r.err]('right'));
  if(l.side===r.side)return say(`Both pictures look like your ${l.side==='R'?'right':'left'} palm. Change one of them to your ${l.side==='R'?'left':'right'} palm.`);
  prog('Reading your hands',97);await tick();const swap=l.side==='R';show(swap?r:l,swap?l:r)}
 catch(e){console.error(e);say(navigator.onLine===false?'You are offline. Connect once so the hand reader can be saved on your phone.':'The hand reader could not load. Check your connection and try again.')}
 finally{$('busy').hidden=true;running=false}}
/* ---- result ---- */
function plate(cv,h,left){const x=cv.getContext('2d'),W=560,H=740,s=.94,ox=34,oy=112;const[a,b]=h.M,A=a[0],B=a[1],E=a[2],D=b[0],F=b[1],G=b[2],det=A*F-B*D;
 // photo -> straightened palm -> plate (left hand mirrored back)
 const m=left?-1:1,tx=left?W-ox+12:ox-12;
 const base=()=>x.setTransform(m*s,0,0,s,tx,oy);
 const draw=t=>{x.setTransform(1,0,0,1,0,0);x.fillStyle='#FBF4E3';x.fillRect(0,0,W,H);base();x.transform(F/det,-D/det,-B/det,A/det,(B*G-F*E)/det,(D*E-A*G)/det);x.imageSmoothingQuality='high';x.drawImage(h.c,0,0);
  base();x.lineCap=x.lineJoin='round';const ks=Object.keys(C).filter(k=>h.lines[k].ok);
  ks.forEach((k,i)=>{const q=h.lines[k].pts,z=Math.max(0,Math.min(1,t*ks.length-i)),n=Math.floor(q.length*z);if(n<2)return;for(const[w,c]of[[11,'rgba(255,255,255,.85)'],[6,C[k]]]){x.beginPath();q.slice(0,n).forEach((p,j)=>j?x.lineTo(...p):x.moveTo(...p));x.lineWidth=w;x.strokeStyle=c;x.stroke()}})};
 if(RM)return draw(1);let t0=null;const run=t=>{t0??=t;const z=Math.min(1,(t-t0)/2600);draw(z);if(z<1)requestAnimationFrame(run)};draw(0);requestAnimationFrame(run)}
// the traced lines are drawn on the same two pictures at the top
function trace(k,h){const s=$('s'+k),c=el('canvas');c.width=560;c.height=740;s.querySelectorAll('img,canvas').forEach(x=>x.remove());s.insertBefore(c,s.querySelector('b'));plate(c,h,k==='L')}
function show(l,r){l.side='left';r.side='right';const R=READING.read(l,r);trace('L',l);trace('R',r);
 $('tName').textContent=R.name;$('tLine').textContent=R.sum;$('who').replaceChildren(...R.who.map(row));$('life').replaceChildren(...R.life.map(row));$('yText').textContent=R.year;$('year').replaceChildren(...R.months.map(row));
 score();$('out').hidden=false;document.body.classList.add('read');$('start').scrollIntoView({behavior:RM?'auto':'smooth'});$('tName').focus({preventScroll:true})}
/* ---- the score: copied as a comment, nothing is sent anywhere ---- */
const POST=''; // put the link of the LinkedIn post here, and a button to it appears
function score(){$('said').hidden=true;$('score').replaceChildren(...[1,2,3,4,5].map(n=>{const b=el('button','',n);b.type='button';b.setAttribute('aria-label',n+' out of 5');b.setAttribute('aria-pressed','false');
 b.onclick=async()=>{for(const y of $('score').children)y.setAttribute('aria-pressed',y===b);const t=`I give The Hand Mystery ${n} out of 5.`;$('mine').textContent=t;let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch{}
  $('how').textContent=(ok?'This is copied. Paste it':'Copy this line and put it')+' in the comments of my LinkedIn post, and add a joke if you like.';if(POST){$('post').href=POST;$('post').hidden=false}$('said').hidden=false};return b}))}
/* ---- install: the phone's own window where it exists, otherwise the steps in words ---- */
let ask=null;const UA=navigator.userAgent,IOS=/iP(hone|ad|od)/.test(UA)||(/Mac/.test(UA)&&navigator.maxTouchPoints>1),INAPP=/LinkedInApp|FBAN|FBAV|Instagram|Snapchat|TikTok|musical_ly|; wv\)/i.test(UA);
if(self===top&&!navigator.standalone&&!matchMedia('(display-mode:standalone)').matches)$('install').hidden=false;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});addEventListener('appinstalled',()=>{$('install').hidden=$('tell').hidden=true});
const tell=t=>{$('tell').textContent=t;$('tell').hidden=false};
$('install').onclick=async()=>{if(ask){const a=ask;ask=null;a.prompt();if((await a.userChoice).outcome==='accepted')$('install').hidden=true;return}
 tell(INAPP?`Open this page in ${IOS?'Safari':'Chrome'} first: tap the menu at the top and choose to open it in your browser. Then tap Install app again.`
  :IOS?'Tap the Share button of your browser, then choose Add to Home Screen, then Add.':'Open the menu of your browser (three dots), then choose Install app or Add to Home screen.')};
if('serviceWorker'in navigator&&self===top&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
