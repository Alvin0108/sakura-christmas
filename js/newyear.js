const $=id=>document.getElementById(id);
const sky=$('sky'),ctx=sky.getContext('2d'),city=$('city'),cc=city.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const stars=Array.from({length:90},()=>[Math.random(),Math.random()*.75,Math.random()*1.2+.3,Math.random()*6]);
let parts=[],next=0;

function fit(c,x){const r=Math.min(devicePixelRatio||1,2);c.width=c.clientWidth*r;c.height=c.clientHeight*r;x.setTransform(r,0,0,r,0,0)}
function resize(){
  fit(sky,ctx);fit(city,cc);
  const W=city.clientWidth,H=city.clientHeight;
  for(let x=0;x<W;){
    const w=30+Math.random()*40,h=H*(.35+Math.random()*.6);
    cc.fillStyle='#090c20';cc.fillRect(x,H-h,w,h);
    cc.fillStyle='#ffdc8c99';
    for(let y=H-h+8;y<H-6;y+=12)for(let i=x+7;i<x+w-7;i+=10)if(Math.random()<.22)cc.fillRect(i,y,3,4);
    x+=w+2;
  }
}
addEventListener('resize',resize);resize();

function burst(x,y){
  const hue=Math.random()*360;
  for(let i=0;i<70;i++){const a=Math.random()*Math.PI*2,v=1+Math.random()*3.5;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:55+Math.random()*35,hue})}
}
function show(n){for(let i=0;i<n;i++)burst(innerWidth*(.12+Math.random()*.76),innerHeight*(.1+Math.random()*.35))}
function draw(t){
  if(!calm&&!document.hidden&&t>next){show(1);next=t+1500+Math.random()*1500}
  ctx.clearRect(0,0,innerWidth,innerHeight);
  ctx.fillStyle='#fff';
  for(const [x,y,r,p] of stars){ctx.globalAlpha=calm?.5:.4+.3*Math.sin(t/900+p);ctx.fillRect(x*innerWidth,y*innerHeight,r,r)}
  parts=parts.filter(p=>p.life-->0);
  for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.03;ctx.globalAlpha=Math.min(1,p.life/30);ctx.fillStyle=`hsl(${p.hue} 100% 74%)`;ctx.fillRect(p.x,p.y,2.5,2.5)}
  ctx.globalAlpha=1;requestAnimationFrame(draw);
}
requestAnimationFrame(draw);

let shown='',previewing=false;
function setYear(year){
  const to=String(year),box=$('year');
  if(to===shown)return;
  const from=shown||to;shown=to;box.setAttribute('aria-label',to);box.textContent='';
  [...to].forEach((n,i)=>{
    const slot=document.createElement('div');slot.className='slot';
    const a=document.createElement('span');a.textContent=from[i];slot.append(a);box.append(slot);
    if(from[i]===n)return;
    const b=document.createElement('span');b.textContent=n;b.style.transform='translateY(100%)';
    slot.append(b);slot.classList.add('moving');void b.offsetWidth;
    a.style.transform='translateY(-100%)';b.style.transform='none';
    setTimeout(()=>{a.remove();slot.classList.remove('moving')},1700);
  });
}
const zodiacNames=['鼠','牛','虎','兔','龙','蛇','马','羊','猴','鸡','狗','猪'];
const zodiacEmoji=['🐭','🐮','🐯','🐰','🐲','🐍','🐴','🐑','🐒','🐓','🐕','🐷'];
const sheepArt=$('sheep').querySelector('svg').outerHTML;
const zodiacArt={
 马:'<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M22 53Q17 32 31 20L37 10L44 19L58 12L61 30Q66 42 59 57Q54 70 38 69Q23 67 22 53Z" fill="#d98d75" stroke="#ffe8c4" stroke-width="2"/><path d="M28 23Q13 29 17 50M32 17Q23 13 25 28" fill="none" stroke="#493044" stroke-width="9" stroke-linecap="round"/><path d="M36 19L38 8L45 18M54 20L61 9L62 28" fill="#d98d75" stroke="#ffe8c4" stroke-width="2"/><ellipse cx="42" cy="55" rx="17" ry="13" fill="#f5c6a5"/><circle cx="39" cy="36" r="2.5" fill="#2e2233"/><circle cx="56" cy="36" r="2.5" fill="#2e2233"/><path d="M43 59Q48 63 53 59" fill="none" stroke="#8e5960" stroke-width="2" stroke-linecap="round"/></svg>',
 羊:'<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="23" cy="30" r="12" fill="#fff8e9"/><circle cx="36" cy="20" r="13" fill="#fff8e9"/><circle cx="51" cy="20" r="13" fill="#fff8e9"/><circle cx="64" cy="31" r="11" fill="#fff8e9"/><ellipse cx="43" cy="48" rx="27" ry="25" fill="#fff8e9"/><path d="M24 39Q14 26 9 38Q7 48 23 52M62 39Q74 26 77 38Q79 48 64 52" fill="#dfbaa6" stroke="#fff8e9" stroke-width="2"/><ellipse cx="43" cy="51" rx="18" ry="17" fill="#e9c6ae"/><circle cx="36" cy="47" r="2" fill="#34243a"/><circle cx="50" cy="47" r="2" fill="#34243a"/><path d="M39 59Q43 63 47 59" fill="none" stroke="#8b6770" stroke-width="2" stroke-linecap="round"/><path d="M24 14Q17 3 11 16M62 14Q69 3 75 16" fill="none" stroke="#e8c67a" stroke-width="4" stroke-linecap="round"/></svg>'
};
function zodiacOf(year){const i=((year-2020)%12+12)%12;const name=zodiacNames[i];return {name,art:name==='羊'?sheepArt:(zodiacArt[name]||zodiacEmoji[i])}}
let zodiacTimer;function setFloatingZodiac(z){const pet=$('sheep');pet.querySelector('svg').outerHTML=z.art;pet.setAttribute('aria-label','点击'+z.name+'收新年祝福');pet.dataset.zodiac=z.name}
function setZodiac(year,animate=false){const old=zodiacOf(year),next=zodiacOf(year+1),box=$('zodiac');clearTimeout(zodiacTimer);box.classList.remove('handoff');box.dataset.next=next.name;$('zodiac-old').innerHTML=old.art;$('zodiac-new').innerHTML=next.art;setFloatingZodiac(animate?next:old);box.setAttribute('aria-label',year+' '+old.name+' 接力 '+(year+1)+' '+next.name);if(animate){void box.offsetWidth;requestAnimationFrame(()=>box.classList.add('handoff'));zodiacTimer=setTimeout(()=>{if(!previewing)setZodiac(new Date().getFullYear())},3600)}}
setZodiac(new Date().getFullYear());

function tick(){
  if(previewing)return;
  const now=new Date(),y=now.getFullYear(),newDay=now.getMonth()===0&&now.getDate()===1;
  if(shown&&shown!==String(y)){show(8);setZodiac(y-1,true)}
  setYear(y);
  $('heading').textContent=newDay?'新年快乐！':`距离 ${y+1} 年还有`;
  $('count').style.display=newDay?'none':'flex';
  const s=Math.max(0,Math.ceil((new Date(y+1,0,1)-now)/1000));
  [['d',s/86400],['h',s/3600%24],['m',s/60%60],['s',s%60]].forEach(([id,v])=>$(id).textContent=String(Math.floor(v)).padStart(2,'0'));
}
tick();setInterval(tick,250);

$('launch').onclick=()=>show(5);
$('roll').onclick=()=>{
  if(previewing)return;previewing=true;
  setYear(new Date().getFullYear()+1);setZodiac(new Date().getFullYear(),true);
  $('heading').textContent='新年快乐！';$('count').style.display='none';show(8);
  setTimeout(()=>{shown='';previewing=false;setZodiac(new Date().getFullYear());tick()},4000);
};
const wishes=['愿你勇敢奔向想去的地方。','愿你和喜欢的人，拥有更多好天气。','愿平凡的日子里，藏着小小惊喜。','愿你被爱，也有力气好好爱自己。','愿你的心愿，慢慢成真。'];
let w=0;
$('wish').onclick=()=>{$('wishText').textContent=wishes[w++%wishes.length];show(2)};
const sheep=$('sheep');let sheepTimer,dragSheep=null,sheepMoved=false,petMotionTimer;function petMotion(kind,duration){sheep.classList.remove('dizzy');void sheep.offsetWidth;sheep.classList.add(kind);clearTimeout(petMotionTimer);petMotionTimer=setTimeout(()=>sheep.classList.remove(kind),duration)}
sheep.addEventListener('pointerdown',e=>{const r=sheep.getBoundingClientRect();dragSheep={id:e.pointerId,startX:e.clientX,startY:e.clientY,offsetX:e.clientX-r.left,offsetY:e.clientY-r.top,lastX:e.clientX,lastY:e.clientY,lastT:performance.now(),fast:false};sheepMoved=false;sheep.setPointerCapture(e.pointerId)});
sheep.addEventListener('pointermove',e=>{if(!dragSheep||e.pointerId!==dragSheep.id)return;if(Math.hypot(e.clientX-dragSheep.startX,e.clientY-dragSheep.startY)>5)sheepMoved=true;if(!sheepMoved)return;const now=performance.now(),speed=Math.hypot(e.clientX-dragSheep.lastX,e.clientY-dragSheep.lastY)/Math.max(1,now-dragSheep.lastT);if(speed>1.4)dragSheep.fast=true;dragSheep.lastX=e.clientX;dragSheep.lastY=e.clientY;dragSheep.lastT=now;sheep.classList.remove('dizzy');sheep.style.left=Math.max(0,Math.min(innerWidth-sheep.offsetWidth,e.clientX-dragSheep.offsetX))+'px';sheep.style.top=Math.max(0,Math.min(innerHeight-sheep.offsetHeight,e.clientY-dragSheep.offsetY))+'px';sheep.style.right='auto';sheep.style.bottom='auto'});
function endSheep(e){if(dragSheep&&e.pointerId===dragSheep.id){const fast=dragSheep.fast;dragSheep=null;if(sheepMoved){if(fast){petMotion('dizzy',1600);$('sheep-note').textContent='晕乎乎～';clearTimeout(sheepTimer);sheepTimer=setTimeout(()=>$('sheep-note').textContent='',1700)}setTimeout(()=>sheepMoved=false,0)}}}
sheep.addEventListener('pointerup',endSheep);sheep.addEventListener('pointercancel',endSheep);
sheep.onclick=e=>{if(sheepMoved){e.preventDefault();sheepMoved=false;return}$('wish').click();$('sheep-note').textContent='好运送给你！';clearTimeout(sheepTimer);sheepTimer=setTimeout(()=>$('sheep-note').textContent='',2400)};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('button,a'))burst(e.clientX,e.clientY)});
