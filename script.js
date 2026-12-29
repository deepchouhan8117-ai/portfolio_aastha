class DCLogic {}
class Component extends DCLogic {
setRoot=(el)=>{ if(el&&!this.el){this.el=el; this.t=setTimeout(()=>this.start(),300);} };
componentWillUnmount(){ this.dead=true; clearTimeout(this.t); cancelAnimationFrame(this.raf); if(this.io)this.io.disconnect(); }
renderVals(){ return {root:this.setRoot}; }
start(){
this.el.querySelectorAll('.work').forEach(w=>{const b=w.querySelector('.more');
const set=o=>{w.classList.toggle('open',o);w.classList.toggle('shut',!o);b.setAttribute('aria-expanded',o);};
b.addEventListener('click',()=>{this.el.querySelectorAll('.work.open').forEach(n=>n.classList.remove('open'));set(true);});
w.querySelector('.x').addEventListener('click',()=>{set(false);b.blur();});
w.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){set(false);w.classList.remove('shut');}});
w.addEventListener('keydown',e=>{if(e.key==='Escape')set(false);});});
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
const el=this.el, cv=el.querySelector('[data-dots]'), box=el.querySelector('[data-box]');
const ctx=cv.getContext('2d'); let W=0,H=0,dots=[],m={x:-999,y:-999};
const size=()=>{W=cv.width=cv.clientWidth;H=cv.height=cv.clientHeight;dots=[];const s=W<760?42:54;for(let x=20;x<W;x+=s)for(let y=20;y<H;y+=s)dots.push({x,y,hx:x,hy:y,vx:0,vy:0});};
size();
const move=(e)=>{const r=cv.getBoundingClientRect();m={x:e.clientX-r.left,y:e.clientY-r.top};};
el.addEventListener('pointermove',move); el.addEventListener('pointerdown',move);
['pointerup','pointercancel','pointerleave'].forEach(n=>el.addEventListener(n,()=>{m={x:-999,y:-999};}));
el.querySelectorAll('.card,.shot').forEach(c=>{
c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=c.getBoundingClientRect();c.style.transform=`perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*12}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*12}deg)`;c.style.transition='transform .1s';});
c.addEventListener('pointerleave',()=>{c.style.transition='transform .7s cubic-bezier(.2,2.2,.4,1)';c.style.transform='';});
});
let bodies=[],held=null;
const drop=()=>{const chips=[...box.querySelectorAll('.chip')];const sizes=chips.map(c=>[c.offsetWidth,c.offsetHeight]);box.classList.add('play');
bodies=chips.map((c,i)=>{const b={c,w:sizes[i][0],h:sizes[i][1],x:Math.random()*Math.max(1,box.clientWidth-sizes[i][0]),y:Math.random()*120,vx:(Math.random()-.5)*6,vy:0};
c.addEventListener('pointerdown',e=>{held=b;b.px=e.clientX;b.py=e.clientY;c.setPointerCapture(e.pointerId);});
c.addEventListener('pointermove',e=>{if(held!==b)return;b.vx=e.clientX-b.px;b.vy=e.clientY-b.py;b.x+=b.vx;b.y+=b.vy;b.px=e.clientX;b.py=e.clientY;});
const up=()=>{if(held===b)held=null;};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);return b;});};
this.io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!bodies.length)drop();},{threshold:.4});this.io.observe(box);
const step=()=>{if(this.dead)return;
if(cv.clientWidth!==W||cv.clientHeight!==H)size();
ctx.clearRect(0,0,W,H);ctx.fillStyle='rgba(163,11,5,.35)';
for(const d of dots){const dx=d.x-m.x,dy=d.y-m.y,q=Math.hypot(dx,dy)||1;if(q<130){const f=(130-q)/130*3;d.vx+=dx/q*f;d.vy+=dy/q*f;}d.vx=(d.vx+(d.hx-d.x)*.04)*.86;d.vy=(d.vy+(d.hy-d.y)*.04)*.86;d.x+=d.vx;d.y+=d.vy;ctx.beginPath();ctx.arc(d.x,d.y,2.5,0,7);ctx.fill();}
const BW=box.clientWidth,BH=box.clientHeight;
for(const b of bodies){if(b!==held){b.vy+=.5;b.vx*=.99;b.x+=b.vx;b.y+=b.vy;}
if(b.x<0){b.x=0;b.vx*=-.7;}if(b.x>BW-b.w){b.x=BW-b.w;b.vx*=-.7;}if(b.y<0){b.y=0;b.vy*=-.7;}if(b.y>BH-b.h){b.y=BH-b.h;b.vy*=-.5;b.vx*=.92;}}
for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){const a=bodies[i],b=bodies[j];const dx=b.x+b.w/2-a.x-a.w/2,dy=b.y+b.h/2-a.y-a.h/2,ox=(a.w+b.w)/2-Math.abs(dx),oy=(a.h+b.h)/2-Math.abs(dy);
if(ox>0&&oy>0){const X=ox<oy,s=((X?dx:dy)<0?-1:1)*(X?ox:oy)/2,p=X?'x':'y',v=X?'vx':'vy';if(a!==held)a[p]-=s;if(b!==held)b[p]+=s;const t=a[v];a[v]=b[v]*.6;b[v]=t*.6;}}
for(const b of bodies)b.c.style.transform=`translate(${b.x}px,${b.y}px)`;
this.raf=requestAnimationFrame(step);};
step();
}
}
new Component().setRoot(document.getElementById('root'));
