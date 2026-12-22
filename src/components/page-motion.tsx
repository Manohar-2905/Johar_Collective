"use client";
import { useEffect } from "react";
export function PageMotion(){useEffect(()=>{
 const reduced=matchMedia("(prefers-reduced-motion: reduce)");
 if(reduced.matches)return;
 const nodes=document.querySelectorAll<HTMLElement>(".inner-page [data-reveal], .inner-page .portrait-card, .inner-page .service-row, .inner-page .directory-card, .inner-page .profile-about, .inner-page .story-copy, .inner-page .service-detail, .studio-footer .footer-word");
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}}),{threshold:.08});
 nodes.forEach(el=>{el.classList.add("page-reveal");observer.observe(el);});
 const change=()=>{if(reduced.matches){nodes.forEach(el=>el.classList.remove("page-reveal"));observer.disconnect();}};
 reduced.addEventListener("change",change);
 return()=>{observer.disconnect();reduced.removeEventListener("change",change);nodes.forEach(el=>el.classList.remove("page-reveal"));};
},[]);return null;}
