"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Play, X, Camera, Film, ArrowLeft, ArrowRight } from "lucide-react";
import { creatorReels, galleryMoments, type CreatorReel, type GalleryMoment } from "@/lib/content";

export function ReelShowcase() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState<CreatorReel | null>(null);
  const [failed, setFailed] = useState(false);
  function open(reel: CreatorReel) {
    setFailed(false); setActive(reel); dialog.current?.showModal();
  }
  function close() { video.current?.pause(); dialog.current?.close(); setActive(null); }
  return <section id="reels" className="reels-section"><div className="wrap section">
    <div className="section-heading"><div><p className="section-label">The collective, in motion</p><h2>Less scripted.<br/><span>More scroll-stopping.</span></h2></div><div><p>Fresh perspectives, familiar places, and a whole lot of personality. A space for our creators to do their thing.</p><a data-route-transition href="#contact" className="text-link">Put your brand in the frame <ArrowUpRight size={18}/></a></div></div>
    <div className="reel-grid">{creatorReels.map((reel, index) => <article className="reel-card" key={reel.id}>
      <div className="reel-screen"><Image src={reel.poster} alt={`Sample portrait for ${reel.category.toLowerCase()} reels`} fill sizes="(max-width: 640px) 78vw, 30vw"/>
        <div className="reel-top"><span><Film size={14}/> Creator reels</span><span>0{index + 1}</span></div>
        <button className="reel-play" disabled={!reel.src} aria-label={reel.src ? `Play ${reel.title}` : `${reel.category} reel coming soon`} onClick={() => open(reel)}>{reel.src ? <Play size={26} fill="currentColor"/> : <Film size={26}/>}</button>
        <div className="reel-bottom"><span>{reel.category}</span><h3>{reel.title}</h3><p>{reel.src ? "Watch the reel" : "Reel coming soon"}</p></div>
      </div>
    </article>)}</div><div className="reels-note"><span><ArrowDown size={15}/> Real voices belong here.</span><p>Sample covers. Approved creator videos will appear here soon.</p></div>
    <dialog ref={dialog} className="reel-dialog" aria-labelledby="reel-title" onCancel={close} onClose={() => { video.current?.pause(); setActive(null); }} onClick={e => { if(e.target === e.currentTarget) close(); }}>
      <button className="close-dialog" onClick={close} aria-label="Close video"><X/></button>
      {active && <><h3 id="reel-title">{active.title}</h3>{failed ? <div className="video-error" role="alert"><p>This video could not be loaded.</p><button className="button gold-button" onClick={() => setFailed(false)}>Try again</button></div> : <video ref={video} key={active.id} src={active.src || undefined} poster={active.poster} controls playsInline preload="none" onError={() => setFailed(true)}>{active.captions && <track kind="captions" src={active.captions} srcLang="en" label="English" default/>}Your browser cannot play this video.</video>}{active.transcript && <details className="video-transcript"><summary>Read transcript</summary><p>{active.transcript}</p></details>}</>}
    </dialog>
  </div></section>;
}

export function MomentsGallery() {
  const filters = ["All moments", "Events", "Behind the scenes"] as const;
  const [filter, setFilter] = useState<(typeof filters)[number]>("All moments");
  const [active, setActive] = useState<GalleryMoment | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = galleryMoments.filter(item => filter === "All moments" || item.category === filter);
  const current = active ? visible.findIndex(item => item.id === active.id) : -1;
  function move(direction: number) { setActive(visible[(current + direction + visible.length) % visible.length]); }
  function open(item: GalleryMoment) { setActive(item); dialog.current?.showModal(); }
  return <section id="moments" className="moments-section section"><div className="wrap">
    <div className="section-heading"><div><p className="section-label">Out of the feed. Into the room.</p><h2>We make moments.<br/>Not just content.</h2></div><p>The gatherings, the backstage energy, the things worth celebrating. This is where our collective comes together.</p></div>
    <div className="gallery-toolbar"><div className="gallery-filters" role="group" aria-label="Filter event photos">{filters.map(item => <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div><span className="gallery-count" aria-live="polite">{visible.length} photos</span></div>
    <div className="moments-grid" key={filter}>{visible.map((item,index) => <button className={`moment-card moment-${index}`} key={item.id} onClick={() => open(item)} aria-label={`View ${item.title}`}>
      <div className="moment-photo"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 90vw, (max-width: 1000px) 48vw, 55vw"/>{item.sample && <span className="sample-tag">Sample photo</span>}<span className="moment-expand"><ArrowUpRight size={25}/></span></div><div className="moment-caption"><h3>{item.title}</h3><span>{item.category}</span></div>
    </button>)}</div>
    <p className="gallery-disclosure">A visual moodboard for now. These are sample images, not photographs of Johar Collective events.</p>
    <div className="milestone-band"><div className="milestone-intro"><Camera size={28}/><h3>A collective.<br/>Already taking shape.</h3><p>Our story so far</p></div><div className="milestone"><strong>300<span>+</span></strong><p>Creators in our network</p></div><div className="milestone"><strong>03</strong><p>Exclusive creators</p></div><a data-route-transition href="#contact" className="milestone-next"><span>Be part of<br/>what comes next.</span><ArrowUpRight size={32}/></a></div>
    <dialog ref={dialog} className="gallery-dialog" aria-labelledby="moment-title" onClick={e => {if(e.target === e.currentTarget) dialog.current?.close();}} onKeyDown={e => { if(e.key === "ArrowRight"){e.preventDefault();move(1);}if(e.key === "ArrowLeft"){e.preventDefault();move(-1);} }}>
      <button className="close-dialog" onClick={() => dialog.current?.close()} aria-label="Close event photo"><X/></button>
      {active && <><div className="gallery-full-image"><Image src={active.image} alt={active.alt} fill sizes="90vw"/></div><div className="gallery-dialog-footer"><div><h3 id="moment-title">{active.title}</h3><p>{active.sample ? "Sample photography - not a Johar Collective event" : active.category}</p></div><div className="gallery-arrows"><button onClick={() => move(-1)} aria-label="Previous photo"><ArrowLeft size={20}/></button><button onClick={() => move(1)} aria-label="Next photo"><ArrowRight size={20}/></button></div></div></>}
    </dialog>
  </div></section>;
}
