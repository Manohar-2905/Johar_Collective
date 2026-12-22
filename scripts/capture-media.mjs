import { chromium } from '@playwright/test';
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:390,height:900},reducedMotion:'reduce'});
await page.goto('http://localhost:3000',{waitUntil:'networkidle'});
await page.locator('#reels').scrollIntoViewIfNeeded();
await page.locator('.reel-screen img').first().evaluate(i=>i.decode());
await page.locator('#reels').screenshot({path:'artifacts/refresh/mobile-reels.png'});
await browser.close();
