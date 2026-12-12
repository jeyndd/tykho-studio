export const motionOff = matchMedia("(prefers-reduced-motion: reduce)");

// A single clipped copy of the old photograph opens in strips, echoing
// the spacing of the panels. The new frame can load beneath it.
export function revealSlats(image,direction=1) {
  const holder=image.parentElement;
  holder.querySelector('.slat-cover')?.remove();
  if(motionOff.matches || !image.naturalWidth || !image.animate) return;
  const old=image.cloneNode();
  const style=getComputedStyle(image);
  old.className='slat-cover';
  old.removeAttribute('id');
  old.alt='';
  old.setAttribute('aria-hidden','true');
  old.style.objectPosition=style.objectPosition;
  old.style.filter=style.filter;
  holder.append(old);

  const count=Math.max(7,Math.min(24,Math.round(image.clientWidth/70)));
  const frames=Array.from({length:24},(_,frame)=>{
    const time=frame/23;
    const edges=[];
    for (let i=0;i<count;i++) {
      const delay=(direction>0?i:count-i-1)/(count-1)*.54;
      const open=Math.max(0,Math.min(1,(time-delay)/.46));
      const amount=open*open*(3-2*open);
      const left=(i+(direction>0?amount:0))*100/count;
      const right=(i+1-(direction<0?amount:0))*100/count;
      edges.push(`${left}% 0%`,`${left}% 100%`,`${right}% 100%`,`${right}% 0%`);
    }
    return {clipPath:`polygon(${edges.join(',')})`};
  });

  function start(){
    if(!old.isConnected)return;
    const duration=image.closest('.scenes')?820:575;
    const animation=old.animate(frames,{duration,easing:'cubic-bezier(.35,.05,.27,1)'});
    animation.onfinish=animation.oncancel=()=>old.remove();
  }
  // Wait until the caller has set the new image URL.
  queueMicrotask(()=>{
    const current=holder.querySelector('.current:not(.slat-cover)')||image;
    if(current.complete)start();
    else current.decode().then(start,start);
  });
}

export function setupMotion() {
  if(motionOff.matches || !window.IntersectionObserver || !Element.prototype.animate)return;
  const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries) {
      if(!entry.isIntersecting)continue;
      reveal.unobserve(entry.target);
      const node=entry.target;
      if(motionOff.matches||entry.boundingClientRect.top<0)continue;
      const photo=node.matches('.case-photo,.triptych a,.project-banner');
      const delay=node.closest('.triptych') && innerWidth>750
        ? Array.from(node.parentNode.children).indexOf(node)*90 : 0;
      const start=photo
        ? {opacity:.55,clipPath:'inset(0 0 14% 0)',transform:'translateY(20px)'}
        : {opacity:.2,transform:'translateY(24px)'};
      node.animate([start,{opacity:1,clipPath:'inset(0 0 0% 0)',transform:'translateY(0)'}],
        {duration:photo?900:720,delay,fill:'backwards',easing:'cubic-bezier(.21,.79,.26,1)'});
    }
  },{rootMargin:'0px 0px -3% 0px'});
  const targets='.studio-words,.studio-copy,.wave,.home-collection .section-head,.triptych a,.project-banner,.case-photo,.case-copy,.footer-cta,.calculator';
  document.querySelectorAll(targets).forEach(el=>reveal.observe(el));
  motionOff.addEventListener('change',e=>{
    if(!e.matches)return;
    reveal.disconnect();
    for(const node of document.querySelectorAll('.slat-cover'))node.remove();
    for(const node of document.querySelectorAll(targets))node.getAnimations().forEach(a=>a.cancel());
  });
}
