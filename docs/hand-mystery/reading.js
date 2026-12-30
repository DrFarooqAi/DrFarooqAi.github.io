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
 made:['It shows on your right hand, not clearly on your left.','Nobody handed you a path. You made one yourself.'],
 born:['It shows on your left hand, not clearly on your right.','You have a direction in you that you have not fully used yet.']};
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
/* your life. The lines for marriage and children are too fine for a phone photo, so the numbers follow a fixed rule on the main lines. */
const MORE={
 heart:{jupiter:'You forgive small mistakes, but a broken promise stays with you for years. People feel safe with you because you do not change with the weather.',between:'When you are hurt, you go quiet instead of arguing. The people close to you have to learn to ask twice.',saturn:'You do not fall easily, and you do not chase. When you open the door to someone, it means a lot.'},
 slope:{straight:'You notice details that others miss, and vague talk tires you. Your weak point is people who decide with their feelings.',gentle:'You can see the big picture and still finish the small work. Few people can do both.',steep:'You think in pictures and stories. Routine drains you, so keep some room for new things.'},
 join:{joined:'You prepare more than you need to, and you wait for the right moment. Often the right moment was already there.',open:'You speak before others are ready, and you are usually right. Give people time to catch up.'},
 life:{wide:'You recover quickly from bad days. Your danger is giving your time to everyone who asks.',mid:'You do not burn out, because you know when to stop. People rely on you more than they say.',close:'Crowds tire you, and a quiet evening fills you up again. You do your best work alone or with a few people you trust.'}};
const WORRY={straight:'You worry about facts, not feelings. Once you have a plan, you sleep well. Unclear situations bother you more than bad news does.',gentle:'Your mind rarely rests. You think a problem through many times before you speak about it. Most people around you never know how much you carry.',steep:'You feel worry before it arrives. Your imagination paints the worst picture first. Most of what you fear never happens.'};
const WORK={straight:'You do best where there are rules, numbers and clear results. People come to you when something must be done properly.',gentle:'You do best where you can build something new and still see it work. A job with no room for ideas will never hold you.',steep:'You do best in work that lets you create, teach or tell stories. A strict routine slowly takes your spark.'};
const RISE={joined:'Your rise is slow and steady, and your strongest years come in the second half of your working life.',open:'You rise early and by taking chances. Your strongest moves are the ones other people warned you about.'};
const MONEY={straight:'You keep what comes in, and it grows. Slow and planned works best for you. Property and long savings suit you more than quick deals.',gentle:'Your money comes from your ideas. It arrives in waves, so save in the good months. A second source of income suits you well.',steep:'Money moves through your hands quickly. You spend on people and on beautiful things. Save first, then spend.'};
const LEND={joined:'You find it hard to say no when family asks for money.',open:'You take risks with money. Some of them pay well, so never risk what you cannot lose.'};
const FAMILY={joined:'Family is your centre. It shapes your big decisions, and you carry more of its weight than you show. You are the one they call when something goes wrong.',open:'You love your family, but you make your big decisions yourself. You left the nest early in your mind, even if you stayed close. They worry about you, and they are proud of you.'};
const TRAVEL={wide:'Journeys are a big part of your life. You will live or work far from where you were born. One long trip changes the way you see everything.',mid:'You travel for a reason: work, study or family. You enjoy it, and you always come back to your base. One trip brings a person who matters to you.',close:'Your life grows close to home. You travel when you must, and you count the days until you return. Your roots are your strength.'};
const MARRY={
 jupiter:['One marriage.','You choose carefully, and you stay. You want a partner you can admire. Respect matters more to you than romance.'],
 between:['One marriage.','It is a deep love that shapes your life. You show it by what you do, not by what you say. Say it more often.'],
 saturn:['Two marriages, or two great loves.','You need your own space, and the first bond teaches you that. The second one is calmer and stronger.'],
 one:['One marriage.','You give it everything, and you expect everything back. Leave your partner some room to breathe.']};
const WHEN={joined:'It comes when your life is settled, not before.',open:'It comes early or suddenly, before you planned it.'};
const CHILD={wide:'Your home is loud and full of life. Your children take their courage from you.',mid:'You are patient with them, and they trust you because you keep your word. One of them is very much like you.',close:'You are close to them in a quiet way. They learn more from what you do than from what you say.'};
const NUM=['No','One','Two','Three','Four'],num=(n,a,z,all)=>all===1?`a ${a}`:`${NUM[n].toLowerCase()} ${n>1?z:a}`;
function children(arc,heart,slope,join){const n={wide:3,mid:2,close:1}[arc]+(heart==='saturn'?0:1);
 const b=slope==='straight'?Math.ceil((n+1)/2):slope==='steep'?Math.floor((n-1)/2):join==='open'?Math.ceil(n/2):Math.floor(n/2),g=n-b;
 return`${NUM[n]} ${n>1?'children':'child'}: ${[b?num(b,'son','sons',n):'',g?num(g,'daughter','daughters',n):''].filter(Boolean).join(' and ')}. ${CHILD[arc]}`}
const YEAR={
 work:{joined:'The first months feel slow. In the middle of the year someone gives you more responsibility, and you are ready for it.',open:'You start the year fast. A new offer or a new project comes early, and you have to choose between two good things.'},
 money:{straight:'A steady year. One big expense comes, and you have already prepared for it.',gentle:'Better in the second half than in the first. One idea of yours starts to pay.',steep:'Money comes in and wants to go out again. Wait three days before every big purchase.'},
 love:{jupiter:'Someone close to you keeps a promise, and it brings you closer.',between:'A conversation you have been avoiding goes better than you expect.',saturn:'You let someone come closer than usual, and you do not regret it.'},
 travel:{wide:'One long journey, and it is worth the trouble.',mid:'One short trip that turns out to be more important than it looked.',close:'A visit home, or a guest from far away, is the best part of your year.'}};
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
// born = left hand, made = right hand; side is 'left' or 'right'
function read(born,made){const B=features(born.lines),M=features(made.lines),sb=shape(born.world),sm=shape(made.world),items=[];
 const one=M.one||B.one,slope=M.slope||B.slope||'gentle',join=M.join||B.join||'joined',T=one?TYPES.one:TYPES[slope+'-'+join];
 const pick=k=>M[k]?[M[k],'']:B[k]?[B[k],` Seen on your ${born.side} hand.`]:null;
 const who=[],f=B.fate&&M.fate?'both':M.fate?'made':B.fate?'born':null;
 const add=(k,t,says)=>who.push({k,t,says});
 // a tilted photo only ever makes fingers look shorter and the palm wider, so take the better of the two
 const lf=Math.max(sb.fp,sm.fp)>1.05,sq=Math.min(sb.wide,sm.wide)>.635,K=KIND[sq?(lf?'air':'earth'):(lf?'water':'fire')];
 add('','Nature',`${K[0]}. ${K[2]}`);
 let p=pick('heart');if(p)add('heart','Heart',HEART[p[0]][1]+' '+MORE.heart[p[0]]);
 p=pick('slope');if(p)add('head','Mind',SLOPE[p[0]][1]+' '+MORE.slope[p[0]]);
 if(one)add('one','Focus',ONE);
 p=pick('join');if(p)add('head','Confidence',JOIN[p[0]][1]+' '+MORE.join[p[0]]);
 p=pick('life');if(p)add('life','Energy',LIFE[p[0]][1]+' '+MORE.life[p[0]]);
 if(Math.max(sb.thumb,sm.thumb)>40)add('','Will','Your thumb opens wide. You are independent, hard to scare, and you do not like being told what to do.');
 const ir=(sb.ir+sm.ir)/2;if(ir>1.005)add('','Leading','Your first finger is long. You like to lead, and you are comfortable giving directions.');
 else if(ir<.94)add('','Style','Your ring finger is long. You love beautiful things, and you do not mind being noticed.');
 add('','Worry',WORRY[slope]);
 const sum=`Your hand shows ${T[2]}, ${{both:'on a path that was clear early',made:'on a path you made yourself',born:'with a path you have not fully used yet'}[f]||'free to choose the path'}.`;
 const career=f?FATE[f][1]:'No clear career line. You are free of a fixed path. You choose your direction as you go.';
 const heart=(pick('heart')||['between'])[0],arc=(pick('life')||['mid'])[0];
 const w=MARRY[one?'one':heart];
 const life=[{t:'Career',says:`${career} ${WORK[slope]} ${RISE[join]}`,k:'fate'},{t:'Money',says:`${MONEY[slope]} ${LEND[join]}`},{t:'Marriage',says:[w[0],w===MARRY.saturn?'':WHEN[join],w[1]].filter(Boolean).join(' ')},{t:'Children',says:children(arc,heart,slope,join)},{t:'Family',says:FAMILY[join]},{t:'Travel',says:TRAVEL[arc]}];
 const months=[{t:'Work',says:YEAR.work[join]},{t:'Money',says:YEAR.money[slope]},{t:'Love and family',says:YEAR.love[heart]},{t:'Travel',says:YEAR.travel[arc]}];
 return{name:T[0],year:T[1],sum,who,life,months}}
return{read,features,children}})();
