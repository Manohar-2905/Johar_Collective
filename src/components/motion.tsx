"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, CustomEase);

export function MotionStudio() {
  useEffect(() => {
    CustomEase.create("ink", "M0,0 C0.22,0.85 0.3,1 1,1");
    CustomEase.create("sonder", "M0,0 C0.625,0.05 0,1 1,1");
    CustomEase.create("exit", "M0,0 C0.5,0 0.75,0 1,1");
    const media = gsap.matchMedia();
    let disposed = false;
    media.add({ all:"all", reduce:"(prefers-reduced-motion: reduce)", desktop:"(min-width: 992px)", fine:"(hover: hover) and (pointer: fine)" }, context => {
      const {reduce,desktop,fine}=context.conditions!;
      const curtain=document.querySelector<HTMLElement>(".intro-curtain");
      document.documentElement.dataset.motionReady="true";
      if(reduce){gsap.set(curtain,{display:"none"});return;}
      let lenis: Lenis | undefined;
      const tick=(time:number)=>lenis?.raf(time*1000);
      if(desktop&&fine){
        lenis=new Lenis({lerp:.1,wheelMultiplier:.8,syncTouch:false,anchors:{offset:-90},prevent:node=>!!node.closest("dialog, [data-lenis-prevent], .mobile-dock")});
        lenis.on("scroll",ScrollTrigger.update);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);
      }
      let seen=false;try{seen=sessionStorage.getItem("johar-intro")==="seen";}catch{}
      let intro:gsap.core.Timeline|undefined;
      const finishIntro=()=>{
        try{sessionStorage.setItem("johar-intro","seen");}catch{}
        const hadFocus=!!curtain?.contains(document.activeElement);
        gsap.set(curtain,{display:"none"});
        if(hadFocus)document.querySelector<HTMLElement>(".skip-link")?.focus({preventScroll:true});
      };
      const skip=()=>{intro?.progress(1);finishIntro();};
      const introFocus=(event:FocusEvent)=>{if(curtain&&getComputedStyle(curtain).display!=="none"&&!curtain.contains(event.target as Node))skip();};
      const introEscape=(event:KeyboardEvent)=>{if(event.key==="Escape")skip();};
      document.addEventListener("focusin",introFocus);document.addEventListener("keydown",introEscape);
      window.addEventListener("johar:skip-intro",skip);
      const safety=window.setTimeout(skip,3600);
      if(!seen&&scrollY<50&&curtain){
        gsap.set(curtain,{display:"flex",yPercent:0});
        intro=gsap.timeline({onComplete:()=>{finishIntro();}});
        intro.fromTo(".intro-card",{scale:.5,y:40,rotation:0},{scale:1,y:0,rotation:i=>(i-1)*8,stagger:-.06,duration:0.845,ease:"sonder"})
          .to(".intro-card",{x:i=>(i-1)*innerWidth*.5,y:innerHeight*.7,rotation:i=>(i-1)*32,duration:0.845,ease:"exit"},.715)
          .to(curtain,{yPercent:100,duration:1.3,ease:"sonder"},1.105)
          .from(".hero-center",{scale:1.08,yPercent:-10,duration:1.3,ease:"sonder"},1.105);
      }else{gsap.set(curtain,{display:"none"});}
      gsap.utils.toArray<HTMLElement>("[data-reveal], .section-heading, .editorial-heading>p, .ethos-photo, .reel-card, .contact-grid").forEach(el=>gsap.from(el,{y:desktop?45:24,opacity:0,duration:1.3,ease:"sonder",scrollTrigger:{trigger:el,start:"top 92%",once:true}}));
      if(desktop){
        const words=gsap.utils.toArray<HTMLElement>(".value-word");
        const wheel=(progress:number)=>words.forEach((word,i)=>{const delta=i-progress*(words.length-1);gsap.set(word,{y:delta*112-50,x:Math.abs(delta)*Math.abs(delta)*12,rotation:delta*3,scale:Math.max(.72,1-Math.abs(delta)*.09),opacity:Math.max(.15,1-Math.abs(delta)*.6)});});
        wheel(0);
        ScrollTrigger.create({trigger:".values-section",start:"top top+=80",end:"bottom bottom",onUpdate:self=>wheel(self.progress)});
        const panels=gsap.utils.toArray<HTMLElement>(".creator-scene");
        panels.slice(1).forEach((panel,index)=>gsap.to(panels[index].querySelector(".creator-scene-inner"),{scale:.92,yPercent:15,opacity:.45,ease:"none",scrollTrigger:{trigger:panel,start:"top bottom",end:"top 88px",scrub:true}}));
        gsap.to(".ethos-photo:first-child img",{yPercent:10,ease:"none",scrollTrigger:{trigger:".ethos-photos",start:"top bottom",end:"bottom top",scrub:true}});
      }
      gsap.utils.toArray<HTMLElement>(".creator-scene").forEach(panel=>{
        gsap.from(panel.querySelector(".creator-display"),{y:50,opacity:0,duration:1.43,ease:"sonder",scrollTrigger:{trigger:panel,start:"top 75%",once:true}});
        gsap.from(panel.querySelector(".stack-portrait"),{y:50,opacity:0,duration:1.43,ease:"sonder",scrollTrigger:{trigger:panel,start:"top 70%",once:true}});
      });
      if(desktop){
        gsap.from(".portrait-card",{y:120,opacity:0,rotation:0,duration:1.43,stagger:.12,ease:"sonder",scrollTrigger:{trigger:".portrait-fan-section",start:"top 70%",once:true}});
        gsap.from(".values-ornaments>svg",{scale:.5,opacity:0,rotation:45,duration:1.69,stagger:.12,ease:"sonder",scrollTrigger:{trigger:".values-section",start:"top 65%",once:true}});
      }
      if(!fine)gsap.utils.toArray<HTMLElement>(".service-row").forEach(row=>ScrollTrigger.create({trigger:row,start:"top 60%",end:"bottom 40%",toggleClass:"is-current"}));
      const cards=gsap.utils.toArray<HTMLElement>(".deck-card");
      if(desktop){
        const deal=gsap.timeline({scrollTrigger:{trigger:".deck-section",start:"top 55%",once:true}});
        deal.from(cards,{x:i=>(i%2?1:-1)*innerWidth*.65,y:100,rotation:i=>(i%2?1:-1)*22,opacity:0,duration:1.3,ease:"sonder",stagger:.08})
          .to(cards,{rotation:i=>(i-2)*5,y:i=>Math.abs(i-2)*18,duration:1.3,ease:"sonder",stagger:.04},.845);
      }else{gsap.from(cards,{y:25,opacity:0,duration:0.91,stagger:.06,ease:"ink",scrollTrigger:{trigger:".collective-deck",start:"top 90%",once:true}});}
      gsap.fromTo(".statement-word",{opacity:.24},{opacity:1,stagger:.07,ease:"none",scrollTrigger:{trigger:".statement-text",start:"top 82%",end:"bottom 50%",scrub:true}});
      gsap.from(".footer-word>span>span",{yPercent:105,duration:1.56,stagger:.08,ease:"sonder",scrollTrigger:{trigger:".studio-footer",start:"top 90%",once:true}});
      const header=document.querySelector<HTMLElement>(".studio-header");
      const footer=document.querySelector<HTMLElement>(".studio-footer");
      const contact=document.querySelector<HTMLElement>("#contact");
      const headerObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.target===contact)document.body.classList.toggle("at-contact",entry.isIntersecting);});},{threshold:.15});
      if(contact)headerObserver.observe(contact);
      if(header&&footer)gsap.from(".footer-inner",{y:desktop?-100:0,ease:"none",scrollTrigger:{trigger:footer,start:"top bottom",end:"bottom bottom",scrub:true}});
      document.fonts.ready.then(()=>{if(!disposed)ScrollTrigger.refresh();});
      return()=>{
        clearTimeout(safety);intro?.kill();
        window.removeEventListener("johar:skip-intro",skip);
        document.removeEventListener("focusin",introFocus);document.removeEventListener("keydown",introEscape);
        gsap.ticker.remove(tick);lenis?.destroy();headerObserver.disconnect();document.body.classList.remove("at-contact");
        gsap.set(curtain,{display:"none"});
      };
    });
    return()=>{disposed=true;media.revert();delete document.documentElement.dataset.motionReady;};
  },[]);
  return null;
}
