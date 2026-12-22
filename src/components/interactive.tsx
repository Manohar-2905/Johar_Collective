"use client";
import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, X, Menu, Download, Check } from "lucide-react";
import { contactInfo, creators } from "@/lib/content";

export function Navigation() {
 const [open, setOpen] = useState(false);
 return <header className="header wrap"><a className="wordmark" href="#" aria-label="Johar Collective home">johar<span>COLLECTIVE</span></a><nav aria-label="Main navigation" id="navigation" className={open ? "nav open" : "nav"}><a href="#about" onClick={() => setOpen(false)}>Our story</a><a href="#services" onClick={() => setOpen(false)}>What we do</a><a href="#creators" onClick={() => setOpen(false)}>Our creators</a><a href="#reels" onClick={() => setOpen(false)}>Reels</a><a href="#moments" onClick={() => setOpen(false)}>Moments</a><a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let’s collaborate <ArrowUpRight size={17}/></a></nav><button className="menu-toggle" aria-controls="navigation" aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></header>;
}

export function CreatorGallery() {
 const dialog = useRef<HTMLDialogElement>(null);
 const [selected, setSelected] = useState(0);
 function show(index: number) { setSelected(index); dialog.current?.showModal(); }
 const creator = creators[selected];
 return <><div className="creator-grid">{creators.map((c,i) => <button className="creator-card" key={c.name} onClick={() => show(i)} aria-label={`View ${c.name} creator slot`}><div className="creator-photo"><Image src={c.image} alt={`Sample portrait for the ${c.name.toLowerCase()} creator slot`} fill sizes="(max-width: 640px) 90vw, 30vw"/><span className="photo-label">Exclusive creator slot</span><span className="round-arrow"><ArrowUpRight size={22}/></span></div><div className="creator-name"><h3>{c.name}</h3><span>{c.category}</span></div></button>)}</div><dialog ref={dialog} className="creator-dialog" aria-labelledby="creator-dialog-title" onClick={e => { if(e.target === e.currentTarget) dialog.current?.close(); }}><button className="close-dialog" onClick={() => dialog.current?.close()} aria-label="Close creator profile"><X/></button><div className="dialog-image"><Image src={creator.image} alt="Sample creator portrait" fill sizes="480px"/></div><div className="dialog-copy"><p className="small-note">Sample profile · Portrait is illustrative</p><h2 id="creator-dialog-title">{creator.name}</h2><p>{creator.description}</p><a href="#contact" className="button dark-button" onClick={() => dialog.current?.close()}>Plan a creator campaign <ArrowUpRight size={18}/></a></div></dialog></>;
}

export function BriefBuilder() {
 const [status,setStatus] = useState("");
 const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || contactInfo.email;
 function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const brief = `JOHAR COLLECTIVE — CAMPAIGN BRIEF\n\nName: ${data.get("name")}\nBrand: ${data.get("brand")}\nEmail: ${data.get("email")}\nService: ${data.get("service")}\nCampaign details: ${data.get("message")}\n`;
  if(email) { window.location.href = `mailto:${email}?subject=${encodeURIComponent("Campaign enquiry: " + data.get("brand"))}&body=${encodeURIComponent(brief)}`; setStatus("Your email app has been opened with the brief. Send it there to complete your enquiry."); }
  else { const url = URL.createObjectURL(new Blob([brief],{type:"text/plain;charset=utf-8"})); const link=document.createElement("a"); link.href=url; link.download="johar-campaign-brief.txt"; document.body.appendChild(link); link.click(); link.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000); setStatus("Your brief is ready and downloaded. It has not been sent. Keep it to share with the Johar Collective team."); }
 }
 return <form className="brief-form" onSubmit={submit}><div className="form-row"><label>Your name<input name="name" autoComplete="name" placeholder="Full name" maxLength={100} required/></label><label>Brand / company<input name="brand" autoComplete="organization" placeholder="Your brand’s name" maxLength={120} required/></label></div><div className="form-row"><label>Email address<input type="email" name="email" autoComplete="email" placeholder="you@company.com" maxLength={254} required/></label><label>I’m interested in<select name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>Influencer marketing</option><option>Brand promotions & reels</option><option>Events & experiences</option><option>Press & publications</option><option>Joining as a creator</option></select></label></div><label>A little about your idea<textarea name="message" rows={3} placeholder="What are you planning? Tell us about your audience, city and timeline." maxLength={3000} required/></label><div className="form-bottom"><button className="button gold-button" type="submit">{email ? "Prepare enquiry" : "Download my brief"}{email ? <ArrowRight size={18}/> : <Download size={18}/>}</button><p>{email ? "Opens your email app. You review and send." : "A simple first step. Download now, share when ready."}</p></div><p role="status" className="form-status">{status && <><Check size={18}/>{status}</>}</p></form>;
}
