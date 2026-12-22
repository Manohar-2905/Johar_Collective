import {chromium} from '@playwright/test';
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
await page.addInitScript(()=>sessionStorage.setItem('johar-intro','seen'));
try{
 await page.goto('http://localhost:3000',{waitUntil:'networkidle'});await page.waitForFunction(()=>document.documentElement.dataset.motionReady==='true');await page.evaluate(()=>document.fonts.ready);
 await page.locator('.deck-section').evaluate(e=>window.scrollTo({top:e.getBoundingClientRect().top+scrollY-100,behavior:'instant'}));await page.waitForTimeout(3500);
 console.log(await page.locator('.deck-card').evaluateAll(es=>es.map(e=>({opacity:getComputedStyle(e).opacity,transform:getComputedStyle(e).transform,rect:JSON.stringify(e.getBoundingClientRect())}))));
 await page.screenshot({path:'artifacts/sonder/deck-check.png'});
 await page.locator('.creator-scene').first().evaluate(e=>window.scrollTo({top:e.getBoundingClientRect().top+scrollY-80,behavior:'instant'}));await page.waitForTimeout(1400);await page.screenshot({path:'artifacts/sonder/creator.png'});
 await page.locator('.values-section').evaluate(e=>window.scrollTo({top:e.getBoundingClientRect().top+scrollY+400,behavior:'instant'}));await page.waitForTimeout(300);await page.screenshot({path:'artifacts/sonder/values.png'});
}finally{await browser.close();}
