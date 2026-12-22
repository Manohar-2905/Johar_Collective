"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";

const J_PATH="M365 150H770V180H720Q690 180 690 218V620Q690 800 520 850Q390 890 300 820Q240 770 272 725Q305 687 341 720Q365 744 365 776Q365 822 425 822Q560 822 560 635V218Q560 180 515 180H365Z";

export function RouteTransition(){
 const router=useRouter(),pathname=usePathname();
 const overlay=useRef<HTMLDivElement>(null),label=useRef<HTMLSpanElement>(null);
 const pending=useRef(false),target=useRef("");
 const origin=useRef(""),destination=useRef(""),issued=useRef(false),generation=useRef(0);
 const fallback=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
 const timeline=useRef<gsap.core.Timeline|null>(null);
 useEffect(()=>{
  const prefetched=new Set<string>();
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  const cancel=()=>{generation.current++;clearTimeout(fallback.current);timeline.current?.kill();pending.current=false;if(overlay.current)gsap.set(overlay.current,{display:'none'});};
  const reduce=()=>{if(!preference.matches||!pending.current)return;const href=destination.current,needsNavigation=!issued.current;issued.current=true;cancel();if(needsNavigation)router.push(href);};
  const find=(event:Event)=>event.target instanceof Element?event.target.closest<HTMLAnchorElement>('a[data-route-transition]'):null;
  const prefetch=(event:Event)=>{const a=find(event);if(a){const url=new URL(a.href);if(url.origin===location.origin&&!prefetched.has(url.pathname)){prefetched.add(url.pathname);router.prefetch(url.pathname);}}};
  const click=(event:MouseEvent)=>{
   const a=find(event);if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||a.download||a.target==="_blank")return;
   const url=new URL(a.href);if(url.origin!==location.origin||url.hash)return;
   if(url.pathname===location.pathname){return;}
   event.preventDefault();if(pending.current)return;
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){router.push(url.pathname+url.search);return;}
   const el=overlay.current;if(!el){location.assign(url.href);return;}
   pending.current=true;target.current=url.pathname;origin.current=location.pathname;destination.current=url.pathname+url.search;issued.current=false;const request=++generation.current;
   if(label.current)label.current.textContent=a.textContent?.trim()||"Johar Collective";
   gsap.killTweensOf(el);timeline.current?.kill();
   gsap.set(el,{display:'block',clipPath:'none',yPercent:0});
   gsap.set(el.querySelector('.transition-veil'),{scaleY:1,opacity:0,transformOrigin:'center'});
   gsap.set(el.querySelector('.transition-reveal'),{display:'none'});
   gsap.set(el.querySelector('.transition-letter'),{yPercent:-115,opacity:1,scaleX:1,scaleY:1,transformOrigin:'50% 50%'});
   gsap.set(el.querySelector('.transition-letter'),{color:'#B87355'});
   gsap.set(el.querySelector('.transition-label'),{y:22,opacity:0});
   el.dataset.phase='letter';
   timeline.current=gsap.timeline({onComplete:()=>{if(request!==generation.current||!pending.current||issued.current)return;issued.current=true;router.push(url.pathname+url.search);}});
   timeline.current.timeScale(.8);
   // Deliberate pacing with a readable destination-title hold.
   router.prefetch(url.pathname);
   timeline.current.to(el.querySelector('.transition-letter'),{yPercent:0,duration:.48,ease:'power3.out'},0)
    .call(()=>{el.dataset.phase='expand';},[],.48)
    .to(el.querySelector('.transition-letter'),{scaleX:10,scaleY:1.5,duration:.72,ease:'power2.inOut'},.48)
    .to(el.querySelector('.transition-veil'),{opacity:1,duration:.3,ease:'power2.out'},.8)
    .to(el.querySelector('.transition-letter'),{opacity:0,duration:.18},1.1)
    .call(()=>{el.dataset.phase='label';},[],1.2)
    .to(el.querySelector('.transition-label'),{y:0,opacity:1,duration:.36,ease:'power3.out'},1.2)
    .to({}, {duration:.35});
   fallback.current=setTimeout(()=>{if(pending.current&&request===generation.current){if(location.pathname!==origin.current&&location.pathname!==target.current){cancel();return;}location.assign(url.href);}},8000);
  };
  window.addEventListener('popstate',cancel);preference.addEventListener('change',reduce);
  document.addEventListener('click',click);document.addEventListener('pointerover',prefetch);document.addEventListener('focusin',prefetch);
  return()=>{window.removeEventListener('popstate',cancel);preference.removeEventListener('change',reduce);cancel();document.removeEventListener('click',click);document.removeEventListener('pointerover',prefetch);document.removeEventListener('focusin',prefetch);clearTimeout(fallback.current);timeline.current?.kill();};
 },[router]);
 useEffect(()=>{
  if(!pending.current)return;
  if(pathname!==target.current){generation.current++;clearTimeout(fallback.current);timeline.current?.kill();pending.current=false;if(overlay.current)gsap.set(overlay.current,{display:'none'});return;}
  clearTimeout(fallback.current);
  const frame=requestAnimationFrame(()=>{
   const el=overlay.current;if(!el)return;
   window.scrollTo({top:0,left:0,behavior:'instant'});
   timeline.current?.kill();
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){gsap.set(el,{display:'none'});pending.current=false;return;}
   timeline.current=gsap.timeline({onComplete:()=>{gsap.set(el,{display:'none'});pending.current=false;const main=document.querySelector<HTMLElement>('main');main?.setAttribute('tabindex','-1');main?.focus({preventScroll:true});}});
   timeline.current.timeScale(.8);
   el.dataset.phase='reveal';
   const aperture=el.querySelector('.transition-j-aperture');
   gsap.set(aperture,{svgOrigin:'625 400',scale:.06});
   timeline.current.to(el.querySelector('.transition-label'),{y:-12,opacity:0,duration:.22,ease:'power2.in'},0)
    .set(el.querySelector('.transition-reveal'),{display:'block'},.2)
    .set(el.querySelector('.transition-veil'),{opacity:0},.2)
    .to(aperture,{scale:1,duration:.35,ease:'power2.out'},.2)
    .to(aperture,{scale:12,duration:.75,ease:'power2.inOut'},.55);



  });
  return()=>cancelAnimationFrame(frame);
 },[pathname]);
 return <div ref={overlay} className="route-transition" aria-hidden="true"><div className="transition-letter"><svg className="transition-glyph" viewBox="0 0 1000 1000" preserveAspectRatio="none"><path d={J_PATH} fill="currentColor"/></svg></div><div className="transition-veil"/><svg className="transition-reveal" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><defs><mask id="johar-page-reveal" x="0" y="0" width="1000" height="1000" maskUnits="userSpaceOnUse" style={{maskType:"luminance"}}><rect width="1000" height="1000" fill="white"/><path className="transition-j-aperture" fill="black" d={J_PATH}/></mask></defs><rect width="1000" height="1000" fill="#B87355" mask="url(#johar-page-reveal)"/></svg><span ref={label} className="transition-label">Johar Collective</span></div>;
}
