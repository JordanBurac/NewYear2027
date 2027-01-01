/* Fireworks on their own canvas, with fading trails */
window.FW=(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const c=document.createElement('canvas');c.id='fw';c.setAttribute('aria-hidden','true');document.body.append(c);
const g=c.getContext('2d'),R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const HUE=['#ff4d6d','#ff9ebb','#ffd36e','#c79bff','#ff7a59','#fff0ea','#7ee0ff'],TYPES=['peony','peony','ring','willow','crackle','heart'];
let W,H,K=[],S=[],F=[],last=0;
const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0)};
size();addEventListener('resize',size);
const spark=(x,y,vx,vy,col,life,o)=>{if(S.length<(W<700?900:1800))S.push({x,y,vx,vy,col,life,t:0,g:70,drag:1.4,w:2.2,...o})};
const line=(x,y,a,b,col,w,al)=>{g.globalAlpha=al;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()};
function burst(x,y,type,col){
  const n=W<700?60:100,k=Math.min(1.25,Math.max(.75,W/700));
  for(let i=0;i<n;i++){
    const a=i/n*6.283,v=(type==='ring'?220:R(50,270))*k;
    let vx=Math.cos(a)*v,vy=Math.sin(a)*v;
    if(type==='heart'){vx=Math.sin(a)**3*224*k;vy=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*14*k}
    if(type==='willow')spark(x,y,vx*.7,vy*.7,'#ffd36e',R(2,3),{g:110,drag:1,w:1.6});
    else spark(x,y,vx,vy,col,type==='crackle'?R(.6,1.1):R(1.1,1.9),{pop:type==='crackle'});
    if(type==='ring'&&i%2)spark(x,y,vx*.5,vy*.5,'#fff0ea',1.2);
  }
  F.push({x,y,col,t:0});
}
function launch(type=pick(TYPES),x=R(.1,.9)*W,y=R(.12,.42)*H,from=x+R(-60,60)){
  if(!calm)K.push({x:from,y:H,sx:from,tx:x,ty:y,d:R(.8,1.1),t:0,type,col:pick(HUE)});
}
function show(){
  const at=(ms,f)=>setTimeout(f,ms);
  for(let i=0;i<5;i++)at(i*140,()=>launch('peony',W*(.1+.2*i),H*(.2+.08*Math.abs(i-2))));
  for(let i=0;i<8;i++)at(1400+i*300,()=>launch(pick(TYPES),W*(i%2?.7:.3)+R(-40,40),R(.12,.4)*H,i%2?0:W));
  [[.25,.34],[.75,.34],[.5,.18]].forEach(([x,y],i)=>at(4000+i*350,()=>launch('heart',W*x,H*y)));
  for(let i=0;i<4;i++)at(5600+i*260,()=>launch('willow',W*(.2+.2*i),H*.18));
  for(let i=0;i<24;i++)at(7400+i*120,()=>launch());
}
requestAnimationFrame(function frame(now){
  const dt=Math.min((now-last)/1000,.05)||0;last=now;
  g.globalCompositeOperation='destination-out';g.globalAlpha=1;g.fillStyle=`rgba(0,0,0,${Math.min(.5,dt*11)})`;g.fillRect(0,0,W,H);
  g.globalCompositeOperation='lighter';g.lineCap='round';
  K=K.filter(r=>{
    r.t+=dt;const p=Math.min(1,r.t/r.d),ox=r.x,oy=r.y;
    r.x=r.sx+(r.tx-r.sx)*p;r.y=H+(r.ty-H)*(1-(1-p)**2);
    line(ox,oy,r.x,r.y,'#ffe3a8',3,1);spark(r.x,r.y,R(-20,20),R(20,80),'#ffd36e',.4,{w:1.2});
    if(p<1)return true;burst(r.x,r.y,r.type,r.col);return false;
  });
  const pops=[];
  S=S.filter(p=>{
    p.t+=dt;if(p.t>=p.life){if(p.pop)pops.push(p);return false}
    const d=Math.max(0,1-p.drag*dt),ox=p.x,oy=p.y,a=1-p.t/p.life;
    p.vx*=d;p.vy=p.vy*d+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    line(ox,oy,p.x,p.y,p.col,p.w,Math.min(1,a*2)*(a<.35&&Math.random()<.4?.2:1));return true;
  });
  pops.forEach(p=>{for(let i=0;i<2;i++)spark(p.x,p.y,R(-70,70),R(-70,70),'#fff0ea',R(.15,.45),{w:1.6})});
  F=F.filter(f=>(f.t+=dt)<.4);
  F.forEach(f=>{g.globalAlpha=(1-f.t/.4)*.18;g.fillStyle=f.col;g.beginPath();g.arc(f.x,f.y,30+f.t*220,0,7);g.fill()});
  requestAnimationFrame(frame);
});
addEventListener('pointerup',e=>{if(!e.target.closest('button,a,article,figure,nav,#box,#bouquet'))launch(undefined,e.clientX,e.clientY)});
return{launch,show};
})();
