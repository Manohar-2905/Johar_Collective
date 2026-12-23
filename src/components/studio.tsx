"use client";

import { useEffect, useRef, useState } from "react";
import { DrawnNavLink } from "./drawn-nav-link";
import { sections as links } from "@/lib/navigation";
import { JharkhandMotif } from "./jharkhand-pattern";
import { contactInfo } from "@/lib/content";
import { ArrowUpRight, Plus, X, Camera, Sparkles, Users, Mic, Leaf } from "lucide-react";

export function StudioNavigation() {
  const [active, setActive] = useState<string>("#home");
  const current = (href:string) => active === href;
  useEffect(() => {
    const targets = links.map(([,href]) => document.querySelector(href));
    function update() {
      const index = targets.findLastIndex(el => el && el.getBoundingClientRect().top <= window.innerHeight * .35);
      setActive(links[Math.max(0,index)][1]);
    }
    update();
    window.addEventListener("scroll", update, { passive:true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function key(event: KeyboardEvent) { if(event.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); } }
    document.addEventListener("keydown",key); return () => document.removeEventListener("keydown",key);
  },[open]);
  return <><header className="studio-header"><nav aria-label="Main navigation">{links.slice(0,3).map(([label,href])=><DrawnNavLink href={href} label={label} current={current(href)} key={href}/>)}</nav><a data-route-transition className="studio-logo" href="#home" aria-label="Johar Collective home">JOHAR<span>COLLECTIVE</span></a><nav aria-label="More navigation">{links.slice(3).map(([label,href])=><DrawnNavLink href={href} label={label} current={current(href)} key={href}/>)}</nav></header>
  <div className={`mobile-dock ${open ? "is-open" : ""}`}><div className="dock-top"><a data-route-transition href="#contact" onClick={()=>setOpen(false)}>Let's collaborate <ArrowUpRight size={16}/></a><button ref={toggle} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close navigation" : "Open navigation"} onClick={()=>setOpen(!open)}>{open ? <X size={20}/> : <Plus size={20}/>}</button></div>{open && <nav id="mobile-navigation" aria-label="Mobile navigation">{links.map(([label,href],index)=><a style={{animationDelay:`${index*35}ms`}} data-route-transition href={href} key={href} aria-current={current(href)?"location":undefined} onClick={()=>setOpen(false)}><span>{label}</span><ArrowUpRight size={18}/></a>)}</nav>}</div>
  <a data-route-transition href="#contact" className="floating-cta" hidden={current("#contact")}><span/>Start a conversation<span/></a>
  <a href={contactInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="whatsapp-fab" aria-label={`Chat on WhatsApp (${contactInfo.phoneDisplay})`} title={`WhatsApp: ${contactInfo.phoneDisplay}`}>
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.25.7-1.44 1.34-2.01 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.64-3.06-1.32-5.06-4.41-5.21-4.61-.15-.2-1.24-1.65-1.24-3.15s.78-2.24 1.06-2.54c.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.61.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.46.53-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.41-.25.69-.15.28.1 1.78.84 2.09.99.3.15.51.23.58.35.08.13.08.73-.17 1.43z"/></svg>
  </a></>;
}

const principles = [
 { title:"Local roots", detail:"A network of 300+ creators, connected by a shared understanding of Jharkhand.", icon:Leaf },
 { title:"Your story", detail:"Creator-led reels and brand promotions shaped around what makes your business worth knowing.", icon:Camera },
 { title:"Real people", detail:"Three exclusive creators, with individual voices and their own ways of seeing the world.", icon:Users },
 { title:"Shared moments", detail:"Events and brand experiences that bring people together, in the room and on the feed.", icon:Sparkles },
 { title:"A wider voice", detail:"Press coordination and publication outreach to give your brand story another place to live.", icon:Mic },
];
export function CollectiveDeck() {
 const [flipped,setFlipped]=useState<number[]>([]);
 return <section className="deck-section" aria-labelledby="deck-title"><div className="section-caption">A few things we believe in</div><h2 id="deck-title">Different voices.<br/><em>One collective.</em></h2><p className="deck-instruction">Turn a card. Get to know us.</p><div className="collective-deck">{principles.map((item,index)=>{const Icon=item.icon;const active=flipped.includes(index);return <button className="deck-card" key={item.title} aria-pressed={active} aria-describedby={active ? `principle-${index}` : undefined} aria-label={`${active ? "Hide" : "Read"} ${item.title}`} onClick={()=>setFlipped(active?flipped.filter(i=>i!==index):[...flipped,index])}><span className={`deck-turn ${active?"is-flipped":""}`}><span className="deck-face" aria-hidden={active}><span className="deck-index">{["I","II","III","IV","V"][index]}</span><Icon className="deck-symbol" strokeWidth={.7}/><span className="deck-title">{item.title}</span><span className="deck-brand">Johar Collective</span></span><span className="deck-reverse" aria-hidden={!active}><Icon size={30} strokeWidth={1}/><span className="deck-title">{item.title}</span><span className="deck-description" id={`principle-${index}`}>{item.detail}</span><span className="deck-hint">Turn back</span></span></span></button>})}</div></section>;
}

export function IndiaClock() {
 const [time,setTime]=useState<string | null>(null);
 useEffect(()=>{const update=()=>setTime(new Intl.DateTimeFormat("en-IN",{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:"Asia/Kolkata"}).format(new Date()));update();const timer=setInterval(update,30000);return()=>clearInterval(timer);},[]);
 return <span className="india-clock">Jharkhand, India <span aria-hidden="true">/</span> {time ?? "IST"}{time ? " IST" : ""}</span>;
}

export function IntroCurtain() {
 return <div className="intro-curtain"><div className="intro-card-stack" aria-hidden="true">{[1,2,3].map(n=><div className="intro-card" key={n}><JharkhandMotif kind={(["flower","leaves","harvest"] as const)[n-1]}/></div>)}</div><div className="intro-word" aria-hidden="true">JOHAR</div><button onClick={()=>window.dispatchEvent(new Event("johar:skip-intro"))}>Skip intro</button></div>;
}
