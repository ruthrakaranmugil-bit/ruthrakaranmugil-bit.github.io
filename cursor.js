// Shakeable gold star cursor (desktop/mouse only). Wiggles while moving, jiggles over clickable things, bursts on click.
(function(){
  if(!window.matchMedia("(pointer:fine)").matches)return;
  const el=document.createElement("div");el.id="starCursor";
  el.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 1.8l2.9 6.6 7.1.7-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.1l7.1-.7z" fill="#f6c453" stroke="#5a3d12" stroke-width="1.3" stroke-linejoin="round"/></svg>';
  document.body.appendChild(el);
  let x=0,y=0,tx=0,ty=0,s=1,ts=1,on=false,lastSpark=0;
  const HOT="a,button,input,select,label,[role=button],.trip-card,.package-card,.wonder-card,.mini-card,.choice";
  function spark(px,py,burst){
    const p=document.createElement("span");p.className="star-spark";p.textContent=burst?"✦":"★";
    p.style.left=px+"px";p.style.top=py+"px";p.style.fontSize=(burst?12+Math.random()*10:7+Math.random()*5)+"px";
    const a=Math.random()*6.28,d=burst?30+Math.random()*30:8+Math.random()*10;
    p.style.setProperty("--dx",Math.cos(a)*d+"px");p.style.setProperty("--dy",Math.sin(a)*d+(burst?0:12)+"px");
    document.body.appendChild(p);setTimeout(()=>p.remove(),800);
  }
  document.addEventListener("mousemove",e=>{
    tx=e.clientX;ty=e.clientY;
    if(!on){on=true;x=tx;y=ty;document.documentElement.classList.add("star-on");el.style.opacity=1;}
    el.classList.toggle("hot",!!e.target.closest(HOT));ts=el.classList.contains("hot")?1.35:1;
    const now=performance.now();if(now-lastSpark>55){lastSpark=now;spark(tx,ty,false);}
  });
  document.addEventListener("mousedown",()=>{ts=.75;for(let i=0;i<7;i++)spark(tx,ty,true);});
  document.addEventListener("mouseup",()=>{ts=el.classList.contains("hot")?1.35:1;});
  document.documentElement.addEventListener("mouseleave",()=>{el.style.opacity=0;});
  document.documentElement.addEventListener("mouseenter",()=>{if(on)el.style.opacity=1;});
  (function loop(t){
    const dx=tx-x,dy=ty-y,v=Math.hypot(dx,dy);x+=dx*.4;y+=dy*.4;s+=(ts-s)*.2;
    const rot=Math.sin(t/55)*Math.min(v*1.4,30);   // shakes harder the faster you move
    el.style.transform=`translate(${x-15}px,${y-15}px) rotate(${rot}deg) scale(${s})`;
    requestAnimationFrame(loop);
  })(0);
})();
