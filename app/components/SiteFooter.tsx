import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowUpRightIcon } from "./Icons";

const message = "Ready to promote your brand?";

export function SiteFooter({ onCampaign }: { onCampaign: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const media = video.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (visible && !motion.matches) void media.play().catch(() => {});
      else media.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(document.querySelector("[data-footer-sentinel]")!);
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      media.pause();
      observer.disconnect();
    };
  }, []);

  return (
    <footer className="site-footer">
      <video muted playsInline loop preload="none" ref={video} poster="/reels/outdoors.webp" src="/reels/outdoors.webm" aria-hidden="true" />
      <div className="footer-inner">
        <div>
          <h2 aria-label={message}>
            {message.split(" ").map(word => (
              <span key={word} aria-hidden="true">
                {Array.from(word, (character, index) => <span key={index}>{character}</span>)}
              </span>
            ))}
          </h2>
          <a className="button" href="#contact" onClick={onCampaign}>Plan a campaign <ArrowUpRightIcon className="size-4" /></a>
        </div>
        <div className="footer-nav">
          <a href="#top" className="nav-brand" aria-label="Johar Collective home">
            <Image src="/johar-wordmark.png" alt="Johar Collective" width={1855} height={848} unoptimized />
          </a>
          <p>Ranchi, Jharkhand</p>
          <nav aria-label="Footer navigation">
            <a href="#work">Campaigns</a><a href="#services">Services</a>
            <a href="#creators">Creators</a><a href="#about">Process</a>
          </nav>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
