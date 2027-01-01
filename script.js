function init(){
const $=s=>document.querySelector(s), R=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const COL=['#ffd1dc','#ff4d6d','#d9264b','#ff9ebb','#e6486d','#ffd6e3'];
const HEART=new Path2D('M0 .9C-1.7-.2-.8-1.3 0-.4C.8-1.3 1.7-.2 0 .9Z');
$('#name').textContent=CONFIG.herName;
$('#subtitle').textContent=CONFIG.subtitle;

/* ---------- particles ---------- */
const fx=$('#fx'),g=fx.getContext('2d');
let W,H,P=[],MAX,glyph=[],gt=0;
function dpr(c,ctx,w,h){const d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;ctx.setTransform(d,0,0,d,0,0)}
function size(){W=innerWidth;H=innerHeight;MAX=W<700?700:1600;dpr(fx,g,W,H)}
const add=o=>{if(!calm&&P.length<MAX)P.push(Object.assign({vx:0,vy:0,g:0,drag:0,t:0,life:2,s:4,c:pick(COL),k:'dot',rot:R(0,6),vr:R(-3,3)},o))};
const rocket=heart=>FW.launch(heart?'heart':undefined);
function love(x,y){
  add({x,y:y-20,k:'word',text:pick([CONFIG.callSign,'I love you, '+CONFIG.callSign,'My '+CONFIG.herName]),vy:-90,drag:.6,life:2.2,c:'#ffd6e3'});
  for(let i=0;i<22;i++)add({x,y,k:i%3?'heart':'petal',vx:R(-160,160),vy:R(-260,40),g:150,drag:1,s:R(5,12),life:R(1,2.2)});
  for(let i=0;i<3;i++)add({x,y,k:'ring',life:.7+i*.3,s:4});
}
const centre=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function particles(dt){
  g.clearRect(0,0,W,H);
  P=P.filter(p=>{
    p.t+=dt;
    if(p.t>=p.life){return false}
    const d=Math.max(0,1-p.drag*dt),ox=p.x,oy=p.y;
    p.vx*=d;p.vy=p.vy*d+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;
    g.globalAlpha=Math.min(1,(1-p.t/p.life)*2);
    g.fillStyle=g.strokeStyle=p.c;
    g.globalCompositeOperation=['dot','rocket','spark','ring'].includes(p.k)?'lighter':'source-over';
    if(p.k==='dot'||p.k==='rocket'){g.lineWidth=p.s;g.lineCap='round';g.beginPath();g.moveTo(ox-p.vx*.03,oy-p.vy*.03);g.lineTo(p.x,p.y);g.stroke()}
    else if(p.k==='ring'){g.lineWidth=2;g.beginPath();g.arc(p.x,p.y,p.s+p.t*110,0,7);g.stroke()}
    else{g.save();g.translate(p.x,p.y);g.rotate(p.k==='heart'||p.k==='word'?Math.sin(p.rot)*.15:p.rot);
      if(p.k==='word'){g.font='32px Parisienne,cursive';g.textAlign='center';g.fillText(p.text,0,0)}
      else if(p.k==='heart'){g.scale(p.s,p.s);g.fill(HEART)}
      else if(p.k==='petal'){g.globalAlpha*=.65;g.beginPath();g.ellipse(0,0,p.s,p.s*.55,0,0,7);g.fill()}
      else if(p.k==='conf'){g.fillRect(-p.s/2,-p.s,p.s,p.s*2*Math.cos(p.rot*2))}
      else{const s=p.s;g.fillRect(-s,-.5,s*2,1);g.fillRect(-.5,-s,1,s*2)}
      g.restore()}
    return true;
  });
  if(glyph.length){gt+=dt;const e=Math.min(1,dt*3);g.globalCompositeOperation='lighter';g.fillStyle='#ffd1dc';
    glyph.forEach(q=>{q.x+=(q.tx-q.x)*e;q.y+=(q.ty-q.y)*e;g.globalAlpha=Math.max(0,Math.min(1,5-gt))*(.7+.3*Math.sin(gt*5+q.p));g.fillRect(q.x-1.5,q.y-1.5,3,3)});
    if(gt>5)glyph=[]}
}

function spell(word){
  if(calm)return;
  const c=document.createElement('canvas'),x=c.getContext('2d');c.width=300;c.height=130;
  x.font='96px Parisienne,cursive';x.textAlign='center';x.textBaseline='middle';x.fillText(word,150,65);
  const d=x.getImageData(0,0,300,130).data,k=Math.min(W*.85,420)/300,cy=H*.16;
  glyph=[];gt=0;
  for(let y=0;y<130;y+=4)for(let i=0;i<300;i+=4)if(d[(y*300+i)*4+3]>128)glyph.push({x:W/2,y:cy,tx:W/2+(i-150)*k,ty:cy+(y-65)*k,p:R(0,6)});
}

/* ---------- tulip bouquet ---------- */
const bc=$('#bouquet'),b=bc.getContext('2d');
bc.onclick=e=>love(e.clientX,e.clientY);
function bsize(){const w=bc.clientWidth||400;dpr(bc,b,w,w*1.25);b.scale(w/400,w/400)}
const TC=['#d9264b','#e6486d','#ff9ebb','#c93b6b','#ff758f'];
const sprite=TC.map(c=>{
  const s=document.createElement('canvas');s.width=s.height=160;const x=s.getContext('2d');x.scale(2,2);x.translate(40,40);
  const petal=(d,fill)=>{x.fillStyle=fill;x.fill(new Path2D(d))};
  petal('M-24-24C-34 14-18 30 0 30C18 30 34 14 24-24C14-18 8-10 0-4C-8-10-14-18-24-24Z','#6e1128');
  petal('M-24-22C-30 12-16 29 2 29C6 6-6-12-24-22Z',c);
  petal('M24-22C30 12 16 29-2 29C-6 6 6-12 24-22Z',c);
  petal('M0-31C-22-10-20 24 0 28C20 24 22-10 0-31Z',c);
  petal('M-2-24C-14-6-13 10-6 19C-9 2-6-12-2-24Z','#ffd6e3aa');
  return s;
});
const HEADS=[[140,95],[200,80],[260,92],[105,135],[167,128],[232,124],[295,135],[82,182],[138,174],[200,168],[263,172],[318,184],[120,225],[175,217],[232,218],[285,224]];
const rain=Array.from({length:20},()=>({x:R(0,400),y:R(0,500),v:R(110,180)}));
let splash=[],bt=0;
const ease=x=>1-(1-Math.min(1,Math.max(0,x)))**3;
const STAR=new Path2D('M0-1Q.1-.1 1 0Q.1.1 0 1Q-.1.1-1 0Q-.1-.1 0-1Z');
const TWINKLE=Array.from({length:36},()=>({x:R(55,345),y:R(55,310),p:R(0,6.3),v:R(.6,1.4),s:R(4,11),c:pick(['#fff0ea','#ffd1dc','#ffe3a8'])}));
const glow=b.createRadialGradient(200,190,20,200,190,210);
glow.addColorStop(0,'#e6486d');glow.addColorStop(1,'#e6486d00');
const poly=(pts,fill)=>{b.beginPath();b.moveTo(...pts[0]);pts.slice(1).forEach(p=>b.lineTo(...p));b.closePath();b.fillStyle=fill;b.fill();b.strokeStyle='#6e3b46';b.lineWidth=2;b.stroke()};
function bouquet(dt){
  bt=calm?99:bt+dt;const t=bt;
  b.fillStyle='#14090e';b.fillRect(0,0,400,500);
  b.fillStyle='#ff9ebb';
  for(let x=10;x<400;x+=20)for(let y=10;y<500;y+=20){b.globalAlpha=.07+.1*Math.max(0,Math.sin(t*.6+x*7+y*3))**8;b.fillRect(x,y,2,2)}
  b.globalAlpha=ease((t-2)/4)*(.22+.06*Math.sin(t*.8));b.fillStyle=glow;b.fillRect(0,0,400,500);
  b.globalAlpha=Math.min(.35,Math.max(0,t-4)/6);b.lineWidth=8;
  COL.forEach((c,i)=>{b.strokeStyle=c;b.beginPath();b.arc(200,270,195-i*8,Math.PI,0);b.stroke()});
  b.globalAlpha=.25;b.lineWidth=1;b.strokeStyle='#ff9ebb';b.beginPath();
  if(!calm)rain.forEach(r=>{r.y+=r.v*dt;if(r.y>485){splash.push({x:r.x,a:0});r.y=-10;r.x=R(0,400)}b.moveTo(r.x,r.y);b.lineTo(r.x-2,r.y+11)});
  b.stroke();
  splash=splash.filter(s=>(s.a+=dt*3)<1);
  splash.forEach(s=>{b.globalAlpha=1-s.a;b.beginPath();b.ellipse(s.x,485,2+s.a*9,1+s.a*3,0,0,7);b.stroke()});
  b.globalAlpha=1;
  b.save();b.translate(200,430);b.rotate(-.05);b.translate(-200,-430);
  const wrap=ease((t-.6)/1.2);
  b.globalAlpha=Math.min(1,Math.max(0,wrap));
  poly([[45,150],[125,130],[200,100],[285,125],[355,150],[215,450],[185,450]],'#8d5a66');
  b.globalAlpha=1;
  const pos=HEADS;
  b.strokeStyle='#4f6b4a';b.lineWidth=4;
  pos.forEach(([x,y])=>{const q=Math.min(1,t/1.6);b.beginPath();b.moveTo(200,450);b.quadraticCurveTo(200,320,200+(x-200)*q,450+(y-450)*q);b.stroke()});
  pos.forEach(([x,y],i)=>{const q=ease((t-1.4-i*.18)/.9);if(q>0){const s=80*q;b.drawImage(sprite[(i*3)%5],x-s/2,y-s/2,s,s)}});
  b.globalAlpha=Math.min(1,Math.max(0,wrap));
  poly([[50,190],[200,295],[218,450],[182,450]],'#c9969b');
  poly([[350,185],[175,300],[182,450],[218,450]],'#d4a6aa');
  const bow=ease((t-4.6)/.8);
  if(bow>0){b.save();b.translate(200,385);b.scale(bow,bow);
    poly([[-4,0],[-32,62],[-18,55],[-8,66],[4,4]],'#d9264b');poly([[4,0],[34,58],[18,54],[10,66],[-4,4]],'#c93b6b');
    [-1,1].forEach(m=>{b.beginPath();b.ellipse(m*25,-3,26,14,m*-.3,0,7);b.fillStyle='#e6486d';b.fill();b.stroke()});
    b.beginPath();b.arc(0,0,10,0,7);b.fillStyle='#ff9ebb';b.fill();b.stroke();b.restore()}
  b.restore();b.globalAlpha=1;
  b.globalCompositeOperation='lighter';
  TWINKLE.forEach(s=>{const a=Math.max(0,Math.sin(t*s.v+s.p))**4*ease((t-3)/2);if(a<.02)return;const k=s.s*(.4+a*.6);
    b.save();b.translate(s.x,s.y);b.scale(k,k);b.globalAlpha=a;b.fillStyle=s.c;b.fill(STAR);b.restore()});
  b.globalCompositeOperation='source-over';b.globalAlpha=1;
}

/* ---------- music and heartbeat ---------- */
/* music: any tap unlocks it, so it can start by itself at midnight */
const song=new Audio(CONFIG.musicURL),mbtn=$('#music'),ready=$('#ready');
song.loop=true;song.preload='auto';
let wanted=false,primed=false,ac;
const label=()=>{const on=!song.paused&&!song.muted;mbtn.textContent=on?'❚❚ Pause song':'♪ Play our song';mbtn.setAttribute('aria-pressed',on);if(on)mbtn.classList.remove('beat','glow')};
['play','pause','volumechange'].forEach(n=>song.addEventListener(n,label));
function start(){wanted=true;song.muted=false;song.volume=0;song.play().catch(()=>{mbtn.textContent='♪ Tap to hear our song';mbtn.classList.add('beat','glow')})}
function unlock(e){
  if(e.target.closest&&e.target.closest('#music'))return;
  try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(x){}
  if(!song.paused)return;
  if(wanted)return start();
  if(primed)return;
  song.muted=true;
  song.play().then(()=>{primed=true;if(!wanted){song.pause();song.currentTime=0;song.muted=false;if(!late)ready.textContent='♥ Our song will play at midnight'}}).catch(()=>{song.muted=false});
}
['touchend','pointerup','click','keydown'].forEach(n=>addEventListener(n,unlock,true));
mbtn.onclick=()=>{if(song.paused)start();else{wanted=false;song.pause()}};
function thump(when,v){const o=ac.createOscillator(),n=ac.createGain(),t=ac.currentTime+when;o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(40,t+.15);n.gain.setValueAtTime(v,t);n.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(n).connect(ac.destination);o.start(t);o.stop(t+.22)}

/* ---------- countdown and grand opening ---------- */
const lock=$('#lock'),big=$('#big'),hny=$('#hny'),prev=$('#preview');
let end=new Date(2027,0,1,0,0,0).getTime(),done=false,lastN=0,late=Date.now()>=end;
if(late){$('#clock').hidden=true;$('#lock h1').textContent='Baby, our new year is here';$('#lock p').textContent='I saved something for you.';ready.textContent='♥ Open your surprise'}
ready.onclick=()=>{if(late){late=false;finale()}};
for(let i=0;i<18;i++){const h=document.createElement('span');h.className='float';h.textContent=i%3?'♥':'✦';h.style.cssText=`left:${R(0,96)}%;font-size:${R(12,30)}px;animation-duration:${R(7,14)}s;animation-delay:-${R(0,14)}s`;lock.append(h)}
function countdown(){
  if(done)return;
  const ms=end-Date.now();
  if(ms<=0){if(!late)finale();return}
  const s=Math.ceil(ms/1000);
  if(s===lastN)return;
  lastN=s;
  const clock=$('#clock');
  if(!clock.children.length)clock.innerHTML=['Days','Hours','Minutes','Seconds'].map(l=>`<div><b></b>${l}</div>`).join('');
  [s/86400,s/3600%24,s/60%60,s%60].forEach((v,i)=>{const el=clock.children[i].firstChild,t=String(v|0).padStart(2,'0');
    if(el.textContent!==t){el.textContent=t;el.animate([{opacity:0,transform:'translateY(-45%) scale(1.2)'},{opacity:1,transform:'none'}],calm?0:450)}});
  if(s<=10){
    lock.classList.add('final');
    big.textContent=s;big.classList.remove('pop');void big.offsetWidth;big.classList.add('pop');
    const v=.2+(10-s)*.07;if(ac){thump(0,v);thump(.25,v*.7)}
    for(let i=0;i<(11-s)*7;i++)add({x:R(0,W),y:H+R(0,60),vy:-R(150,300)-(10-s)*40,life:R(1.5,2.8),s:R(2,5),k:'spark'});
    add({x:W/2,y:H/2,k:'ring',life:1,s:60,c:'#ffd1dc'});
  }
}
function finale(){
  done=true;big.textContent='';
  $('#flash').classList.add('on');
  setTimeout(()=>spell(CONFIG.herName),900);
  hny.innerHTML=`Happy New Year 2027, ${CONFIG.callSign}!`.split(' ').map((w,i)=>`<span style="animation-delay:${i*.18}s">${w}</span>`).join('');
  hny.style.opacity=1;
  start();FW.show();
  [0,1].forEach(side=>{for(let i=0;i<60;i++)add({x:side?W:0,y:H,vx:(side?-1:1)*R(60,420),vy:-R(350,850),g:420,drag:.6,k:'conf',s:R(3,7),life:R(2.5,4)})});
  for(let i=0;i<150;i++)add({x:R(0,W),y:R(-H,0),vx:R(-30,30),vy:R(60,170),k:i%2?'conf':'petal',s:R(4,8),life:R(4,8)});
  setTimeout(()=>{lock.classList.add('part');document.body.classList.remove('locked');bt=0;
    if(!calm){const st=$('#subtitle'),txt=CONFIG.subtitle;let i=0;st.textContent='';const t=setInterval(()=>{st.textContent=txt.slice(0,++i);if(i>=txt.length)clearInterval(t)},60)}},calm?800:5000);
  setTimeout(()=>{lock.hidden=true;hny.style.opacity=0;prev.textContent='Replay fireworks'},calm?2000:7200);
}
prev.onclick=()=>{
  if(!done){late=false;$('#clock').hidden=false;end=Date.now()+10000;lastN=0}
  else{spell(CONFIG.herName);FW.show()}
};
if(Date.now()<end)for(let i=0;i<7;i++)setTimeout(()=>rocket(i%3===2),300+i*380); // opening fireworks

/* ---------- touches of love ---------- */
['#send','#badge'].forEach(s=>$(s).onclick=e=>love(...centre(e.currentTarget)));
let lastTrail=0;
addEventListener('pointermove',e=>{if(e.timeStamp-lastTrail>35){lastTrail=e.timeStamp;add({x:e.clientX+R(-6,6),y:e.clientY+R(-6,6),vy:R(10,40),k:'spark',s:R(2,5),life:.7,c:pick(['#ffd1dc','#ffe3a8','#ff9ebb'])})}});
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting||!done)return;
  e.target.classList.add('in');io.unobserve(e.target);
  for(let i=0;i<18;i++)add({x:R(-200,0),y:R(H*.3,H),vx:R(200,500),vy:R(-120,20),g:40,k:'petal',s:R(5,10),life:R(1.5,3)});
}),{threshold:0,rootMargin:'0px 0px -60px 0px'});
setTimeout(function watch(){done?document.querySelectorAll('.rv').forEach(el=>io.observe(el)):setTimeout(watch,500)},0);

/* ---------- envelope ---------- */
const env=$('#env'),letter=$('#letter'),text=$('#text');
let saved;try{saved=localStorage.getItem('letter-bea-v2')}catch(e){}
text.innerText=saved||CONFIG.letter;
text.oninput=()=>{try{localStorage.setItem('letter-bea-v2',text.innerText)}catch(e){}};
env.onclick=()=>{const c=centre(env.querySelector('.seal'));env.classList.add('open');letter.hidden=false;love(...c)};
$('#fold').onclick=()=>{env.classList.remove('open');letter.hidden=true};
env.onpointermove=e=>{const r=env.getBoundingClientRect();env.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*14+'deg');env.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*14+'deg')};
env.onpointerleave=()=>env.removeAttribute('style');

/* ---------- gallery ---------- */
const tabs=$('#tabs'),grid=$('#grid'),box=$('#box');
const po=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');po.unobserve(e.target)}}));
let shown=[],idx=0;
function show(cat,btn){
  shown=ALBUM_PHOTOS.filter(p=>cat==='All'||p.album===cat);
  grid.innerHTML='';
  shown.forEach((p,i)=>{
    const el=document.createElement('button');
    el.innerHTML=`<img src="${p.src}" alt="" loading="lazy"><span></span>`;
    el.lastChild.textContent=p.caption;el.style.transitionDelay=(i%3)*.14+'s';po.observe(el);
    el.onclick=()=>{open(i);box.classList.add('on')};grid.append(el);
  });
  const i=tabs.querySelector('i');i.style.width=btn.offsetWidth+'px';i.style.transform=`translateX(${btn.offsetLeft}px)`;
}
['All','Favorites','Dates','Milestones'].forEach(c=>{const el=document.createElement('button');el.textContent=c;el.onclick=()=>show(c,el);tabs.append(el)});
show('All',tabs.children[1]);
document.fonts.ready.then(()=>show('All',tabs.children[1]));
function open(i){
  idx=(i+shown.length)%shown.length;const p=shown[idx];
  box.querySelector('img').src=p.src;box.querySelector('img').alt=p.caption;
  box.querySelector('img').animate([{opacity:0,transform:'scale(.96)'},{opacity:1,transform:'none'}],calm?0:400);
  box.querySelector('figcaption').textContent=[p.caption,p.date].filter(Boolean).join(', ');
}
let sx=null;
box.onpointerdown=e=>sx=e.clientX;
box.onpointerup=e=>{if(sx!==null&&Math.abs(e.clientX-sx)>50)open(idx+(e.clientX<sx?1:-1));sx=null};
const close=()=>box.classList.remove('on');
box.querySelector('.x').onclick=close;
box.querySelector('.prev').onclick=()=>open(idx-1);
box.querySelector('.next').onclick=()=>open(idx+1);
addEventListener('keydown',e=>{if(!box.classList.contains('on'))return;if(e.key==='ArrowLeft')open(idx-1);if(e.key==='ArrowRight')open(idx+1);if(e.key==='Escape')close()});

/* ---------- one loop, capped delta time ---------- */
let star=0,last=0,drift=0,sky=0,seen=true;
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(bc);
size();bsize();
addEventListener('resize',()=>{size();bsize()});
requestAnimationFrame(function loop(now){
  const dt=Math.min((now-last)/1000,.05)||0;last=now;
  countdown();
  if((star+=dt)>7){star=0;add({x:R(0,W*.5),y:R(0,H*.3),vx:650,vy:220,life:1,s:2,c:'#fff0ea'})}
  if((drift+=dt)>.35){drift=0;const k=pick(['heart','petal','spark']);
    add({x:R(0,W),y:k==='petal'?-10:H+10,vy:k==='petal'?R(30,70):-R(30,80),vx:R(-20,20),k,s:R(3,8),life:R(5,9)})}
  if((sky+=dt)>(done?3.5:2.5)){sky=0;if((lastN>10||done||late)&&letter.hidden&&!box.classList.contains('on'))rocket(Math.random()<.25)}
  if(!song.paused&&!song.muted&&song.volume<.7)song.volume=Math.min(.7,song.volume+dt*.3);
  particles(dt);
  if(done&&seen)bouquet(dt);
  requestAnimationFrame(loop);
});
}
document.addEventListener('DOMContentLoaded',init);

/* =========================================================
   CONFIG: edit these
   ========================================================= */
const CONFIG={
  herName:'Bea',
  callSign:'Baby',
  subtitle:'Another year, and I still choose you, Baby.',
  musicURL:'assets/music.mp3',
  letter:`Dear Bea,

Happy New Year, my palangga! Going into this new year, I’m so grateful to have you with me. You make every moment special, and I can’t wait to make more memories with you. You are my happiness, my peace, and the best part of my life. I just want to keep growing together and loving you more every day. I’m so lucky to have you, and I’m excited for what this year brings us.

We made it another year my love akong babyyyy super happy kayko nga naka abot ta sa bag ong tuig nga atong nasugatan. Sa karong tuig I hope na we still stay and If I could have one wish before 2026 ends, it would be to have you by my side forever. I hope I get to love you through every season of life, make countless memories with you, and I'll keep on choosing you every single day. More than anything, I wish for us to grow old together and never run out of reasons to love each other. Stay with me forever, babyyy. Mahal na mahal ko ikaw sobra babyy mwah mwaaaaaa.^^

Before this year is over, I just want to say thank you for being in my life. Thanks for making me laugh, understanding me, and always having my back. I appreciate you so much Iloveeee youuuu a lot mahal!!

Salamat kaayo sa pagpangga mahal sa tanan efforts ug pag atimana saako sa mga caring ug much gina matter ko nimo saimo and teach me how to share express my feelings sakong gibati as I 2027 I wish that nganthe longer we this relationship stands the more strength makes hard to break apart. Salamat kaayo palangga nako my loving person, sweetest, beautiful, gorgeous and most of all super lovelove kayko nimo thank you kaayo and I can't express it more that words but in actions. THANK YOUUUUU BABYYYYYYY ILOVEYOUUU MAHAL<33

Your Loving Boyfie,
Jordan^^`
};

/* ALBUM_PHOTOS: add as many as you like.
   album: 'Favorites' | 'Dates' | 'Milestones'   date: any text, e.g. 'June 2026' */
const ALBUM_PHOTOS=[
  ['Favorites','Squished together, happily'],
  ['Dates','Game night on the sofa'],
  ['Favorites','Your head on my shoulder'],
  ['Dates','That scrunched-nose smile'],
  ['Favorites','Laughing until it hurts'],
  ['Dates','Me, very happy to be fed'],
  ['Dates','Ready to eat, miss?'],
  ['Milestones','Pink balloons and a birthday'],
  ['Milestones','Just us being us'],
  ['Favorites','Cheek to cheek'],
  ['Favorites','Sleepy and close'],
  ['Dates','Matching moods'],
  ['Favorites','Trying not to giggle'],
  ['Milestones','The two of us and a teddy']
].map(([album,caption],i)=>({src:`assets/photo${String(i+1).padStart(2,'0')}.jpg`,caption,date:'',album}));
