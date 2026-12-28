import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function PageMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // An unreachable font host must not block rendering or the controls.
    const fonts = document.createElement("link");
    fonts.rel = "stylesheet";
    fonts.href = "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Outfit:wght@500;600;700;800&display=swap";
    fonts.onload = () => {
      void document.fonts.ready.then(() => { if (fonts.isConnected) ScrollTrigger.refresh(); });
    };
    document.head.appendChild(fonts);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      const lenis = new Lenis({ lerp: 0.09, autoRaf: false, anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const vision = document.querySelector<HTMLElement>(".vision")!;
      const intro = document.querySelector<HTMLElement>(".hero-intro")!;
      // Scrub the photo but let the type finish revealing between scroll events.
      const copy = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } })
        .to(intro, { y: -55, autoAlpha: 0, duration: .32 })
        .fromTo(vision, { autoAlpha: 0 }, { autoAlpha: 1, duration: .38 }, .2)
        .from("[data-reveal-line]", { yPercent: 105, stagger: .08, duration: .7 }, .2);
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ".hero-runway", start: "top top", end: "bottom bottom", scrub: .5 },
      }).to(".hero-frame", { clipPath: "inset(0px round 0px)", duration: .5 }, 0)
        .to(".hero-frame img", { scale: 1.12, opacity: .24, duration: 1 }, 0);
      function showVision(show: boolean) {
        intro.inert = show;
        vision.inert = !show;
        if (show) copy.play();
        else copy.reverse();
      }
      vision.inert = true;
      ScrollTrigger.create({
        trigger: ".hero-runway", start: "top -40%", end: "max",
        onEnter: () => showVision(true), onLeaveBack: () => showVision(false),
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(el => {
        gsap.from(el, {
          y: 32, autoAlpha: 0, duration: .9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });
      gsap.fromTo(".creator-banner", {
        clipPath: () => `inset(${Math.max(40, Math.min(96, innerWidth * .15))}px round 28px)`,
      }, {
        clipPath: "inset(0px round 0px)", ease: "none",
        scrollTrigger: { trigger: ".creator-banner", invalidateOnRefresh: true, start: "top 85%", end: "top 15%", scrub: .5 },
      });
      ScrollTrigger.create({
        trigger: ".work-stats", start: "top 85%", once: true,
        onEnter: () => document.querySelector(".work-stats")?.classList.add("is-visible"),
      });
      gsap.from(".wipe-title", {
        "--wipe": 1, duration: .9, ease: "power3.out",
        scrollTrigger: { trigger: ".wipe-title", start: "top 96%", once: true },
      });
      gsap.from(".site-footer h2 span span", {
        yPercent: 110, stagger: .022, duration: .65, ease: "power3.out",
        scrollTrigger: { trigger: "[data-footer-sentinel]", start: "top 30%", once: true },
      });
      return () => { intro.inert = false; vision.inert = false; };
    });
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-img-scale]", {
        scale: 1.5, ease: "none",
        scrollTrigger: { trigger: "#services", start: "top bottom", end: "top top", scrub: .5 },
      });
    });
    return () => {
      fonts.remove();
      media.revert();
    };
  }, []);
  return null;
}
