"use client";
import { useRef, useState } from "react";
const strokes=[
 {name:"wave",path:"M3 8Q17 1 31 8T59 8T87 8T117 8"},
 {name:"arch",path:"M3 13Q60 -3 117 13"},
 {name:"zigzag",path:"M3 11L22 4L41 12L60 4L79 12L98 4L117 10"},
 {name:"double-stroke",path:"M3 5Q60 10 117 4M12 13Q65 8 108 13"},
 {name:"loop",path:"M3 10C25 10 43 2 60 3C81 4 77 15 61 13C49 11 70 4 117 8"},
 {name:"swoosh",path:"M3 13C27 14 71 12 117 2"},
 {name:"scallop",path:"M3 4Q17 16 31 4Q45 16 59 4Q73 16 87 4Q102 16 117 4"},
 {name:"cross-stroke",path:"M3 12L117 3M25 3L99 13"}
];
let nextStroke=0;
export function DrawnNavLink({href,label,current}:{href:string;label:string;current:boolean}){
 const [hover,setHover]=useState(false),[variant,setVariant]=useState(0);
 const lastVariant=useRef(-1);
 const enter=()=>{let next=nextStroke++%strokes.length;if(next===lastVariant.current)next=nextStroke++%strokes.length;lastVariant.current=next;setVariant(next);setHover(true);};
 return <a href={href} data-route-transition aria-current={current?"location":undefined} className="drawn-nav-link" data-line-design={strokes[variant].name} onPointerEnter={enter} onPointerLeave={()=>setHover(false)} onFocus={event=>{if(event.currentTarget.matches(":focus-visible"))enter();}} onBlur={()=>setHover(false)}><span>{label}</span><svg className={hover?"nav-ink is-drawing":"nav-ink"} viewBox="0 0 120 16" preserveAspectRatio="none" aria-hidden="true"><path key={variant} d={strokes[variant].path} pathLength="1"/></svg></a>;
}
