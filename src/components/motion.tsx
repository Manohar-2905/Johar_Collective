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
        lenis=new Lenis({lerp:.1,wheelMultiplier:.8,syncTouch:false,prevent:node=>!!node.closest("dialog, [data-lenis-prevent], .mobile-dock")});
        lenis.on("scroll",ScrollTrigger.update);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);
      }
      let intro:gsap.core.Timeline|undefined;
      const finishIntro=()=>{
        const hadFocus=!!curtain?.contains(document.activeElement);
        gsap.set(curtain,{display:"none"});
        if(hadFocus)document.querySelector<HTMLElement>(".skip-link")?.focus({preventScroll:true});
      };
      const skip=()=>{intro?.progress(1);finishIntro();};
      const introFocus=(event:FocusEvent)=>{if(curtain&&getComputedStyle(curtain).display!=="none"&&!curtain.contains(event.target as Node))skip();};
      const introEscape=(event:KeyboardEvent)=>{if(event.key==="Escape")skip();};
      document.addEventListener("focusin",introFocus);document.addEventListener("keydown",introEscape);
      window.addEventListener("johar:skip-intro",skip);
      const safety=window.setTimeout(skip,6000);
      if(curtain && !location.hash){
        gsap.set(curtain,{display:"flex",yPercent:0});
        intro=gsap.timeline({onComplete:()=>{finishIntro();}});
        intro.fromTo(".intro-card",{scale:.5,y:40,rotation:0},{scale:1,y:0,rotation:i=>(i-1)*8,stagger:-.1,duration:1.4,ease:"sonder"})
          .to(".intro-card",{x:i=>(i-1)*innerWidth*.5,y:innerHeight*.7,rotation:i=>(i-1)*32,duration:1.4,ease:"exit"},1.25)
          .to(curtain,{yPercent:100,duration:2.2,ease:"sonder"},2.0)
          .from(".hero-center",{scale:1.08,yPercent:-10,duration:2.2,ease:"sonder"},2.0);
      }else{gsap.set(curtain,{display:"none"});}
      gsap.utils.toArray<HTMLElement>("[data-reveal], .section-heading, .editorial-heading>p, .reel-card, .contact-grid").forEach(el=>gsap.from(el,{y:desktop?45:24,opacity:0,duration:1.3,ease:"sonder",scrollTrigger:{trigger:el,start:"top 92%",once:true}}));
      const values = document.getElementById("values");
      // Animate the inner text independently of the wheel's scroll transforms.
      const entrance = gsap.fromTo(".value-word > span:first-child",
        { yPercent: 65, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.2, stagger: .1, ease: "sonder",
          paused: true, immediateRender: false, delay: .95 });
      // Section navigation focuses the target while the copper overlay is still opening.
      const revealValues = () => { entrance.restart(true); };
      values?.addEventListener("focus", revealValues);
      ScrollTrigger.create({
        trigger: ".values-section", start: "top 85%",
        onEnter: () => { if (document.activeElement !== values) entrance.restart(); },
      });
      // Advance the artwork and type from the same fractional scroll position.
      const words = gsap.utils.toArray<HTMLElement>(".value-word");
      const groups = gsap.utils.toArray<HTMLElement>(".value-art");
      let active = -1;
      const swapArt = (next: number) => {
        if (active === next) return;
        if (active >= 0) groups[active].dataset.phase = "exit";
        groups[next].dataset.phase = active < 0 ? "enter" : "active";
        active = next;
      };
      const wheel = { index: 0 };
      const render = () => {
        const selected = Math.round(wheel.index);
        swapArt(selected);
        words.forEach((word, i) => {
          const delta = i - wheel.index;
          const angle = delta * Math.PI / 12;
          const distance = Math.abs(delta);
          gsap.set(word, {
            yPercent: -50, y: Math.sin(angle) * (desktop ? 430 : 275),
            scaleX: 1 - .06 * Math.min(1, distance),
            scaleY: Math.cos(angle) * (1 - .06 * Math.min(1, distance)),
            opacity: Math.max(.12, 1 - distance * .65),
          });
        });
      };
      gsap.to(wheel, {
        index: words.length - 1, ease: "none", onUpdate: render,
        scrollTrigger: { trigger: ".values-section", start: desktop ? "top 80px" : "top 70px", end: "bottom bottom", scrub: .24 },
      });
      ScrollTrigger.create({trigger: ".values-section", start: "top 35%", onEnter: render});
      const panels = gsap.utils.toArray<HTMLElement>(".creator-scene");
      // Let tall cards scroll to their last link before they stick.
      const cardSizes = desktop ? null : new ResizeObserver(entries => {
        for (const { target } of entries) {
          const card = target as HTMLElement;
          card.style.setProperty("--card-height", card.offsetHeight + "px");
        }
      });
      panels.forEach((panel, index) => {
        cardSizes?.observe(panel);
        if (index > 0) {
          gsap.to(panels[index - 1].querySelector(".creator-scene-inner"), {
            scale: .92, yPercent: desktop ? 15 : 4, opacity: .45, ease: "none",
            scrollTrigger: { trigger: panel, start: "top bottom", end: desktop ? "top 88px" : "top 70px", scrub: true },
          });
        }
        gsap.from(panel.querySelector(".creator-display"),{y:desktop ? 50 : 10,opacity:0,duration:1.43,ease:"sonder",scrollTrigger:{trigger:panel,start:"top 75%",once:true}});
        gsap.from(panel.querySelector(".stack-portrait"),{y:desktop ? 50 : 10,opacity:0,duration:1.43,ease:"sonder",scrollTrigger:{trigger:panel,start:"top 70%",once:true}});
      });
      if(desktop){
        gsap.from(".portrait-card",{y:120,opacity:0,rotation:0,duration:1.43,stagger:.12,ease:"sonder",scrollTrigger:{trigger:".portrait-fan-section",start:"top 70%",once:true}});
      }
      if(!fine)gsap.utils.toArray<HTMLElement>(".service-row").forEach(row=>ScrollTrigger.create({trigger:row,start:"top 60%",end:"bottom 40%",toggleClass:"is-current"}));
      const cards=gsap.utils.toArray<HTMLElement>(".deck-card");
      if(cards.length){
        if(desktop){
          const deal=gsap.timeline({scrollTrigger:{trigger:".deck-section",start:"top 55%",once:true}});
          deal.from(cards,{x:i=>(i%2?1:-1)*innerWidth*.65,y:100,rotation:i=>(i%2?1:-1)*22,opacity:0,duration:1.3,ease:"sonder",stagger:.08})
            .to(cards,{rotation:i=>(i-2)*5,y:i=>Math.abs(i-2)*18,duration:1.3,ease:"sonder",stagger:.04},.845);
        }else{gsap.from(cards,{y:25,opacity:0,duration:0.91,stagger:.06,ease:"ink",scrollTrigger:{trigger:".collective-deck",start:"top 90%",once:true}});}
      }
      if(document.querySelector(".statement-word"))gsap.fromTo(".statement-word",{opacity:.24},{opacity:1,stagger:.07,ease:"none",scrollTrigger:{trigger:".statement-text",start:"top 82%",end:"bottom 50%",scrub:true}});
      gsap.from(".footer-word>span>span",{yPercent:105,duration:1.56,stagger:.08,ease:"sonder",scrollTrigger:{trigger:".studio-footer",start:"top 90%",once:true}});
      const header=document.querySelector<HTMLElement>(".studio-header");
      const footer=document.querySelector<HTMLElement>(".studio-footer");
      const contact=document.querySelector<HTMLElement>("#contact");
      const headerObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.target===contact)document.body.classList.toggle("at-contact",entry.isIntersecting);});},{threshold:.15});
      if(contact)headerObserver.observe(contact);
      if(header&&footer)gsap.from(".footer-inner",{y:desktop?-100:0,ease:"none",scrollTrigger:{trigger:footer,start:"top bottom",end:"bottom bottom",scrub:true}});
      document.fonts.ready.then(()=>{if(!disposed)ScrollTrigger.refresh();});
      return()=>{
        cardSizes?.disconnect();
        panels.forEach(panel => panel.style.removeProperty("--card-height"));
        groups.forEach(group => delete group.dataset.phase);
        values?.removeEventListener("focus", revealValues);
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
