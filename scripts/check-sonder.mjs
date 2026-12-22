import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
mkdirSync('artifacts/sonder',{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
 await page.goto('http://localhost:3000',{waitUntil:'networkidle'});
 await page.waitForFunction(()=>document.documentElement.dataset.motionReady==='true');
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('.intro-curtain')).display==='none');
 await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(2400);
 await page.screenshot({path:'artifacts/sonder/hero.png'});
 await page.mouse.move(350,350);await page.mouse.move(850,420,{steps:8});await page.waitForTimeout(150);
 assert.ok(await page.locator('.trail-pattern').evaluateAll(es=>es.some(e=>Number(getComputedStyle(e).opacity)>.2)),'Pattern trail should appear');
 await page.locator('.collective-deck').scrollIntoViewIfNeeded();await page.waitForTimeout(2200);
 await page.locator('.deck-section').screenshot({path:'artifacts/sonder/deck.png'});
 await page.getByRole('button',{name:'Read Local roots',exact:true}).click();
 await page.getByRole('button',{name:'Hide Local roots',exact:true}).waitFor();
 assert.equal(await page.getByRole('button',{name:'Hide Local roots',exact:true}).getAttribute('aria-pressed'),'true');
 await page.keyboard.press('Enter');await page.getByRole('button',{name:'Read Local roots',exact:true}).waitFor();
 await page.getByRole('button',{name:'Behind the scenes',exact:true}).click();assert.equal(await page.locator('.moment-card').count(),1);
 await page.locator('.moment-card').click();await page.locator('.gallery-dialog[open]').waitFor();await page.keyboard.press('Escape');assert.equal(await page.locator('.gallery-dialog[open]').count(),0);
 await page.getByLabel('Your name').fill('Test Partner');await page.getByLabel('Brand / company').fill('Test Brand');await page.getByLabel('Email address').fill('test@example.com');
 await page.locator('select[name=service]').selectOption({label:'Influencer marketing'});await page.getByLabel('A little about your idea').fill('An event launch in Ranchi.');
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'Download my brief'}).click();await(await download).saveAs('artifacts/sonder/campaign-brief.txt');
 const viewports=[];
 for(const width of [360,390,768,1024,1440]){
  await page.setViewportSize({width,height:900});await page.goto('http://localhost:3000',{waitUntil:'networkidle'});await page.waitForFunction(()=>document.documentElement.dataset.motionReady==='true');
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);viewports.push({width,overflow});assert.equal(overflow,false,`Overflow at ${width}`);
  if(width===390){await page.screenshot({path:'artifacts/sonder/mobile.png',animations:'disabled'});await page.getByRole('button',{name:'Open navigation'}).click();await page.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:'Creators',exact:true}).click();assert.equal(await page.getByRole('button',{name:'Open navigation'}).getAttribute('aria-expanded'),'false');}
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(200);
 assert.equal(await page.locator('.intro-curtain').evaluate(e=>getComputedStyle(e).display),'none');assert.equal(await page.locator('.hero-trail').evaluate(e=>getComputedStyle(e).display),'none');
 assert.equal(await page.locator('.creator-scene').first().evaluate(e=>getComputedStyle(e).position),'relative');assert.equal(await page.evaluate(()=>document.documentElement.classList.contains('lenis')),false);
 assert.deepEqual(errors,[]);
 writeFileSync('artifacts/sonder/checks.json',JSON.stringify({viewports,errors,trail:true,keyboardCardFlip:true,mobileMenu:true,gallery:true,briefDownload:true,reducedMotion:true},null,2));
 console.log('PASS: reference redesign, image trail, card flip, menu, gallery, brief download, reduced motion, and five widths.');
}finally{await browser.close();}
