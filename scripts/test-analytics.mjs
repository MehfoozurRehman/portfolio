import '../build.mjs';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import puppeteer from 'puppeteer-core';

const origin = 'https://mehfooz-ur-rehman.web.app';
const preview = 'https://portfolio-preview.example';
const vendor = 'https://scripts.simpleanalyticscdn.com/latest.js';
const stub = "window.__received = []; window.sa_event = (...args) => window.__received.push(args);";
const root = resolve('dist');
const types = {
  html: 'text/html; charset=utf-8', css: 'text/css', js: 'application/javascript',
  svg: 'image/svg+xml', webp: 'image/webp', avif: 'image/avif', woff2: 'font/woff2',
};
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true,
});

async function fixture(host, rules = {}) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  await page.setViewport({ width: 1200, height: 850 });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.setRequestInterception(true);
  await page.evaluateOnNewDocument(({ dnt, gpc }) => {
    Object.defineProperty(navigator, 'doNotTrack', { value: dnt || '0' });
    Object.defineProperty(navigator, 'globalPrivacyControl', { value: Boolean(gpc) });
    window.__received = null;
  }, rules);
  const requested = [];
  let release;
  const hold = rules.late ? new Promise((resolve) => { release = resolve; }) : null;
  page.on('request', async (request) => {
    const url = new URL(request.url());
    if (request.url() === vendor) {
      requested.push(request.url());
      if (rules.late) await hold;
      if (rules.blocked) return request.abort();
      return request.respond({ contentType: 'application/javascript', body: stub });
    }
    if (url.origin !== host) return request.abort();
    let path = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
    if (!path.includes('.')) path += '.html';
    const file = resolve(root, path);
    if (!file.startsWith(root + sep)) return request.abort();
    try {
      return await request.respond({ contentType: types[path.split('.').at(-1)] || 'application/octet-stream', body: await readFile(file) });
    } catch {
      return request.abort();
    }
  });
  async function go(path = '/') {
    await page.goto(host + path, { waitUntil: 'domcontentloaded' });
    // Suppress leaving this fake browser session. No test click starts an email or visits a merchant.
    await page.evaluate(() => document.addEventListener('click', (event) => {
      const a = event.target.closest?.('a[href]');
      if (a && a.origin !== location.origin) event.preventDefault();
    }));
  }
  const events = () => page.evaluate(() => window.__received);
  async function close() { await context.close(); }
  return { page, go, events, requested, release, close };
}

try {
  const home = await fixture(origin, { late: true });
  await home.go();
  await home.page.click('.greeting .primary svg');
  assert.equal(new URL(home.page.url()).hash, '#contact');
  assert.equal(await home.events(), null);
  home.release();
  await home.page.waitForFunction(() => window.__received?.length === 1);
  await home.page.click('.greeting a[href="#work"]');
  assert.equal(new URL(home.page.url()).hash, '#work');
  for (const name of ['offer_dashboard_click', 'offer_whatsapp_click', 'offer_expo_click']) {
    await home.page.click('#capabilities [data-portfolio-event="' + name + '"]');
  }
  await home.page.click('#contact [data-portfolio-event="offer_expo_click"]');
  await home.page.click('#contact .address a');
  await home.page.click('#copy');
  assert.deepEqual(await home.events(), [
    ['hero_inquiry_click'], ['hero_work_click'], ['offer_dashboard_click'],
    ['offer_whatsapp_click'], ['offer_expo_click'], ['offer_expo_click'],
    ['contact_email_click'], ['contact_copy_email_click'],
  ]);
  assert.deepEqual(home.requested, [vendor]);
  await home.close();

  for (const [path, control] of [['night-schooliee.html', '#payment'], ['night-gateway.html', '#enqueue']]) {
    const demo = await fixture(origin);
    await demo.go('/' + path);
    await demo.page.waitForFunction(() => window.__received !== null);
    await demo.page.click('.study-head a[href="#try"]');
    assert.equal(new URL(demo.page.url()).hash, '#try');
    assert.deepEqual(await demo.events(), []);
    if (control === '#payment') {
      await demo.page.focus(control);
      await demo.page.keyboard.press('ArrowRight');
      await demo.page.keyboard.press('ArrowRight');
    } else {
      await demo.page.click(control);
      await demo.page.click(control);
    }
    assert.deepEqual(await demo.events(), [['case_demo_start']]);
    await demo.close();
  }

  for (const [host, rules, expected] of [
    [preview, {}, []], [origin, { dnt: '1' }, []], [origin, { gpc: true }, []],
    [origin, { blocked: true }, [vendor]],
  ]) {
    const x = await fixture(host, rules);
    await x.go();
    await x.page.click('.greeting .primary');
    assert.equal(new URL(x.page.url()).hash, '#contact');
    assert.equal(await x.events(), null);
    assert.deepEqual(x.requested, expected);
    await x.close();
  }

  console.log('Analytics checks passed: production only, DNT/GPC, blocked loader, queued actions, no metadata, one demo start per document.');
} finally {
  await browser.close();
}
