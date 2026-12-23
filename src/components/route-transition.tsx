"use client";
import { useEffect, useRef } from "react";
import { sections } from "@/lib/navigation";
import { gsap } from "gsap";

const J_PATH="M365 150H770V180H720Q690 180 690 218V620Q690 800 520 850Q390 890 300 820Q240 770 272 725Q305 687 341 720Q365 744 365 776Q365 822 425 822Q560 822 560 635V218Q560 180 515 180H365Z";

export function RouteTransition(){
 const overlay=useRef<HTMLDivElement>(null),label=useRef<HTMLSpanElement>(null);
 useEffect(()=>{
  const el=overlay.current;
  if(!el)return;
  // Resolve deep links after the one-page layout has mounted.
  const initialTarget=document.getElementById(location.hash.slice(1));
  if(initialTarget && !window.scrollY)initialTarget.scrollIntoView({behavior:"instant"});
  const preference=matchMedia("(prefers-reduced-motion: reduce)");
  let timeline: gsap.core.Timeline | undefined;
  let pending: (()=>void) | undefined;
  const cancel=()=>{
   timeline?.kill();
   timeline=undefined;
   pending=undefined;
   gsap.set(el,{display:"none"});
  };
  const reduce=()=>{if(preference.matches){pending?.();cancel();}};
  const click=(event:MouseEvent)=>{
   const a=event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[data-route-transition]') : null;
   if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||a.hasAttribute("download")||a.target==="_blank")return;
   const section=sections.find(([,href])=>href===a.hash);
   const target=document.getElementById(a.hash.slice(1));
   if(!section||!target||a.origin!==location.origin||a.pathname!==location.pathname)return;
   event.preventDefault();
   cancel();
   const navigate=()=>{
    pending=undefined;
    if(location.hash!==a.hash)history.pushState(null,"",a.hash);
    target.scrollIntoView({behavior:"instant",block:"start"});
    target.tabIndex=-1;
    target.focus({preventScroll:true});
   };
   if(preference.matches){navigate();return;}
   pending=navigate;
   if(label.current)label.current.textContent=section[0];
   gsap.set(el,{display:'block',clipPath:'none',yPercent:0});
   gsap.set(el.querySelector('.transition-veil'),{scaleY:1,opacity:0,transformOrigin:'center'});
   gsap.set(el.querySelector('.transition-reveal'),{display:'none'});
   gsap.set(el.querySelector('.transition-letter'),{yPercent:-115,opacity:1,scaleX:1,scaleY:1,transformOrigin:'50% 50%'});
   gsap.set(el.querySelector('.transition-letter'),{color:'#B87355'});
   gsap.set(el.querySelector('.transition-label'),{y:22,opacity:0});
   el.dataset.phase='letter';
   const aperture=el.querySelector(".transition-j-aperture");
   timeline=gsap.timeline({onComplete:cancel}).timeScale(.8);
   timeline.to(el.querySelector('.transition-letter'),{yPercent:0,duration:.48,ease:'power3.out'},0)
    .call(()=>{el.dataset.phase='expand';},[],.48)
    .to(el.querySelector('.transition-letter'),{scaleX:10,scaleY:1.5,duration:.72,ease:'power2.inOut'},.48)
    .to(el.querySelector('.transition-veil'),{opacity:1,duration:.3,ease:'power2.out'},.8)
    .to(el.querySelector('.transition-letter'),{opacity:0,duration:.18},1.1)
    .call(()=>{el.dataset.phase='label';},[],1.2)
    .to(el.querySelector('.transition-label'),{y:0,opacity:1,duration:.36,ease:'power3.out'},1.2)
    .to({}, {duration:.35})
    .call(()=>{el.dataset.phase="reveal";navigate();})
    .set(aperture,{svgOrigin:"625 400",scale:.06})
    .to(el.querySelector(".transition-label"),{y:-12,opacity:0,duration:.22,ease:"power2.in"})
    .set(el.querySelector(".transition-reveal"),{display:"block"},"<0.2")
    .set(el.querySelector(".transition-veil"),{opacity:0},"<")
    .to(aperture,{scale:1,duration:.35,ease:"power2.out"},"<")
    .to(aperture,{scale:12,duration:.75,ease:"power2.inOut"});
  };
  document.addEventListener("click",click);
  window.addEventListener("popstate",cancel);
  preference.addEventListener("change",reduce);
  return()=>{
   cancel();
   document.removeEventListener("click",click);
   window.removeEventListener("popstate",cancel);
   preference.removeEventListener("change",reduce);
  };
 },[]);
 return <div ref={overlay} className="route-transition" aria-hidden="true"><div className="transition-letter"><svg className="transition-glyph" viewBox="0 0 1000 1000" preserveAspectRatio="none"><path d={J_PATH} fill="currentColor"/></svg></div><div className="transition-veil"/><svg className="transition-reveal" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><defs><mask id="johar-page-reveal" x="0" y="0" width="1000" height="1000" maskUnits="userSpaceOnUse" style={{maskType:"luminance"}}><rect width="1000" height="1000" fill="white"/><path className="transition-j-aperture" fill="black" d={J_PATH}/></mask></defs><rect width="1000" height="1000" fill="#B87355" mask="url(#johar-page-reveal)"/></svg><span ref={label} className="transition-label">Johar Collective</span></div>;
}
