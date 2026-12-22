"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import { CustomEase } from "gsap/CustomEase";
gsap.registerPlugin(CustomEase);

// Independent of the page scroll timeline and the device's primary pointer type.
export function HeroTrail({ eager = true }: { eager?: boolean } = {}){
 const layer=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const root=layer.current,hero=root?.closest<HTMLElement>(".studio-hero, .contact-invitation");
  if(!root||!hero)return;
  const cards=Array.from(root.querySelectorAll<HTMLElement>(".trail-pattern"));
  CustomEase.create("trail-bloom","M0,0 C0.625,0.05 0,1 1,1");
  CustomEase.create("trail-exit","M0,0 C0.5,0 0.75,0 1,1");
  const positions=new Map<HTMLElement,{x:number;y:number}>();
  let queue=gsap.utils.shuffle([...cards]);
  let previousCard:HTMLElement|undefined;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  let last:{x:number;y:number}|null=null,index=0,timer:ReturnType<typeof setTimeout>|undefined;
  const active:HTMLElement[]=[];
  const clear=()=>{last=null;active.length=0;cards.forEach(card=>{gsap.killTweensOf(card);gsap.set(card,{opacity:0,visibility:"hidden"});});};
  const fade=()=>{
   last=null;
   active.splice(0).forEach(card=>{
    gsap.killTweensOf(card);
    if(reduce.matches)gsap.set(card,{opacity:0,visibility:"hidden"});
    else gsap.to(card,{opacity:0,scale:"*=1.04",duration:1.2,ease:"trail-exit",onComplete:()=>{gsap.set(card,{visibility:"hidden"});}});
   });
  };
  const pointer=(event:PointerEvent)=>{
   if(event.pointerType==="touch")return;
   const rect=hero.getBoundingClientRect();
   const x=event.clientX-rect.left,y=event.clientY-rect.top;
   clearTimeout(timer);timer=setTimeout(fade,640);
   if(last&&Math.hypot(x-last.x,y-last.y)<150)return;
   const dx=last?x-last.x:0,dy=last?y-last.y:0;last={x,y};
   if(!queue.length){queue=gsap.utils.shuffle([...cards]);if(queue[0]===previousCard)queue.push(queue.shift()!);}
   const card=queue.shift()!;previousCard=card;index++;gsap.killTweensOf(card);
   // Returning to an occupied area replaces that stamp, rather than piling ink up.
   for(const old of [...active]){const position=positions.get(old);if(position&&Math.hypot(position.x-x,position.y-y)<150){active.splice(active.indexOf(old),1);gsap.killTweensOf(old);gsap.set(old,{opacity:0,visibility:"hidden"});}}
   positions.set(card,{x,y});
   const previous=active.indexOf(card);if(previous>=0)active.splice(previous,1);
   if(reduce.matches){active.splice(0).forEach(item=>{gsap.killTweensOf(item);gsap.set(item,{opacity:0,visibility:"hidden"});});}
   active.push(card);
   gsap.set(card,{x:x-card.offsetWidth/2,y:y-card.offsetHeight/2,rotation:reduce.matches?0:(index%2?7:-7),scale:reduce.matches?1:.94,opacity:1,visibility:"visible",zIndex:index,filter:"none",clipPath:reduce.matches?"none":"circle(0% at 50% 50%)"});
   if(!reduce.matches){
    gsap.to(card,{scale:1,clipPath:"circle(82% at 50% 50%)",duration:.85,ease:"trail-bloom"});
    const length=Math.hypot(dx,dy)||1;
    gsap.to(card,{x:`-=${dx/length*46}`,y:`-=${dy/length*46}`,duration:2.5,ease:"power2.out"});
    if(active.length>5){const oldest=active.shift()!;gsap.killTweensOf(oldest);gsap.to(oldest,{opacity:0,duration:.4,onComplete:()=>{gsap.set(oldest,{visibility:"hidden"});}});}
    active.forEach((item,i)=>gsap.to(item,{opacity:.94-(active.length-1-i)/Math.max(active.length-1,1)*.52,duration:.27,overwrite:"auto"}));
   }
  };
  const leave=()=>{clearTimeout(timer);timer=setTimeout(fade,250);last=null;};
  hero.addEventListener("pointerenter",pointer,{passive:true});hero.addEventListener("pointermove",pointer,{passive:true});hero.addEventListener("pointerleave",leave);
  reduce.addEventListener("change",clear);
  return()=>{clearTimeout(timer);hero.removeEventListener("pointerenter",pointer);hero.removeEventListener("pointermove",pointer);hero.removeEventListener("pointerleave",leave);reduce.removeEventListener("change",clear);clear();cards.forEach(card=>card.removeAttribute("style"));};
 },[]);
 return <div ref={layer} className="hero-trail reference-art-trail" aria-hidden="true">{[1,2,3,4,5,6].map(n=><div className="trail-pattern" key={n}><Image src={`/images/hover-art/art-${n}.avif`} alt="" width={200} height={278} sizes="200px" priority={eager} draggable={false}/></div>)}</div>;
}
