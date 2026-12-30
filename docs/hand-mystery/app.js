const $=i=>document.getElementById(i),C={heart:'#D3103F',head:'#1557C0',life:'#0B8F57',fate:'#F29A00',one:'#8A2BE2'},NAMES={heart:'Heart',head:'Head',life:'Life',fate:'Fate',one:'Single line'};
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---- the drawn hand (cover, upload boxes, share card) ---- */
const FING=[[[372,215],[404,60],[418,-62]],[[298,190],[302,20],[304,-120]],[[222,200],[206,40],[192,-84]],[[158,235],[122,110],[96,14]],[[395,430],[478,330],[566,196]]],FW=[80,84,80,68,88];
const PALMP='M150 214 Q300 130 410 200 Q440 300 452 380 Q440 470 400 560 L396 600 L196 600 Q176 470 142 380 Q118 290 122 222 Z';
const DEMO={heart:[[118,262],[200,240],[270,208],[312,170],[334,134]],head:[[428,212],[370,232],[310,262],[250,308],[205,356]],life:[[428,214],[365,255],[322,315],[306,390],[312,460],[334,520]],fate:[[272,510],[276,430],[274,350],[278,270],[288,196]]};
const dOf=p=>'M'+PALM.curve(p,40).map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L');
function handSVG(fill,stroke,lines){const f=(w,c)=>FING.map((p,i)=>`<path d="M${p.map(q=>q.join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${FW[i]+w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
 return`<g>${f(10,stroke)}<path d="${PALMP}" fill="${stroke}" stroke="${stroke}" stroke-width="10" stroke-linejoin="round"/>${f(0,fill)}<path d="${PALMP}" fill="${fill}"/></g>`+(lines||'')}
{const L=Object.keys(DEMO).map(k=>`<path class="ln" d="${dOf(DEMO[k])}" fill="none" stroke="${k==='fate'?'#C77700':C[k]}" stroke-width="7" stroke-linecap="round"/>`).join('');
 const t=(x,y,s,a='start')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Instrument,Georgia,serif" font-size="31" fill="#7B1433">${s}</text>`;
 $('hand').innerHTML=handSVG('#fff','#7B1433',L+t(136,298,'Heart')+t(168,392,'Head')+t(330,440,'Life')+t(208,482,'Fate'));
 for(const[s,m]of[['sL',1],['sR',0]])$(s).insertAdjacentHTML('afterbegin',`<svg viewBox="40 -170 580 780" aria-hidden="true"><g${m?' transform="translate(660 0) scale(-1 1)"':''}>${handSVG('#fff','#7B1433')}</g></svg>`)}
/* ---- small pictures for the things people check by eye ---- */
const SHOW={eye:[[395,250,200,190],'M438 372 Q470 340 510 356 Q486 398 438 372'],family:[[330,250,200,190],'M382 402 q10 -16 20 -8 q8 10 -4 18 q-14 4 -16 -10 M400 392 q14 -12 24 -2 q6 12 -8 18 q-16 2 -16 -16 M424 400 q14 -8 22 4 q4 14 -10 16 q-14 0 -12 -20'],cross:[[180,150,200,190],'M262 236 L300 268 M300 232 L262 272'],tri:[[190,220,200,190],'M276 296 L318 392 L228 372 Z'],fork:[[150,230,200,190],'M286 278 L250 308 L205 356 M250 308 L188 316'],away:[[190,360,200,190],'M312 430 L320 520 M312 440 L262 482 L214 520'],trips:[[110,360,200,190],'M146 400 L208 408 M152 432 L232 440 M160 464 L214 468'],heal:[[90,160,200,190],'M160 214 L164 250 M176 210 L180 248 M192 208 L196 246'],star:[[130,140,200,190],'M224 196 L224 240 M204 206 L244 230 M244 206 L204 230'],square:[[190,220,200,190],'M286 330 h50 v50 h-50 Z'],fish:[[200,410,200,190],'M250 520 Q292 482 330 520 Q292 556 250 520 M330 520 L356 502 M330 520 L356 540'],single:[[110,130,340,323],'M120 268 Q270 250 428 212']};
const base=(hide=[])=>handSVG('#fff','#7B1433',Object.keys(DEMO).filter(k=>!hide.includes(k)).map(k=>`<path d="${dOf(DEMO[k])}" fill="none" stroke="#D9BFC7" stroke-width="5" stroke-linecap="round"/>`).join(''));
const mark=(d,w=7,c='#D3103F')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const sign=k=>`<svg viewBox="${SHOW[k][0].join(' ')}" aria-hidden="true"><rect x="0" y="0" width="700" height="700" fill="#F7B731"/>${base(k==='single'?['heart','head','fate']:k==='fork'?['head','fate']:[])}${mark(SHOW[k][1],k==='single'?9:6)}</svg>`;
const EDGE='M124 236 Q150 234 176 240 M126 220 Q142 219 156 222';
const FINE='M250 300 L330 286 M256 322 L346 304 M262 346 L352 330 M280 262 L262 372 M306 268 L286 384 M332 262 L318 372 M252 372 L340 356 M238 344 L300 398';
const PIC={worry:`<svg viewBox="190 230 200 190" aria-hidden="true">${base()}${mark(FINE,2.5)}</svg>`,money:sign('tri'),family:sign('family'),travel:sign('trips'),
 marry:`<svg viewBox="90 170 180 170" aria-hidden="true">${base(['head','life','fate'])}${mark(EDGE,5)}</svg>`,
 kids:`<svg viewBox="90 170 180 170" aria-hidden="true">${base(['head','life','fate'])}${mark('M124 236 Q150 234 176 240',5,'#D9BFC7')}${mark('M142 212 L144 233',6)}${mark('M160 214 L161 234',2)}</svg>`};
/* ---- the report ---- */
let own={};
const line_=(t,k)=>{const d=el('div','r'),h=el('h3','',t);if(k){const m=el('i');m.style.background=C[k];h.append(m)}const v=el('div','v');d.append(h,v);return[d,v]};
const said=(t,says,k)=>{const[d,v]=line_(t,k);v.append(el('p','',says));return d};
function ask(t,id,q,opts,answer){const[d,v]=line_(t),b=el('div','q'),x=el('div'),a=el('p','ans'),f=el('div','pick');b.innerHTML=PIC[id];f.style.setProperty('--n',opts.length);f.setAttribute('role','radiogroup');f.setAttribute('aria-label',q);a.setAttribute('role','status');
 opts.forEach((o,n)=>{const l=el('label'),r=el('input');r.type='radio';r.name='q-'+id;r.id='q-'+id+'-'+n;r.onchange=()=>{own[t]=true;a.textContent=answer(n);sure()};l.append(r,el('span','',o));f.append(l)});
 x.append(el('p','',q),f);b.append(x);v.append(b,a);return d}
const yes=(t,id)=>{const A=READING.ASK[id];return ask(t,id,A[0],['Yes','No'],n=>A[n+1])};
function children(){const[d,v]=line_('Children'),b=el('div','q'),x=el('div'),a=el('p','ans'),n={b:0,g:0};b.innerHTML=PIC.kids;a.setAttribute('role','status');x.append(el('p','','Look for tiny upright lines standing on the marriage line. Thick ones are sons, thin ones are daughters.'));
 for(const[k,t]of[['b','Thick lines'],['g','Thin lines']]){const s=el('div','step'),o=el('output','','0');const bt=(c,w,z)=>{const y=el('button','',c);y.type='button';y.dataset.k=k;y.dataset.d=z;y.setAttribute('aria-label',`One ${w} ${t.toLowerCase().slice(0,-1)}`);y.onclick=()=>{n[k]=Math.max(0,Math.min(9,n[k]+z));o.textContent=n[k];own.Children=true;a.textContent=READING.kids(n.b,n.g);sure()};return y};s.append(el('b','',t),bt('−','less',-1),o,bt('+','more',1));x.append(s)}
 b.append(x);v.append(b,a,el('p','small','A hand cannot tell you anything about a real pregnancy.'));return d}
function sure(){const w=res.who,by=c=>w.filter(i=>i.c===c&&i.t!=='Then and now').map(i=>i.t.toLowerCase()),all=['Worry','Money','Family','Travel','Marriage'],low=a=>a.map(x=>x.toLowerCase());
 const L=[['Clear in your photos',by('clear')],['Fair',[...by('fair'),'career','hand type']],['You checked these yourself',low(all.filter(t=>own[t]))],['Still to check',low([...all,'Children'].filter(t=>!own[t]))],['Weakest of all',own.Children?['children, because those lines are very faint on everyone']:[]]];
 $('sure').replaceChildren(...L.filter(x=>x[1].length).map(([t,a])=>{const p=el('p');p.append(el('b','',t+': '),a.join(', ')+'.');return p}))}
function report(){own={};const rows=res.who.map(i=>said(i.t,i.says,i.k));rows.push(yes('Worry','worry'));$('who').replaceChildren(...rows);
 $('life').replaceChildren(said('Career',res.career,'fate'),yes('Money','money'),yes('Family','family'),yes('Travel','travel'),
  ask('Marriage','marry','Bend your hand a little. How many short lines run in from the edge, just below your little finger?',['0','1','2','3+'],n=>READING.MARRY[n]),children());
 $('signs').replaceChildren(...Object.keys(READING.SIGNS).map(k=>{const b=el('button');b.type='button';b.setAttribute('aria-pressed','false');b.innerHTML=sign(k);b.append(el('span','',READING.SIGNS[k][0]));b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.querySelector('p')?.remove();if(on)b.append(el('p','',READING.SIGNS[k][1]))};return b}));sure()}
/* ---- photos ---- */
const photo={L:null,R:null};let detector=null,loading=null;
async function toCanvas(file){const u=URL.createObjectURL(file),i=new Image();i.src=u;try{await i.decode()}catch{URL.revokeObjectURL(u);throw Error('open')}
 const s=Math.min(1,1700/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*s);c.height=Math.round(i.naturalHeight*s);c.getContext('2d',{willReadFrequently:true}).drawImage(i,0,0,c.width,c.height);return{c,u}}
function ready(){const b=$('go'),n=!!photo.L+!!photo.R;b.disabled=n<2;b.textContent=n<2?(n?'Add one more photo':'Add both photos to start'):'Read my hands'}
for(const k of['L','R'])for(const b of['f','g'])$(b+k).addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;$('msg').hidden=true;
 try{const p=await toCanvas(f);if(photo[k])URL.revokeObjectURL(photo[k].u);photo[k]=p;const s=$('s'+k);s.querySelector('img')?.remove();const im=new Image();im.src=p.u;im.alt='';s.insertBefore(im,s.querySelector('b'));s.classList.add('full');load().catch(()=>{})}
 catch{say('This file could not be opened. Choose a JPG or PNG photo.')}e.target.value='';ready()});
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
const WHY={none:n=>`I can't find a hand in your ${n} photo. Show the whole open palm, from wrist to fingertips, and try again.`,small:n=>`Your ${n} hand is too far away. Move closer so it fills the photo.`,back:n=>`Your ${n} photo looks like the back of the hand. Turn it over so I can see the palm.`,faint:n=>`I can't see the lines on your ${n} palm clearly enough, and I won't make them up. Try again near a window, with the light coming from the side.`};
let res=null;
$('go').addEventListener('click',async()=>{const b=$('go');b.disabled=true;$('msg').hidden=true;
 try{prog('Getting the hand reader, first time only: '+pct+'%',5+pct*.6);await load();prog('Finding the lines on your left palm',72);await tick();const l=look(photo.L);
  if(l.err)return say(WHY[l.err]('left'));prog('Finding the lines on your right palm',86);await tick();const r=look(photo.R);if(r.err)return say(WHY[r.err]('right'));
  if(l.side===r.side)return say(`Both photos look like your ${l.side==='R'?'right':'left'} palm. Change one of them to your ${l.side==='R'?'left':'right'} palm.`);
  prog('Reading your hands',97);await tick();const swap=l.side==='R';show(swap?r:l,swap?l:r,swap)}
 catch(e){console.error(e);say(navigator.onLine===false?'You are offline. Connect once so the hand reader can be saved on your phone.':'The hand reader could not load. Check your connection and try again.')}
 finally{$('busy').hidden=true;ready()}});
/* ---- result ---- */
function plate(cv,h,left){const x=cv.getContext('2d'),W=560,H=740,s=.94,ox=34,oy=112;const[a,b]=h.M,A=a[0],B=a[1],E=a[2],D=b[0],F=b[1],G=b[2],det=A*F-B*D;
 // photo -> straightened palm -> plate (left hand mirrored back)
 const m=left?-1:1,tx=left?W-ox+12:ox-12;
 const base=()=>x.setTransform(m*s,0,0,s,tx,oy);
 const draw=t=>{x.setTransform(1,0,0,1,0,0);x.fillStyle='#FFF4D6';x.fillRect(0,0,W,H);base();x.transform(F/det,-D/det,-B/det,A/det,(B*G-F*E)/det,(D*E-A*G)/det);x.imageSmoothingQuality='high';x.drawImage(h.c,0,0);
  base();x.lineCap=x.lineJoin='round';const ks=Object.keys(C).filter(k=>h.lines[k].ok);
  ks.forEach((k,i)=>{const q=h.lines[k].pts,z=Math.max(0,Math.min(1,t*ks.length-i)),n=Math.floor(q.length*z);if(n<2)return;for(const[w,c]of[[11,'rgba(255,255,255,.85)'],[6,C[k]]]){x.beginPath();q.slice(0,n).forEach((p,j)=>j?x.lineTo(...p):x.moveTo(...p));x.lineWidth=w;x.strokeStyle=c;x.stroke()}})};
 if(RM)return draw(1);let t0=null;const run=t=>{t0??=t;const z=Math.min(1,(t-t0)/2600);draw(z);if(z<1)requestAnimationFrame(run)};draw(0);requestAnimationFrame(run)}
const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
function show(l,r,swap){l.side='left';r.side='right';const rw=$('wR').checked;res=READING.read(rw?l:r,rw?r:l);res.lines=(rw?r:l).lines;$('cpL').textContent=rw?'Left, what you were born with':'Left, what you made of it';$('cpR').textContent=rw?'Right, what you made of it':'Right, what you were born with';report();$('out').hidden=false;$('truth').hidden=$('me').hidden=true;
 $('tName').textContent=res.name;$('tLine').textContent=res.sum;$('kind').textContent=`${res.kind[0]}. ${res.kind[1]}`;plate($('cL'),l,true);plate($('cR'),r,false);
 $('key').innerHTML=Object.keys(C).filter(k=>l.lines[k].ok||r.lines[k].ok).map(k=>`<span><i style="background:${C[k]}"></i>${NAMES[k]}</span>`).join('');
 const miss=[];for(const[h,n]of[[l,'left'],[r,'right']])for(const k of['heart','head','life'])if(!h.lines[k].ok&&!(k!=='life'&&h.lines.one.ok))miss.push(`${NAMES[k].toLowerCase()} line on your ${n} hand`);
 const nt=[];if(swap)nt.push('You added the two hands the other way round, so I swapped them.');if(miss.length)nt.push(`I could not see the ${miss.join(' or the ')} clearly, so I left it out.`);$('note').textContent=nt.join(' ');$('note').hidden=!nt.length;
 $('yText').textContent=res.year;
 $('stars').replaceChildren(...[1,2,3,4,5].map(n=>{const b=el('button','',n);b.type='button';b.setAttribute('aria-label',n+' out of 5');b.setAttribute('aria-pressed','false');b.onclick=()=>truth(n,b);return b}));
 $('out').scrollIntoView({behavior:RM?'auto':'smooth'});$('tName').focus({preventScroll:true})}
function truth(n,b){for(const x of $('stars').children)x.setAttribute('aria-pressed',x===b);
 $('uHead').textContent=n>=4?`You gave it ${n} out of 5. No science supports any of it.`:n===3?'You gave it 3 out of 5. Even that is more than it deserves.':`You gave it ${n} out of 5. Good instinct. No science supports it.`;
 $('truth').hidden=$('me').hidden=false;makeCard().catch(()=>{});$('truth').scrollIntoView({behavior:RM?'auto':'smooth'});$('uHead').focus({preventScroll:true})}
/* ---- share card: a drawing, never the photo ---- */
let blob=null;
function wrap(x,t,w){const o=[];let l='';for(const q of t.split(' ')){if(l&&x.measureText(l+' '+q).width>w){o.push(l);l=q}else l=l?l+' '+q:q}o.push(l);return o}
async function makeCard(){await Promise.all(['400 90px Instrument','400 30px Sans','600 30px Sans'].map(f=>document.fonts.load(f)));
 const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');x.fillStyle='#F7B731';x.fillRect(0,0,1080,1350);
 const ls=Object.keys(C).filter(k=>res.lines[k].ok).map(k=>`<path d="M${res.lines[k].pts.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${C[k]}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
 const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="760" height="855" viewBox="-20 -190 640 720">${handSVG('#fff','#7B1433',ls)}</svg>`);await i.decode();
 x.fillStyle='#7B1433';x.font='400 44px Instrument';x.fillText('My hand says I am',64,96);let y=212;x.font='400 132px Instrument';for(const l of wrap(x,res.name,960)){x.fillText(l,60,y+10);y+=118}
 x.fillStyle='#35101C';x.font='400 36px Sans';y-=22;for(const l of wrap(x,res.sum.replace('Your hand shows a','A'),940)){x.fillText(l,64,y);y+=48}
 const hh=1250-(y-20),hw=hh*640/720;x.drawImage(i,1080-hw-8,y-20,hw,hh);
 x.fillStyle='#7B1433';x.fillRect(0,1196,1080,154);x.fillStyle='#fff';x.font='400 52px Instrument';x.fillText('What does yours say?',64,1262);x.font='600 28px Sans';x.fillText('The Hand Mystery',64,1310);
 blob=await new Promise(r=>c.toBlob(r,'image/png'));const u=URL.createObjectURL(blob);$('card').src=u;$('card').alt=`Card: my hand says I am ${res.name}. ${res.sum}`}
$('share').addEventListener('click',async()=>{if(!blob)await makeCard();const f=new File([blob],'my-hand.png',{type:'image/png'}),text=`My hand says I am ${res.name}. What does yours say?`;
 try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f],text});return}}catch(e){if(e.name==='AbortError')return}
 const a=el('a');a.href=URL.createObjectURL(blob);a.download='my-hand.png';a.click();let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch{}
 $('shareMsg').textContent=ok?'Card saved, and the text is copied. Paste it with your card.':'If the card did not save, press and hold it.'});
$('again').addEventListener('click',()=>{for(const k of['L','R']){if(photo[k])URL.revokeObjectURL(photo[k].u);photo[k]=null;const s=$('s'+k);s.classList.remove('full');s.querySelector('img')?.remove()}blob=null;ready();$('out').hidden=$('truth').hidden=$('me').hidden=true;$('start').scrollIntoView()});
/* ---- install ---- */
let prompter=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompter=e;$('inst').hidden=false});$('install').addEventListener('click',async()=>{if(!prompter)return;prompter.prompt();await prompter.userChoice;prompter=null;$('inst').hidden=true});
if(/iP(hone|ad|od)/.test(navigator.userAgent)&&!navigator.standalone&&self===top)$('ios').hidden=false;
if('serviceWorker'in navigator&&self===top&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
