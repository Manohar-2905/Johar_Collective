import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true});
try{const page=await browser.newPage();await page.goto('http://localhost:3000',{waitUntil:'domcontentloaded'});const skip=page.getByRole('button',{name:'Skip intro',exact:true});await skip.waitFor({state:'visible'});await skip.focus();await skip.waitFor({state:'hidden'});assert.equal(await page.locator('.skip-link').evaluate(e=>e===document.activeElement),true);console.log('PASS: natural intro completion restores keyboard focus.');}finally{await browser.close();}
