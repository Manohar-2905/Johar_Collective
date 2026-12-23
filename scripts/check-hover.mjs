import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  for (const hasTouch of [false, true]) {
    const page = await browser.newPage({ viewport: { width: 1640, height: 940 }, hasTouch });
    await page.goto(process.env.BASE_URL || 'http://localhost:3000', { waitUntil: 'networkidle' });
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.hero-trail').count(), 3);
    assert.equal(await page.locator('#home .hero-trail').count(), 0);
    for (const selector of ['.milestone-band', '.contact-invitation', '.contact-sheet']) {
      const section = page.locator('.trail-section').filter({ has: page.locator(selector) });
      await section.evaluate(el => el.scrollIntoView({block:'center', behavior:'instant'}));
      const layer = section.locator('.hero-trail');
      const box = await layer.boundingBox();
      assert.equal(box.x, 0);
      assert.equal(box.width, 1640);
      const y = box.y + box.height / 2;
      for (const x of [25, 820, 1615]) {
        await page.mouse.move(x, y);
        await page.waitForFunction(({ selector, x }) => {
          const root = document.querySelector(selector).closest('.trail-section');
          return [...root.querySelectorAll('.trail-pattern')].some(el => {
            const rect = el.getBoundingClientRect();
            return Math.abs(rect.x + rect.width/2 - x) < 55 &&
              getComputedStyle(el).visibility === 'visible' && +getComputedStyle(el).opacity > .1 &&
              el.querySelector('img').naturalWidth > 0;
          });
        }, { selector, x }, { timeout: 4000 });
      }
      if (!hasTouch) {
        await page.waitForTimeout(650);
        await page.screenshot({path:'artifacts/hover-' + selector.slice(1) + '.png'});
      }
    }
    const count = () => page.locator('.trail-pattern:visible').count();
    await page.waitForTimeout(2300);
    assert.equal(await count(), 0);
    await page.mouse.move(1612, 470);
    await page.waitForTimeout(150);
    assert.ok(await count() > 0);
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.waitForTimeout(250);
    await page.locator("#contact").evaluate(el => el.scrollIntoView({block:"center", behavior:"instant"}));
    await page.mouse.move(950, 450);
    await page.waitForTimeout(100);
    assert.equal(await count(), 1);
    assert.equal(await page.locator('.trail-pattern:visible').evaluate(el => el.style.clipPath), 'none');
    await page.locator('#contact input[name=name]').click();
    assert.equal(await page.evaluate(() => document.activeElement.name), 'name');
    await page.close();
  }
  console.log('PASS desktop and hybrid hover, three full-width sections, fade, restart, reduced motion and form focus');
} finally {
  await browser.close();
}
