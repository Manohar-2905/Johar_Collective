import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import parser from "next/dist/compiled/node-html-parser/index.js";
import postcss from "postcss";
import { chromium } from "playwright-core";

const local = process.argv.includes("--local");
const url = local ? "http://localhost:3000/" : "https://www.nirvanacanada.com/";
const out = "reference-inspection/" + (local ? "johar" : "nirvana");
const userAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36";
const save = (name, data) => writeFile(out + "/" + name, data);
const json = (name, value) => save(name, JSON.stringify(value, null, 2));
await mkdir(out, { recursive: true });

async function download(uri) {
  const response = await fetch(uri, { headers: { "User-Agent": userAgent }, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw Error("HTTP " + response.status);
  return Buffer.from(await response.arrayBuffer());
}

async function bundles() {
  const html = (await download(url)).toString();
  await save("home.html", html);
  const dom = parser.parse(html);
  const blocks = [];
  function collect(node, block) {
    if (["header", "main", "section", "footer"].includes(node.localName)) {
      block = { tag: node.localName, id: node.id, elements: [] };
      blocks.push(block);
    }
    if (block) {
      const attrs = Object.entries(node.attributes).filter(([key]) => /^(class$|style$|data-)/.test(key));
      block.elements.push({ tag: node.localName, ...Object.fromEntries(attrs) });
    }
    for (const child of node.childNodes) if (child.nodeType === 1) collect(child, block);
  }
  for (const child of dom.childNodes) if (child.nodeType === 1) collect(child);
  await json("server-sections.json", blocks);
  const queue = new Map();
  const rules = [];
  const hooks = {};
  function enqueue(path, base, type) {
    if (!path) return;
    const uri = new URL(path, base);
    if (/^https?:$/.test(uri.protocol)) queue.set(uri.href, type);
  }
  function css(text, base) {
    const sheet = postcss.parse(text);
    sheet.walkAtRules(rule => {
      if (/^(font-face|theme|keyframes)$/.test(rule.name)) rules.push(rule.toString());
      if (rule.name === "import") enqueue(rule.params.match(/(?:url\()?["']?([^"'\s)]+)/)?.[1], base, "css");
    });
    sheet.walkRules(rule => {
      if (/:root|::view-transition|:hover/.test(rule.selector)) rules.push(rule.toString());
    });
    for (const match of text.matchAll(/url\(["']?([^"')]+\.woff2(?:\?[^"')]*)?)/gi)) enqueue(match[1], base, "woff2");
  }
  function scripts(text, name) {
    hooks[name] = [...text.matchAll(/gsap|ScrollTrigger|Lenis|clipPath|data-img-scale|data-reveal-line|data-footer-sentinel|whileHover|IntersectionObserver|\b(?:scrub|lerp|threshold)\s*:/gi)]
      .slice(0, 250).map(match => text.slice(Math.max(0, match.index - 60), match.index + 120));
  }
  for (const link of dom.querySelectorAll("link")) {
    const { href, rel, as } = link.attributes;
    if (rel === "stylesheet" || as === "style") enqueue(href, url, "css");
    if (as === "font") enqueue(href, url, "woff2");
    if (as === "script") enqueue(href, url, "js");
  }
  dom.querySelectorAll("style").forEach(node => css(node.innerHTML, url));
  dom.querySelectorAll("script").forEach((node, i) => {
    if (node.attributes.src) enqueue(node.attributes.src, url, "js");
    else scripts(node.innerHTML, "inline-" + i);
  });
  const assets = [];
  for (const [uri, type] of queue) {
    const name = assets.length + "." + type;
    const asset = { uri, name };
    assets.push(asset);
    try {
      const data = await download(uri);
      await save(name, data);
      if (type === "css") css(data.toString(), uri);
      if (type === "js") scripts(data.toString(), name);
    } catch (error) { asset.error = error.cause?.code || error.message; }
  }
  await json("assets.json", assets);
  await save("rules.css", rules.join("\n"));
  await json("hooks.json", hooks);
}

async function rendered() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || (existsSync("C:/Program Files/Google/Chrome/Application/chrome.exe") ?
      "C:/Program Files/Google/Chrome/Application/chrome.exe" : undefined),
    chromiumSandbox: !local,
    args: ["--disable-gpu", "--in-process-gpu", ...(local ? ["--single-process"] : [])],
    timeout: 15000,
  });
  try {
    for (const width of [1440,390]) {
      let timer;
      const page = await Promise.race([
        browser.newPage({ userAgent, viewport: { width, height: 900 } }),
        new Promise((_, reject) => {
          timer = setTimeout(() => reject(Error("Browser context timed out")), 20000);
        }),
      ]).finally(() => clearTimeout(timer));
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 20000 });
      await page.waitForTimeout(1100);
      const frames = [];
      const hovers = [];
      const sampled = new Set();
      for (let i=0; i<100; i++) {
        await page.evaluate(y => window.scrollTo({ top:y, behavior:"instant" }), i*630);
        await page.waitForTimeout(i === 1 ? 1200 : 750);
        const state = await page.evaluate(() => {
          const nodes = [...document.querySelectorAll("h1,h2,h3,p,a,button,section,header,footer,figure")];
          const keys = ["fontFamily","fontSize","fontWeight","lineHeight","letterSpacing","color","backgroundColor","borderRadius","border","transition","transform","clipPath","opacity","position"];
          const elements = nodes.flatMap(el => {
            const box = el.getBoundingClientRect();
            if (!box.width || box.bottom < 0 || box.top > innerHeight) return [];
            const style = getComputedStyle(el);
            return [{tag:el.localName, id:el.id, label:el.innerText.slice(0,60), box:box.toJSON(),
              ...Object.fromEntries(keys.map(key=>[key,style[key]]))}];
          });
          const animations = document.getAnimations().map(a=>({
            name:a.animationName || a.transitionProperty || a.id, state:a.playState,
            timing:a.effect?.getTiming(), target:a.effect?.target?.className?.toString()
          }));
          return {y:scrollY, end: scrollY+innerHeight >= document.documentElement.scrollHeight-1, elements, animations};
        });
        frames.push(state);
        await page.screenshot({path:out+"/"+width+"-"+i+".jpg", quality:80});
        if (width === 1440) {
          const points = await page.evaluate(() => {
            const found = new Map();
            for (const el of document.querySelectorAll("a,button,figure")) {
              const r = el.getBoundingClientRect();
              const x = r.x + r.width / 2, y = r.y + r.height / 2;
              if (!el.contains(document.elementFromPoint(x, y))) continue;
              const key = [el.closest("header,section,footer")?.id, el.localName, el.className].join(" ");
              if (!found.has(key)) found.set(key, { key, x, y });
            }
            return [...found.values()];
          });
          for (const point of points) {
            if (sampled.has(point.key)) continue;
            sampled.add(point.key);
            await page.mouse.move(point.x, point.y);
            await page.waitForTimeout(80);
            const effects = await page.evaluate(() => document.getAnimations()
              .filter(a => a.transitionProperty)
              .map(a => ({ target: a.effect.target?.className?.toString(), property: a.transitionProperty,
                timing: a.effect.getTiming(), frames: a.effect.getKeyframes() })));
            hovers.push({ ...point, scrollY: state.y, effects });
            await page.mouse.move(0,0);
          }
        }
        if (state.end) break;
      }
      if (hovers.length) await json(width+"-hovers.json", hovers);
      await json(width+"-frames.json",frames);
      await json(width+"-sections.json",await page.evaluate(()=> {
        const blocks = [...document.querySelectorAll("header,main,section,footer")];
        return blocks.map(block => ({
          tag:block.localName, id:block.id, heading:block.querySelector("h1,h2")?.innerText,
          elements:[block,...block.querySelectorAll("*")].filter(el=>el.closest("header,main,section,footer")===block)
            .map(el=>({tag:el.localName,...Object.fromEntries([...el.attributes]
              .filter(a=>/^(class$|style$|data-)/.test(a.name)).map(a=>[a.name,a.value]))}))
        }));
      }));
      await save(width+"-rendered.html",await page.content());
      await page.close();
      console.log(width,frames.length,"frames");
    }
  } finally { await browser.close(); }
}
for (const step of process.argv.includes("--static") ? [bundles] : [bundles,rendered]) {
  try { await step(); }
  catch (error) {
    console.error(step.name,error.cause?.code || error.message.slice(0,320));
    process.exitCode = 1;
  }
}
