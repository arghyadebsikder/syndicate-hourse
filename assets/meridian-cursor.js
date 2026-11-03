/* Original implementation of the dot/ring interaction seen at meridian-a.ashiqurweb.com. */
'use strict';
window.createMeridianCursor=function({color='#e8562a',tint='#e8562a26',follow=.18}={}){
 const root=document.documentElement,fine=matchMedia('(hover:hover) and (pointer:fine)'),motion=matchMedia('(prefers-reduced-motion:reduce)');
 const dot=document.createElement('div'),ring=document.createElement('div'),label=document.createElement('span');
 dot.className='meridian-cursor-dot';ring.className='meridian-cursor-ring';ring.append(label);
 for(const el of [dot,ring]){el.setAttribute('aria-hidden','true');el.style.setProperty('--cursor-color',color);el.style.setProperty('--cursor-tint',tint);document.body.append(el)}
 let x=0,y=0,rx=0,ry=0,frame=0,last=0,visible=false;
 const listeners=[];
 function listen(target,type,fn,options){target.addEventListener(type,fn,options);listeners.push(()=>target.removeEventListener(type,fn,options))}
 function hide(){visible=false;root.classList.remove('meridian-cursor-active');cancelAnimationFrame(frame);frame=0;last=0}
 function draw(time){
  frame=0;if(!visible)return;
  const alpha=1-Math.pow(1-Math.max(.01,Math.min(1,follow)),last?Math.min(64,time-last)/(1000/60):1);last=time;
  rx+=(x-rx)*alpha;ry+=(y-ry)*alpha;
  ring.style.transform=`translate3d(${rx}px,${ry}px,0)`;
  if(Math.hypot(x-rx,y-ry)>.1)frame=requestAnimationFrame(draw);else last=0;
 }
 function move(e){
  const target=e.target instanceof Element?e.target:null;
  if(e.pointerType==='touch'||!fine.matches||motion.matches||target?.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])')){hide();return}
  x=e.clientX;y=e.clientY;
  if(!visible){rx=x;ry=y;ring.style.transform=`translate3d(${x}px,${y}px,0)`}
  dot.style.transform=`translate3d(${x}px,${y}px,0)`;
  const control=target?.closest('a,button,summary,[role="button"]'),marked=target?.closest('[data-cur]');
  ring.classList.toggle('is-link',!!control);ring.classList.toggle('is-label',!!marked&&!control);
  label.textContent=marked&&!control?marked.getAttribute('data-cur'):'';
  visible=true;root.classList.add('meridian-cursor-active');if(!frame)frame=requestAnimationFrame(draw);
 }
 listen(window,'pointermove',move,{passive:true,capture:true});listen(window,'pointerover',move,{passive:true,capture:true});
 listen(root,'pointerleave',hide);listen(window,'blur',hide);listen(window,'pagehide',hide);
 listen(document,'visibilitychange',()=>{if(document.hidden)hide()});listen(fine,'change',hide);listen(motion,'change',hide);
 return {destroy(){hide();listeners.forEach(remove=>remove());dot.remove();ring.remove()}};
};
