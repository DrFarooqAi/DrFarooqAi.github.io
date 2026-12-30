/* The reading rules, in plain and direct words. */
const READING=(()=>{
const HEART={
 jupiter:['It rises under your first finger.','You love with high standards. You are loyal and steady, and proud of the person you choose.'],
 between:['It rises between your first two fingers.','You feel deeply and show little. You give up a lot for the people you love, and you rarely tell them.'],
 saturn:['It rises under your middle finger.','You know exactly who you want, and you guard your feelings. Watch that your own needs do not always come first.']};
const SLOPE={
 straight:['It runs fairly straight across.','You have a practical mind. You trust plans, numbers and common sense, and once you decide, you carry it through.'],
 gentle:['It curves gently downward.','You have imagination under control. You switch it on when you need it and off when there is work to do.'],
 steep:['It dives steeply down.','Imagination leads you. Your best work comes when the mood is right, and forcing it rarely helps.']};
const JOIN={
 joined:['It starts together with your life line.','You are careful and sensitive, and you underrate your own talent.'],
 open:['It starts apart from your life line.','You think for yourself, judge quickly and take risks other people avoid. Without a purpose, that energy drifts.']};
const LIFE={
 wide:['It swings wide into the palm.','You have a big natural presence, warmth and plenty of drive. People notice when you walk in.'],
 mid:['It makes a steady, even curve.','You have steady energy. You are neither the loudest in the room nor the quietest, and you last.'],
 close:['It stays close to the thumb.','You are a quiet force. You choose where your energy goes and you do not waste it.']};
const FATE={
 both:['It shows on both hands.','Your direction was clear early, and you followed it.'],
 made:['It shows on your writing hand, not clearly on the other.','Nobody handed you a path. You made one yourself.'],
 born:['It does not show clearly on your writing hand, only on the other.','You have a direction in you that you have not fully used yet.']};
const KIND={
 earth:['Earth hand','Square palm, shorter fingers.','You are steady, loyal and practical. You trust what you can touch, and people trust you.'],
 air:['Air hand','Square palm, longer fingers.','You are curious and talkative. You think in ideas and explain them well.'],
 fire:['Fire hand','Long palm, shorter fingers.','You are quick, warm and ambitious. You start fast and bring others with you.'],
 water:['Water hand','Long palm, longer fingers.','You are sensitive and imaginative. You pick up what other people feel before they say it.']};
const TYPES={
 'straight-joined':['The Careful Builder','Someone notices the work you have been doing quietly. When the offer comes, you will want more time to think. Say yes a little sooner than feels comfortable.','a careful person with a practical mind'],
 'straight-open':['The Bold Captain','A new responsibility finds you early in the year. You will handle it. Your real test is finishing one thing before you start the next.','a bold person with a practical mind'],
 'gentle-joined':['The Quiet Creator','An idea you have kept to yourself finally comes out. People like it more than you expect, and one of them opens a door.','a careful person outside and a creative one inside'],
 'gentle-open':['The Free Thinker','You change direction once this year. Some people will question it. By the end of the year they will ask how you knew.','a free thinker who decides quickly'],
 'steep-joined':['The Deep Dreamer','Something you gave up on comes back in a new form. This time you know more, and you are less afraid of what people say.','a gentle person with a deep imagination'],
 'steep-open':['The Restless Explorer','A new place or a new person pulls you out of your routine. Follow it, but keep one promise you have already made.','a restless person led by imagination'],
 one:['The All or Nothing','You pour yourself into one big thing this year and it moves. Leave some room for the people who are waiting for you.','a person who gives everything or nothing']};
const ONE='Your head and heart work as one. When you want something, you want it completely. You are loyal, focused and stubborn. This line is a normal variation that many healthy people have.';
/* things people check by eye: the photo cannot show them well enough */
const MARRY=['No clear line. You keep your love life private, and it does not follow a set plan.','One clear line. You have one marriage, or one great love, that shapes your life.','Two lines. You have two marriages, or two deep loves. The longer line is the stronger one.','Three or more lines. You attach deeply and more than once. The longest line is the one that lasts.'];
// [question, answer for yes, answer for no]
const ASK={
 worry:['Is your palm full of many fine lines?','Your mind rarely rests. You think about everything, and you carry other people\'s worries too.','You let things go. Problems do not stay in your head for long.'],
 money:['Is there a small closed triangle in the middle of your palm?','You keep what comes in, and it grows.','Money moves through your hands quickly. Save first, then spend.'],
 family:['Is there a chain of small loops where your thumb joins your palm?','Family is your centre. It shapes your big decisions.','You love your family, but you make your big decisions yourself.'],
 travel:['Are there short lines on the lower outer edge of your hand?','Journeys are a big part of your life. The longest line is the trip that changes you.','Your life grows close to home. Your roots are your strength.']};
const SIGNS={
 eye:['Eye on the thumb joint','A sharp mind and comfort in life. Money and family support come to you.'],
 cross:['Cross between heart and head lines','Strong intuition. You sense things before you can explain them.'],
 fork:['Head line ends in a fork','You see both sides, and you have a gift for words.'],
 away:['Life line forks to the outer edge','You build your life far from where you were born.'],
 heal:['Upright lines under the little finger','The healer\'s mark. People come to you for help and advice.'],
 star:['Star under the ring finger','Sudden recognition. Your name travels further than you planned.'],
 square:['Square around a line','Protection. You come through hard times safely.'],
 fish:['Fish shape near the wrist','Good fortune that arrives and stays.'],
 single:['One single line across the palm',ONE]};
const at=(p,lo,hi)=>p.filter(q=>q[0]>=lo&&q[0]<=hi);
function features(L){const f={};
 if(L.heart.ok){const x=L.heart.pts[L.heart.pts.length-1][0];f.heart=x<312?'saturn':x<358?'between':'jupiter'}
 if(L.head.ok){const p=L.head.pts,m=p[Math.floor(p.length/2)],e=p[p.length-1],s=(e[1]-m[1])/Math.max(6,m[0]-e[0]);f.s=s;f.slope=s<.66?'straight':s<1.15?'gentle':'steep';
  if(L.life.ok){let g=1e9;for(const a of at(p,355,440))for(const b of at(L.life.pts,355,440))g=Math.min(g,Math.hypot(a[0]-b[0],a[1]-b[1]));if(g<1e9)f.join=g<13?'joined':'open'}}
 if(L.life.ok){const x=Math.min(...L.life.pts.map(p=>p[0]));f.life=x<284?'wide':x<318?'mid':'close'}
 f.fate=!!L.fate.ok;f.one=!!L.one.ok;return f}
function shape(w){const d=(a,b)=>Math.hypot(...[0,1,2].map(k=>w[a][k]-w[b][k])),fl=a=>d(a,a+1)+d(a+1,a+2)+d(a+2,a+3);
 const u=[0,1,2].map(k=>w[4][k]-w[2][k]),v=[0,1,2].map(k=>w[8][k]-w[5][k]);const a=Math.acos(u.reduce((s,z,k)=>s+z*v[k],0)/Math.hypot(...u)/Math.hypot(...v))*57.3;
 return{thumb:a,ir:fl(5)/fl(13),fp:fl(9)/((d(0,9)+d(0,13))/2),wide:d(5,17)/d(0,9)}}
// born = the hand you do not write with, made = the hand you write with; side is 'left' or 'right'
function read(born,made){const B=features(born.lines),M=features(made.lines),sb=shape(born.world),sm=shape(made.world),items=[];
 const one=M.one||B.one,slope=M.slope||B.slope||'gentle',join=M.join||B.join||'joined',T=one?TYPES.one:TYPES[slope+'-'+join];
 const pick=k=>M[k]?[M[k],'']:B[k]?[B[k],` Seen on your ${born.side} hand.`]:null;
 const who=[],f=B.fate&&M.fate?'both':M.fate?'made':B.fate?'born':null;
 const add=(k,t,says,c)=>who.push({k,t,says,c});let line;
 const big=B.s!=null&&M.s!=null&&Math.abs(B.s-M.s)>.3&&B.slope!==M.slope;
 if(B.join&&M.join&&B.join!==M.join)line=M.join==='open'?'Born careful, became bold.':'Born bold, became careful.';
 else if(big)line=B.s>M.s?'Born a dreamer, made practical by life.':'Born practical, and your imagination grew.';
 else line='Your two hands agree. You grew into the person you were born to be.';
 // a tilted photo only ever makes fingers look shorter and the palm wider, so take the better of the two
 const lf=Math.max(sb.fp,sm.fp)>1.05,sq=Math.min(sb.wide,sm.wide)>.635,K=KIND[sq?(lf?'air':'earth'):(lf?'water':'fire')];
 let p=pick('heart');if(p)add('heart','Heart',HEART[p[0]][1],'clear');
 p=pick('slope');if(p)add('head','Mind',SLOPE[p[0]][1],'clear');
 if(one)add('one','Focus',ONE,'fair');
 p=pick('join');if(p)add('head','Confidence',JOIN[p[0]][1],'fair');
 p=pick('life');if(p)add('life','Energy',LIFE[p[0]][1],'clear');
 if(Math.max(sb.thumb,sm.thumb)>40)add('','Will','Your thumb opens wide. You are independent, hard to scare, and you do not like being told what to do.','clear');
 const ir=(sb.ir+sm.ir)/2;if(ir>1.005)add('','Leading','Your first finger is long. You like to lead, and you are comfortable giving directions.','fair');
 else if(ir<.94)add('','Style','Your ring finger is long. You love beautiful things, and you do not mind being noticed.','fair');
 add('','Then and now',line,'fair');
 const sum=`Your hand shows ${T[2]}, ${{both:'on a path that was clear early',made:'on a path you made yourself',born:'with a path you have not fully used yet'}[f]||'free to choose the path'}.`;
 const career=f?{both:'Your career line shows on both hands. ',made:'Your career line shows on your writing hand and not clearly on the other. ',born:'Your career line shows on the hand you do not write with. '}[f]+FATE[f][1]:'No clear career line. You are free of a fixed path. You choose your direction as you go.';
 return{name:T[0],year:T[1],sum,line,kind:[K[0],K[2]],who,career,B,M}}
const kids=(b,g)=>{const n=b+g;if(!n)return'No child lines are showing. Many parents have none, so do not read anything into it.';const w=(k,a,z)=>k?`${k} ${k>1?z:a}`:'';return`Your hand shows ${n} ${n>1?'children':'child'}: ${[w(b,'son','sons'),w(g,'daughter','daughters')].filter(Boolean).join(' and ')}.`};
return{read,features,MARRY,SIGNS,ASK,kids}})();
