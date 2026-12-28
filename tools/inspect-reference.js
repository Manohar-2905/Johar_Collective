// Run as a DevTools Snippet in the public reference page.
(async () => {
  if (location.hostname.replace(/^www\./, "") !== "nirvanacanada.com") {
    throw new Error("Open the Nirvana Canada page to inspect first.");
  }

  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  const properties = [
    "display", "position", "top", "gap", "padding", "font-family", "font-size",
    "font-weight", "line-height", "letter-spacing", "color", "background-color",
    "border-radius", "opacity", "transform", "clip-path", "transition",
    "animation", "animation-timeline", "scroll-snap-type", "overflow-x"
  ];
  function sample(el) {
    const css = getComputedStyle(el);
    const box = el.getBoundingClientRect();
    return {
      tag: el.localName, id: el.id, classes: el.getAttribute("class"),
      label: (el.getAttribute("aria-label") || el.innerText || "").trim().slice(0, 70),
      box: [box.x, box.y, box.width, box.height].map(Math.round),
      style: Object.fromEntries(properties.map(key => [key, css.getPropertyValue(key)]))
    };
  }

  const report = {
    page: location.href, viewport: [innerWidth, innerHeight],
    reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
    stylesheets: [], states: [], scroll: [], hover: []
  };
  function inspectRules(rules, conditions = []) {
    for (const rule of rules) {
      if (rule.selectorText && /:(hover|focus-visible)/.test(rule.selectorText)) {
        report.states.push({ selector: rule.selectorText, conditions,
          declarations: Object.fromEntries(properties.filter(p => rule.style.getPropertyValue(p))
            .map(p => [p, rule.style.getPropertyValue(p)])) });
      }
      if (rule.cssRules) inspectRules(rule.cssRules, [...conditions, rule.conditionText || rule.name || "group"]);
    }
  }
  for (const sheet of document.styleSheets) {
    const record = { url: sheet.href || "inline", readable: false };
    report.stylesheets.push(record);
    try { inspectRules(sheet.cssRules); record.readable = true; } catch { /* Browser origin restrictions. */ }
  }

  function hover(event) {
    const el = event.target.closest?.("a,button,article,figure");
    if (!el) return;
    [0, 120, 400].forEach(delay => setTimeout(() => {
      if (el.matches(":hover")) report.hover.push({ delay, element: sample(el),
        children: Array.from(el.children).slice(0, 3).map(sample) });
    }, delay));
  }
  window.addEventListener("pointerover", hover);
  const original = scrollY;
  const finish = () => {
    window.removeEventListener("pointerover", hover);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: "application/json" }));
    link.download = "nirvana-style-report.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 2000);
  };
  try {
    for (let y = 0, step = 0; step < 100; step++, y += Math.max(240, Math.floor(innerHeight * 0.8))) {
      scrollTo({ top: y, behavior: "instant" });
      await pause(350);
      const elements = [...document.querySelectorAll("header,nav,h1,h2,h3,main img,section img,button,figure")];
      report.scroll.push({ y: scrollY, elements: elements.filter(el => {
        const b = el.getBoundingClientRect();
        return b.height && b.width && b.bottom > 0 && b.top < innerHeight;
      }).map(sample), animations: document.getAnimations().slice(0, 40).map(a => ({
        name: a.animationName || a.transitionProperty || a.id, timing: a.effect?.getTiming()
      })) });
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) break;
    }
    scrollTo({ top: original, behavior: "instant" });
    console.info("Hover over the navigation and a work card. The JSON downloads in 15 seconds.");
    await pause(15000);
  } finally { finish(); }
})();
