/* Hand geometry + palm line tracing. Everything runs on the phone. */
const PALM=(()=>{
const W=512,H=640;
// Straightened palm: thumb side always on the right.
const REF={0:[300,560],5:[385,165],9:[298,140],13:[215,155],17:[140,205]};
function solve(A,b){const n=b.length;for(let i=0;i<n;i++){let m=i;for(let r=i+1;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[m][i]))m=r;[A[i],A[m]]=[A[m],A[i]];[b[i],b[m]]=[b[m],b[i]];for(let r=0;r<n;r++)if(r!==i){const f=A[r][i]/A[i][i];for(let c=i;c<n;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i]}}return b.map((v,i)=>v/A[i][i])}
// affine: canonical (u,v) -> image (x,y)
function affine(lm){const ks=Object.keys(REF);const N=[[0,0,0],[0,0,0],[0,0,0]],bx=[0,0,0],by=[0,0,0];
 for(const k of ks){const w=k==='0'?2:1,q=[REF[k][0],REF[k][1],1],[x,y]=lm[k];for(let i=0;i<3;i++){for(let j=0;j<3;j++)N[i][j]+=w*q[i]*q[j];bx[i]+=w*q[i]*x;by[i]+=w*q[i]*y}}
 const a=solve(N.map(r=>[...r]),[...bx]),b=solve(N.map(r=>[...r]),[...by]);return[a,b]}
const map=(M,u,v)=>[M[0][0]*u+M[0][1]*v+M[0][2],M[1][0]*u+M[1][1]*v+M[1][2]];
function inv(M,x,y){const[a,b,c]=M[0],[d,e,f]=M[1],D=a*e-b*d;x-=c;y-=f;return[(e*x-b*y)/D,(-d*x+a*y)/D]}
function warp(img,M){ // img {data,width,height}
 const g=new Float32Array(W*H),w=img.width,h=img.height,d=img.data;
 // supersample if the photo is bigger than the canonical palm
 const s=Math.sqrt(Math.abs(M[0][0]*M[1][1]-M[0][1]*M[1][0])),n=Math.max(1,Math.min(4,Math.round(s)));
 for(let v=0;v<H;v++)for(let u=0;u<W;u++){let t=0,c=0;for(let a=0;a<n;a++)for(let b=0;b<n;b++){const[x,y]=map(M,u+(a+.5)/n-.5,v+(b+.5)/n-.5);const X=Math.floor(x),Y=Math.floor(y);if(X<0||Y<0||X>=w-1||Y>=h-1)continue;const fx=x-X,fy=y-Y,o=(Y*w+X)*4;const p=q=>d[q]*.25+d[q+1]*.55+d[q+2]*.2;
  t+=(p(o)*(1-fx)+p(o+4)*fx)*(1-fy)+(p(o+w*4)*(1-fx)+p(o+w*4+4)*fx)*fy;c++}
  g[v*W+u]=c?t/c:-1}
 return g}
function blur(src,s){const r=Math.ceil(s*2.5),k=[];let t=0;for(let i=-r;i<=r;i++){const v=Math.exp(-i*i/(2*s*s));k.push(v);t+=v}
 const a=new Float32Array(W*H),b=new Float32Array(W*H);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let q=0;for(let i=-r;i<=r;i++)q+=k[i+r]*src[y*W+Math.min(W-1,Math.max(0,x+i))];a[y*W+x]=q/t}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let q=0;for(let i=-r;i<=r;i++)q+=k[i+r]*a[Math.min(H-1,Math.max(0,y+i))*W+x];b[y*W+x]=q/t}return b}
// Dark-crease strength and direction (Hessian ridge, 3 widths)
function ridges(g){let m=0,c=0;for(const v of g)if(v>=0){m+=v;c++}m/=c||1;const q=g.map(v=>v<0?m:v);
 const bg=blur(q,16),n=new Float32Array(W*H);for(let i=0;i<n.length;i++)n[i]=q[i]/(bg[i]+8);
 const R=new Float32Array(W*H),T=new Float32Array(W*H);
 for(const s of[1.8,2.8,4]){const b=blur(n,s);for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;
  const xx=(b[i+1]+b[i-1]-2*b[i])*s*s,yy=(b[i+W]+b[i-W]-2*b[i])*s*s,xy=(b[i+W+1]+b[i-W-1]-b[i+W-1]-b[i-W+1])*.25*s*s;
  const t=Math.sqrt((xx-yy)**2/4+xy*xy),l=(xx+yy)/2+t,l2=(xx+yy)/2-t;const v=Math.max(0,l-Math.max(0,l2));
  if(v>R[i]){R[i]=v;T[i]=.5*Math.atan2(2*xy,xx-yy)+Math.PI/2}}}
 // normalise against this palm's own texture
 const z=[];for(let y=170;y<520;y+=4)for(let x=130;x<430;x+=4)if(g[y*W+x]>=0)z.push(R[y*W+x]);z.sort((a,b)=>a-b);const p=z[Math.floor(z.length*.9)]||1e-6;
 for(let i=0;i<R.length;i++)R[i]=Math.min(2.5,R[i]/p);return{R,T,raw:p}}
function curve(P,n){const o=[];const q=[P[0],...P,P[P.length-1]];const d=[];for(let i=1;i<q.length-2;i++)for(let k=0;k<24;k++){const t=k/24,f=j=>.5*(2*q[i][j]+(q[i+1][j]-q[i-1][j])*t+(2*q[i-1][j]-5*q[i][j]+4*q[i+1][j]-q[i+2][j])*t*t+(3*q[i][j]-q[i-1][j]-3*q[i+1][j]+q[i+2][j])*t*t*t);d.push([f(0),f(1)])}
 d.push(P[P.length-1]);const L=[0];for(let i=1;i<d.length;i++)L.push(L[i-1]+Math.hypot(d[i][0]-d[i-1][0],d[i][1]-d[i-1][1]));
 let j=0;for(let i=0;i<n;i++){const s=L[L.length-1]*i/(n-1);while(j<L.length-2&&L[j+1]<s)j++;const f=(s-L[j])/((L[j+1]-L[j])||1);o.push([d[j][0]+(d[j+1][0]-d[j][0])*f,d[j][1]+(d[j+1][1]-d[j][1])*f])}o.len=L[L.length-1];return o}
// Best crease inside a corridor around an expected curve
function trace(F,P,half,drift){let c=curve(P,10);const n=Math.round(c.len/5);c=curve(P,n);const K=Math.floor(half/2.5),S=2*K+1;
 const X=[],E=new Float32Array(n*S);
 for(let i=0;i<n;i++){const a=c[Math.max(0,i-1)],b=c[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,tx=(b[0]-a[0])/l,ty=(b[1]-a[1])/l,th=Math.atan2(ty,tx);
  for(let k=0;k<S;k++){const o=(k-K)*2.5,x=c[i][0]-ty*o,y=c[i][1]+tx*o;X.push([x,y]);const xi=Math.round(x),yi=Math.round(y);let e=0;
   if(xi>1&&yi>1&&xi<W-2&&yi<H-2){const q=yi*W+xi;const al=Math.abs(Math.cos(F.T[q]-th));e=F.R[q]*Math.max(0,(al-.55)/.45)}
   E[i*S+k]=Math.min(e,1.6)-drift*(o/half)**2}}
 const D=new Float32Array(n*S),B=new Int16Array(n*S);for(let k=0;k<S;k++)D[k]=E[k];
 for(let i=1;i<n;i++)for(let k=0;k<S;k++){let m=-1e9,mb=k;for(let j=-2;j<=2;j++){const q=k+j;if(q<0||q>=S)continue;const v=D[(i-1)*S+q]-.09*j*j;if(v>m){m=v;mb=q}}D[i*S+k]=m+E[i*S+k];B[i*S+k]=mb}
 let k=0;for(let j=1;j<S;j++)if(D[(n-1)*S+j]>D[(n-1)*S+k])k=j;const pts=[],e=[];const tot=D[(n-1)*S+k]/n;for(let i=n-1;i>=0;i--){pts.unshift(X[i*S+k]);e.unshift(E[i*S+k]);k=B[i*S+k]}
 return{pts,e,score:tot}}
const smooth=(a,r)=>a.map((_,i)=>{let s=0,c=0;for(let j=Math.max(0,i-r);j<=Math.min(a.length-1,i+r);j++){s+=a[j];c++}return s/c});
const T={
 heart:{half:42,drift:.25,v:{between:[[128,258],[200,240],[270,208],[312,170],[334,132]],saturn:[[128,255],[190,240],[245,215],[278,180],[292,145]],jupiter:[[128,250],[210,232],[290,205],[350,182],[402,165]],low:[[128,275],[210,262],[290,235],[345,205],[375,165]]}},
 head:{half:36,drift:.25,v:{slope:[[425,205],[370,225],[310,258],[250,305],[205,355]],straight:[[425,215],[360,235],[295,255],[230,275],[165,300]],deep:[[425,210],[370,235],[320,275],[275,330],[245,395]]}},
 life:{half:36,drift:.25,v:{wide:[[425,215],[365,245],[320,300],[298,370],[290,440],[300,510]],mid:[[425,225],[375,262],[340,315],[322,380],[320,450],[332,515]],close:[[425,245],[390,285],[365,340],[352,400],[352,455],[366,510]]}},
 one:{half:30,drift:.25,v:{flat:[[128,268],[200,255],[280,245],[360,230],[425,212]],low:[[128,285],[210,278],[290,262],[365,238],[425,215]]}},
 fate:{half:34,drift:.3,v:{mid:[[285,520],[280,440],[275,360],[275,280],[285,200]],outer:[[235,500],[250,430],[265,350],[275,270],[285,195]]}}
};
function trim(t){const s=smooth(t.e,3),n=s.length,on=s.map(v=>v>.42);let best=[0,-1],a=-1,gap=0,last=-1;
 for(let i=0;i<=n;i++){if(i<n&&on[i]){if(a<0)a=i;last=i;gap=0}else if(a>=0){gap++;if(gap>7||i===n){if(last-a>best[1]-best[0])best=[a,last];a=-1;gap=0}}}
 const[i,j]=best;if(j<=i)return{pts:[],cover:0,mean:0,from:0,to:0,n};const e=t.e.slice(i,j+1);
 return{pts:t.pts.slice(i,j+1),cover:(j-i+1)/n,mean:e.reduce((x,y)=>x+y,0)/e.length,from:i/n,to:j/n,n}}
function fit(G,k){const t=T[k];let b=null;for(const v in t.v){const c=trim(trace(G,t.v[v],t.half,t.drift));c.v=v;c.q=c.cover*c.mean-(v==='deep'?.06:0);if(!b||c.q>b.q)b=c}
 b.pts=b.pts.map((p,i,a)=>{let x=0,y=0,c=0;for(let j=Math.max(0,i-2);j<=Math.min(a.length-1,i+2);j++){x+=a[j][0];y+=a[j][1];c++}return[x/c,y/c]});
 b.ok=b.cover>=MIN[k][0]&&b.mean>=MIN[k][1];b.len=b.pts.reduce((s,p,i,a)=>i?s+Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1]):0,0);return b}
// fade a crease that is already taken; the head and life lines may share their first part
function mute(G,b,share){const N=new Float32Array(G.R);const done=new Uint8Array(W*H);for(const p of b.pts){if(share&&p[0]>350)continue;for(let y=-9;y<=9;y++)for(let x=-9;x<=9;x++){const X=Math.round(p[0]+x),Y=Math.round(p[1]+y);if(X>=0&&Y>=0&&X<W&&Y<H&&!done[Y*W+X]){done[Y*W+X]=1;N[Y*W+X]*=.15}}}return{R:N,T:G.T}}
function lines(F){const heart=fit(F,'heart'),G=mute(F,heart);
 const h1=fit(G,'head'),l1=fit(mute(G,h1,1),'life'),l2=fit(G,'life'),h2=fit(mute(G,l2,1),'head');
 const a=h1.q+l1.q>=h2.q+l2.q,head=a?h1:h2,life=a?l1:l2;
 const fate=fit(mute(mute(G,life),head),'fate');
 // a single crease right across the palm counts only when the heart and head lines cannot both be found
 const one=fit(F,'one');one.ok=one.ok&&!(heart.ok&&head.ok);if(one.ok)heart.ok=head.ok=false;
 return{heart,head,life,fate,one}}
const MIN={heart:[.6,.95],head:[.6,.95],life:[.6,.95],fate:[.55,.85],one:[.88,1.05]};
return{W,H,REF,affine,map,inv,warp,blur,ridges,curve,trace,smooth,lines}})();
if(typeof module!=='undefined')module.exports=PALM;
