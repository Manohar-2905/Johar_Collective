import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

const steps = [
  ["Set your campaign goal", "Tell us about your product, budget and launch date. We’ll agree on what to track, whether that’s views, store visits or sign-ups."],
  ["Choose your creators", "Compare audience locations, languages and sample posts. You choose who represents your brand."],
  ["Approve the content", "We brief the creators and coordinate filming. You review each draft, check the product details and approve the posting schedule."],
  ["See what worked", "We compare reach, saves and comments across posts. If you use trackable links or offer codes, we can also review clicks and redemptions."],
];

export function ProcessSection() {
  const section = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!motion.matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(section.current!);
    update();
    motion.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  function advance(delta: number) {
    setIndex(i => (i + delta + steps.length) % steps.length);
  }

  function changeStep(delta: number) {
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      advance(delta);
      return;
    }
    document.startViewTransition(() => flushSync(() => advance(delta)));
  }

  return (
    <section ref={section} id="about" className="process editorial-grid" aria-label="Campaign process">
      <div>
        <h2 className="eyebrow">Campaign process</h2>
        <div className="step-controls">
          <button type="button" aria-label="Previous step" onClick={() => changeStep(-1)}>←</button>
          <button type="button" aria-label={playing ? "Pause steps" : "Play steps"} onClick={() => setPlaying(!playing)}>
            {playing ? "Ⅱ" : "▶"}
          </button>
          <button type="button" aria-label="Next step" onClick={() => changeStep(1)}>→</button>
        </div>
      </div>
      <div className="step-copy" key={index} aria-live={playing ? "off" : "polite"}>
        <span className="eyebrow">0{index + 1} / 04</span>
        <h3>{steps[index][0]}</h3>
        <p>{steps[index][1]}</p>
        <div className="step-meter">
          <span onAnimationEnd={() => { if (playing) advance(1); }}
            style={{ animationPlayState: playing && visible ? "running" : "paused" }} />
        </div>
      </div>
    </section>
  );
}
