import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { mkdirSync,writeFileSync } from 'node:fs';
mkdirSync('artifacts/scroll',{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
await page.goto('http://localhost:3000',{waitUntil:'networkidle'});
await page.waitForFunction(()=>document.querySelector('.hero-art')?.style.getPropertyValue('--scroll-turn'));
const top=await page.locator('#reels').evaluate(e=>e.getBoundingClientRect().top+scrollY);
const samples=[];
for(const [index,offset] of [300,150,0,-150,-300,-450].entries()){
 await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),top-offset);
 await page.waitForFunction(()=>{
  const el=document.querySelector('#reels');
  const expected=Math.max(0,Math.min(1,(innerHeight-el.getBoundingClientRect().top)/(innerHeight*1.4)));
  return el.style.getPropertyValue('--scene-progress') && Math.abs(Number(el.style.getPropertyValue('--scene-progress'))-expected)<.002;
 });
 const transform=await page.locator('.reel-screen').first().evaluate(e=>getComputedStyle(e).transform);
 samples.push({offset,transform,scene:await page.locator('#reels').getAttribute('style'),scroll:await page.evaluate(()=>scrollY)});
 if(index===2){await page.locator('.reel-screen img').first().evaluate(i=>i.decode());await page.screenshot({path:'artifacts/scroll/reels-mid.png'});}
}
console.log(JSON.stringify(samples));assert.ok(new Set(samples.map(s=>s.transform)).size>2,"Scroll should produce distinct intermediate frames");
await page.emulateMedia({reducedMotion:'reduce'});
assert.equal(await page.locator('.reel-screen').first().evaluate(e=>getComputedStyle(e).transform),'none');
assert.equal(await page.locator('.scroll-statement-track').evaluate(e=>getComputedStyle(e).transform),'none');
assert.equal(await page.locator('.event-image img').evaluate(e=>getComputedStyle(e).translate),'none');
const radius=await page.locator('.reel-screen').first().evaluate(e=>getComputedStyle(e).borderRadius);assert.equal(radius,'44px');
await page.setViewportSize({width:390,height:900});
await page.locator('#reels').scrollIntoViewIfNeeded();await page.locator('.reel-screen img').first().evaluate(i=>i.decode());
await page.locator('#reels').screenshot({path:'artifacts/scroll/mobile-reels.png'});
await page.locator('#services').scrollIntoViewIfNeeded();await page.locator('#services').screenshot({path:'artifacts/scroll/mobile-services.png'});
writeFileSync('artifacts/scroll/checks.json',JSON.stringify({samples,reducedMotion:true,phoneRadius:radius},null,2));
await browser.close();console.log('PASS: scroll transforms track position; reduced motion resets effects; rounded reel frames verified.');
