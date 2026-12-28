import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRightIcon } from "./Icons";

const links = [
  ["work", "Campaigns"],
  ["services", "Services"],
  ["about", "Process"],
  ["creators", "Creators"],
] as const;

export function SiteHeader({ onStartCampaign }: { onStartCampaign: () => void }) {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    let frame = 0;
    function update() {
      const line = window.innerHeight * 0.4;
      const section = sections.find(element => {
        const bounds = element.getBoundingClientRect();
        return bounds.top <= line && bounds.bottom > line;
      });
      setActive(section?.id ?? "");
      frame = 0;
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="site-nav"
      onKeyDown={event => {
        if (open && event.key === "Escape") {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="nav-inner">
        <a href="#top" className="nav-brand" aria-label="Johar Collective home" onClick={() => setOpen(false)}>
          <Image src="/johar-wordmark.png" alt="Johar Collective" width={1855} height={848} priority unoptimized />
        </a>
        <button type="button" className="menu-trigger" ref={menuButton}
          aria-expanded={open} aria-controls="nav-links" aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
        <nav id="nav-links" aria-label="Main navigation" data-open={open}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="nav-link"
              onClick={() => setOpen(false)} aria-current={active === id ? "location" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="button nav-contact" onClick={() => {
          setOpen(false);
          onStartCampaign();
        }}>
          Contact <ArrowUpRightIcon className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}
