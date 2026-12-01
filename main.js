// live Berlin clock
const clock=document.getElementById('clock');
const tick=()=>clock.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Europe/Berlin',hour:'2-digit',minute:'2-digit',second:'2-digit'});
tick();setInterval(tick,1000);

// drag-to-scroll slider
const t=document.getElementById('track');let down=false,sx=0,sl=0,moved=false;
t.addEventListener('mousedown',e=>{down=true;moved=false;sx=e.pageX;sl=t.scrollLeft;t.classList.add('drag')});
addEventListener('mouseup',()=>{down=false;t.classList.remove('drag')});
t.addEventListener('mousemove',e=>{if(!down)return;const d=e.pageX-sx;if(Math.abs(d)>5)moved=true;t.scrollLeft=sl-d});
t.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false}},true);
t.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){const max=t.scrollWidth-t.clientWidth;if((e.deltaY>0&&t.scrollLeft<max-1)||(e.deltaY<0&&t.scrollLeft>0)){}}},{passive:true});

// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.project,.archive,.cols,.biglist li,.factlist li,.impact>div,.open li').forEach(el=>{el.classList.add('reveal');io.observe(el)});

// falling tags footer (Matter.js)
(function(){
 const pit=document.getElementById('pit');if(!window.Matter)return;
 const {Engine,Runner,Bodies,Composite,Mouse,MouseConstraint,Events}=Matter;
 const words=[['Director','#ff4f1f','#16130f'],['Photographer','#f2ede3','#16130f'],['Handycam','#9fb59a','#16130f'],['VHS','#6d4a6b','#f2ede3'],['Buenos Aires','#3d5aa8','#f2ede3'],['Athens','#f2ede3','#16130f'],['Foodsharing','#9fb59a','#16130f'],['Erasmus+','#ff4f1f','#16130f'],['Dance','#6d4a6b','#f2ede3'],['S* dressage','#f2ede3','#16130f'],['Berlin','#ff4f1f','#16130f'],['Small crews','#3d5aa8','#f2ede3']];
 let started=false;
 const start=()=>{if(started)return;started=true;
  const W=pit.clientWidth,H=pit.clientHeight;const engine=Engine.create();engine.gravity.y=1;
  const wall=60;Composite.add(engine.world,[Bodies.rectangle(W/2,H+wall/2,W*2,wall,{isStatic:true}),Bodies.rectangle(-wall/2,H/2,wall,H*3,{isStatic:true}),Bodies.rectangle(W+wall/2,H/2,wall,H*3,{isStatic:true})]);
  const items=[];
  words.forEach(([w,bg,fg],i)=>{const el=document.createElement('div');el.className='tag';el.textContent=w;el.style.background=bg;el.style.color=fg;pit.appendChild(el);
   const bw=el.offsetWidth,bh=el.offsetHeight;
   setTimeout(()=>{const b=Bodies.rectangle(bw/2+Math.random()*(W-bw),-bh-Math.random()*200,bw,bh,{chamfer:{radius:bh/2},restitution:.4,friction:.3,angle:(Math.random()-.5)*.8});Composite.add(engine.world,b);items.push([el,b,bw,bh])},i*140);
   el.style.transform='translate(-999px,-999px)'});
  const mouse=Mouse.create(pit);mouse.element.removeEventListener('mousewheel',mouse.mousewheel);mouse.element.removeEventListener('DOMMouseScroll',mouse.mousewheel);mouse.element.removeEventListener('wheel',mouse.mousewheel);
  // keep touch scroll working on phones
  mouse.element.removeEventListener('touchmove',mouse.mousemove);mouse.element.removeEventListener('touchstart',mouse.mousedown);mouse.element.removeEventListener('touchend',mouse.mouseup);
  Composite.add(engine.world,MouseConstraint.create(engine,{mouse,constraint:{stiffness:.2,render:{visible:false}}}));
  Runner.run(Runner.create(),engine);
  (function loop(){items.forEach(([el,b,bw,bh])=>{el.style.transform=`translate(${b.position.x-bw/2}px,${b.position.y-bh/2}px) rotate(${b.angle}rad)`});requestAnimationFrame(loop)})();
 };
 new IntersectionObserver(es=>{if(es[0].isIntersecting)start()},{threshold:.25}).observe(pit);
})();
