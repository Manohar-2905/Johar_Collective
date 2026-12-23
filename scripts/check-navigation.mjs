import {chromium} from '@playwright/test';import assert from 'node:assert/strict';import fs from 'node:fs/promises';
await fs.mkdir('artifacts/navigation',{recursive:true});const b=await chromium.launch({channel:'chrome',headless:true});
try{const p=await b.newPage({viewport:{width:1440,height:1000}});const errors=[];p.on('pageerror',e=>errors.push(e.message));
p.setDefaultTimeout(8500);const base=process.env.BASE_URL || 'http://localhost:3000';
await p.goto(base,{waitUntil:'networkidle'});const reels=p.locator('.studio-header').getByRole('link',{name:'Reels',exact:true});
await p.keyboard.press('Escape');
assert.match(await reels.evaluate(e=>getComputedStyle(e).cursor),/pointer.svg/);await reels.hover();
await p.waitForTimeout(550);
assert.equal(
await p.locator('.studio-header').getByRole('link',{name:'Home',exact:true}).locator('.nav-ink').evaluate(e=>getComputedStyle(e).opacity),'0','Home must not keep an underline');const path=await reels.locator('path').getAttribute('d');
await p.screenshot({path:'artifacts/navigation/hover.png'});
await p.mouse.move(720,180);await reels.hover();
await p.waitForTimeout(550);
assert.notEqual(await reels.locator('path').getAttribute('d'),path);await reels.click();
await p.waitForTimeout(350);
assert.equal(
await p.locator('.route-transition').evaluate(e=>getComputedStyle(e).display),'block');
await p.screenshot({path:'artifacts/navigation/j-transition.png'});
await p.waitForFunction(()=>document.querySelector('.route-transition')?.getAttribute('data-phase')==='expand' && new DOMMatrix(getComputedStyle(document.querySelector('.transition-letter')).transform).a>1);
assert.ok(
await p.locator('.transition-letter').evaluate(e=>new DOMMatrix(getComputedStyle(e).transform).a)>1,'J grows in width');
await p.screenshot({path:'artifacts/navigation/j-expanding.png'});
await p.waitForFunction(()=>document.querySelector('.route-transition')?.getAttribute('data-phase')==='label');
await p.screenshot({path:'artifacts/navigation/copper-title.png'});
assert.equal(
await p.locator('.transition-veil').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(184, 115, 85)');
assert.equal(
await p.locator('.transition-label').textContent(),'Reels');
await p.waitForURL('**/#reels');
await p.waitForFunction(()=>getComputedStyle(document.querySelector('.route-transition')).display==='none');
assert.equal(
await p.evaluate(()=>document.activeElement.id),'reels');
await p.locator('.studio-header').getByRole('link',{name:'Values',exact:true}).focus();
await p.keyboard.press('Enter');
await p.waitForURL('**/#values');
await p.waitForFunction(()=>getComputedStyle(document.querySelector('.route-transition')).display==='none');
await p.goBack();
await p.waitForURL('**/#reels');
for(const width of [360,390,768,1024,1440]){
await p.setViewportSize({width,height:900});
assert.equal(
await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'Overflow '+width);}

await p.setViewportSize({width:390,height:844});
await p.getByRole('button',{name:'Open navigation'}).click();
await p.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:'Contact',exact:true}).click();
await p.waitForURL('**/#contact');
await p.waitForFunction(()=>getComputedStyle(document.querySelector('.route-transition')).display==='none');
assert.ok(
await p.locator('#contact').evaluate(el=>Math.abs(el.getBoundingClientRect().top-85)<3));
await p.screenshot({path:'artifacts/navigation/mobile-contact.png'});
await p.emulateMedia({reducedMotion:'reduce'});
await p.getByRole('button',{name:'Open navigation'}).click();
await p.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:'Home',exact:true}).click();
await p.waitForURL(base+'/#home');
assert.equal(
await p.locator('.route-transition').evaluate(e=>getComputedStyle(e).display),'none');
assert.deepEqual(errors,[]);console.log('PASS: cursor, changing underline, J transition, keyboard navigation, back, five widths, mobile and reduced motion.');}finally{await b.close();}
