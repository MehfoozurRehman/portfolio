import './build.mjs';
import { story } from './src/life.mjs';

import { projects } from './src/content.mjs';
import { existsSync, readdirSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true,
});
const page = await browser.newPage(),
  errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('requestfailed', (r) => {
  if (!r.failure().errorText.includes('ABORTED')) errors.push(r.url());
});
const url = (id) => pathToFileURL('dist/' + id + '.html').href;
const motion = (on) =>
  page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: on ? 'no-preference' : 'reduce' }]);
async function go(id) {
  await page.goto(url(id));
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (const image of document.images) image.loading = 'eager';
    await Promise.all([...document.images].map((i) => i.decode()));
  });
  const local = await page.evaluate(() =>
    [...document.querySelectorAll('[href],[src]')]
      .map((el) => el.getAttribute('href') || el.getAttribute('src'))
      .filter((h) => !h.includes(':')),
  );
  for (const path of local) {
    if (path.startsWith('#')) assert(await page.$(path), id + ' ' + path);
    else assert(existsSync('dist/' + path.split('#')[0]), path);
  }
}
async function size(width, id, height = 844) {
  await page.setViewport({ width, height });
  const w = await page.evaluate(() => document.documentElement.scrollWidth);
  if (w > width + 1) errors.push({ id, width, w });
}
async function key(selector, press, read, expected) {
  await page.focus(selector);
  await page.keyboard.press(press);
  assert.equal(await page.$eval(read, (e) => e.textContent), expected);
}
try {
  await motion(false);
  {
    const id = 'night';
    mkdirSync('shots', { recursive: true });
    console.log('Testing', id);
    await page.setViewport({ width: 1440, height: 900 });
    await go(id);
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0, 'Reduced motion on load');
    assert.equal(await page.$('.accents.waiting'), null, 'Static illustrations never wait for a scroll');
    assert.equal((await page.$$('main>section')).length, 11);
    assert.deepEqual(
      await page.$$eval('#capabilities li a', (links) => links.map((a) => a.getAttribute('href'))),
      [
        'night-leadprofit.html',
        'https://contra.com/s/LbvrFEWs-nextjs-dashboard-for-your-existing-data',
        'https://apps.apple.com/sa/app/schooliee/id6761752126',
        'https://contra.com/s/cOWsW7Ze-expo-release-blocker-fix?r=mehfoozurrehman',
        'night-gateway.html',
        'https://contra.com/s/gE2UWbbm-whats-app-notifications-and-api-automation',
        '#next',
      ],
    );
    const contactLink = await page.$eval('#contact .address a', (el) => ({
      href: el.getAttribute('href'),
      email: el.textContent,
    }));
    assert.equal(contactLink.href, 'mailto:' + contactLink.email + '?subject=Portfolio%20project%20inquiry');
    assert.match(await page.$eval('#contact .project-inquiry', (el) => el.textContent), /what done looks like.*when you need it/);
    assert.equal(
      await page.$eval('#contact .contact-example a', (el) => el.getAttribute('href')),
      'https://contra.com/s/cOWsW7Ze-expo-release-blocker-fix?r=mehfoozurrehman',
    );
    for (const width of [1440, 390]) {
      await page.setViewport({ width, height: 900 });
      await go('index');
      const portrait = await page.$eval('.portrait', (el) => ({
      currentSrc: el.currentSrc,
      priority: el.fetchPriority,
      height: el.getBoundingClientRect().height,
      loaded: el.complete && el.naturalWidth > 0,
    }));
    assert.match(portrait.currentSrc, /portrait-pencil-768[.]avif$/);
    assert.equal(portrait.priority, 'high');
    assert(portrait.loaded && portrait.height > 0);
    const allCandidates = await page.$$eval('picture source', (sources) =>
      sources.flatMap((source) => source.srcset.split(',').map((item) => item.trim().split(' ')[0])),
    );
    assert(allCandidates.every((file) => existsSync('dist/' + file)));
    await page.click('.greeting a.primary[href="#contact"]');
    assert.equal(new URL(page.url()).hash, '#contact');
    await go('index');
    await page.click('.greeting a[href="#work"]');
    assert.equal(new URL(page.url()).hash, '#work');
      const offers = await page.$$eval('#capabilities .capability-offer', (links) =>
        links.map((a) => ({ height: a.offsetHeight, href: a.getAttribute('href'), proof: a.previousElementSibling?.getAttribute('href') })),
      );
      assert.deepEqual(offers.map((offer) => offer.proof), [
        'night-leadprofit.html',
        'https://apps.apple.com/sa/app/schooliee/id6761752126',
        'night-gateway.html',
      ]);
      assert(offers.every((offer) => offer.height >= 44 && offer.href.startsWith('https://contra.com/s/')));
      await size(width, 'index');
    }
    await page.setViewport({ width: 1440, height: 900 });
    await go(id);
    await page.click('.greeting a[href="#work"]');
    assert.equal(new URL(page.url()).hash, '#work');
    await page.click('#capabilities a[href="night-gateway.html"]');
    assert.match(new URL(page.url()).pathname, /night-gateway[.]html$/);
    assert.equal(await page.$eval('.study-head img', (el) => el.fetchPriority), 'high');
    await go(id);
    assert.equal(await page.$eval('h1', (e) => e.textContent), 'Mehfooz-ur-Rehman.');
    assert.equal((await page.$$('.memory')).length, story.length);
    assert.equal((await page.$$('#work a,#more a[href^="night-"]')).length, projects.length);
    for (let i = 0; i < story.length; i++) {
      await page.$eval('[data-moment="' + i + '"]', (el) =>
        el.scrollIntoView({ block: 'center', behavior: 'instant' }),
      );
      await page.waitForSelector('.story-art .scene-' + i + '.lit', { timeout: 2000 });
    }
    await go(id);
    assert.equal((await page.$$('a[href="night-aida.html"]')).length, 3);
    assert(await page.$('.friends img[src="assets/friends.webp"]'));
    for (const width of [1440, 820, 390, 320]) {
      await size(width, id);
      const positions = await page.evaluate(() => {
        const heading = document.querySelector('.career-heading');
        const section = document.querySelector('#experience');
        const start = section.getBoundingClientRect().top + scrollY;
        return [260, 560, section.offsetHeight + 20].map((offset) => {
          scrollTo({ top: start + offset, behavior: 'instant' });
          return heading.getBoundingClientRect().top;
        });
      });
      assert(Math.abs(positions[0] - positions[1]) < 1 && positions[0] >= 0, 'Sticky heading at ' + width);
      assert(positions[2] < 0, 'Heading releases after experience at ' + width);
    }
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    for (const width of [1920, 1584, 1280, 1024, 980, 820, 768, 761, 760, 640, 430, 390, 360, 320]) {
      await size(width, id);
      assert(
        await page.evaluate(
          () =>
            document.querySelector('.logo').getBoundingClientRect().right <=
            document.querySelector('.actions').getBoundingClientRect().left,
        ),
        'Header overlap at ' + width,
      );
      if (width === 390 || width === 1440) {
        const guide = await page.$('#capabilities');
        await guide.screenshot({ path: 'shots/' + id + '-capabilities-' + width + '.jpg', quality: 86 });
        await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      }
      if (width === 390 || width === 820)
        await page.screenshot({ path: 'shots/' + id + '-' + width + '.jpg', quality: 85 });
      if (width === 390)
        for (const name of ['.shorts', '.future', '.photoline', '#skills']) {
          const el = await page.$(name);
          await el.screenshot({ path: 'shots/night-' + name.slice(1) + '.jpg', quality: 87 });
        }
    }
    assert.deepEqual(await page.$$eval('.role h3', (titles) => titles.map((el) => el.textContent)), [
      'Devscot',
      'LeadProfit',
      'CrazyBeings Studios',
    ]);
    for (const slug of ['schooliee', 'risala', 'dsme', 'aida'])
      assert(await page.$('.role:first-child a[href="night-' + slug + '.html"]'));
    assert.equal((await page.$$('.hours dt')).length, 3);
    assert(await page.$('.photoline img[src="assets/camera-roll.webp"]'));
    for (const entry of await page.$$('.notebook summary')) {
      await entry.click();
      const expanded = await entry.evaluate((el) => ({
        label: el.querySelector('b')?.textContent,
        open: el.parentElement?.open,
        links: el.parentElement?.querySelectorAll('a').length,
      }));
      assert(expanded.open);
      assert.equal(expanded.links, ['Attendance integration', 'WhatsApp Issue Bridge'].includes(expanded.label) ? 0 : 1);
    }
    await page.click('.toggle');
    await page.click('nav a[href="#journey"]');
    assert.equal(new URL(page.url()).hash, '#journey');
    assert.equal(await page.$('.sound,#offset'), null);
    assert(await page.$('#journey a[href="night-aida.html"]'));
    assert.match(await page.$eval('.future', (el) => el.textContent), /WhatsApp ordering is the next step and isn’t live/);
    assert(await page.$('.future a[href="https://github.com/MehfoozurRehman/karobari"]'));
    await page.click('.future summary');
    assert(await page.$('.future details[open]'));
    assert.match(await page.$eval('.future details p', (el) => el.textContent), /deliver two Zinger burgers/);
    for (let i = 0; i < 4; i++) {
      await page.click('.layers [data-select="' + i + '"]');
      assert(await page.$('#skills [data-slide]:nth-child(' + (i + 1) + '):not([hidden])'));
    }
    await page.click('#reviews [data-step="1"]');
    assert.match(await page.$eval('#reviews figure:not([hidden])', (el) => el.textContent), /Hammad/);
    await page.click('#reviews [data-step="1"]');
    assert.match(
      await page.$eval('#reviews figure:not([hidden])', (el) => el.textContent),
      /blackswanlrnFiverr/,
    );
    await page.click('#reviews [data-step="1"]');
    assert.match(await page.$eval('#reviews figure:not([hidden])', (el) => el.textContent), /Owner, DSME/);
    await page.setViewport({ width: 1400, height: 880, deviceScaleFactor: 0.4 });
    await go(id);
    await page.screenshot({ path: 'shots/' + id + '-review.jpg', quality: 88, fullPage: true });
    for (const p of projects) {
      const slug = id + '-' + p.id;
      await go(slug);
      assert.equal(await page.$eval('article h1', (e) => e.textContent), p.title);
      for (const w of [1440, 820, 390, 320]) await size(w, slug);
      if (p.contributions) {
        assert.equal((await page.$$('.case-contribution li')).length, 2);
        assert(await page.evaluate(() => {
          const proof = document.querySelector('.case-contribution');
          const sample = document.querySelector('#try');
          return proof.nextElementSibling === sample && sample.querySelector('.hint');
        }));
      }
      if (p.id === 'schooliee') {
        await key('#payment', 'End', '#credit', 'Rs 1,500');
        await key('#payment', 'Home', '#sara', 'Rs 3,000');
        await key('#payment', 'ArrowRight', '#sara', 'Rs 2,750');
        assert.equal(await page.$eval('#ali', (el) => el.textContent), 'Rs 2,000');
      }
      if (p.id === 'leadprofit') {
        await key('#price', 'End', '#profit', '$40');
        await key('#price', 'Home', '#profit', '−$10');
        await key('#shipping', 'End', '#profit', '−$26');
      }
      if (p.id === 'risala') {
        await key('#addresses', 'Home', '#annual', '$36');
        await key('#volume', 'Home', '#traffic', '1 email');
        await key('#addresses', 'End', '#fixed', '$150');
        await key('#volume', 'End', '#traffic', '1000 emails');
        assert.equal(await page.$eval('#usage', (el) => el.textContent), '$1.80');
      }
      if (p.id === 'dsme') {
        await page.focus('.wipe input');
        await page.keyboard.press('End');
        assert.equal(await page.$eval('.wipe', (e) => e.style.getPropertyValue('--split')), '100%');
      }
      if (['aida', 'mobile'].includes(p.id)) {
        await page.click('[data-result]');
        assert(await page.$('[data-result][aria-pressed=true]'));
      }
      if (p.id === 'gateway') {
        await page.click('#enqueue');
        await page.click('#send');
        assert.match(await page.$eval('.response', (e) => e.textContent), /Queue empty/);
      }
    }
    await motion(true);
    await page.setViewport({ width: 1280, height: 800 });
    await go(id);
    const wisps = await page.$eval('.steam', (steam) =>
      steam.getAnimations({ subtree: true }).map((wisp) => wisp.effect.getComputedTiming().endTime),
    );
    assert(wisps.length > 0 && wisps.every((end) => end < 5000), 'Steam comes to rest within five seconds');
    assert(
      await page.$eval('time', (time) => {
        const hour = Number(time.textContent.slice(0, 2));
        const sky = hour >= 18 || hour < 6 ? '.moon' : '.sun';
        return getComputedStyle(document.querySelector('.desk-scene ' + sky)).display !== 'none';
      }),
      'The sky matches the Samundri clock',
    );
    const position = () => page.evaluate(() => scrollY);
    const at = (y) =>
      page.waitForFunction((expected) => Math.abs(scrollY - expected) < 1, { timeout: 3500 }, y);
    const wheelStep = (deltaY) =>
      page.evaluate(
        (delta) =>
          !document.body.dispatchEvent(
            new WheelEvent('wheel', { deltaY: delta, cancelable: true, bubbles: true }),
          ),
        deltaY,
      );
    assert.equal(await wheelStep(3), false, 'Fine trackpad inputs stay native');
    assert.equal(await wheelStep(40), true);
    assert.equal(await wheelStep(120), true);
    await page.waitForFunction(() => scrollY > 0 && scrollY < 160, { timeout: 2500 });
    await at(160);
    await page.mouse.move(550, 400);
    await page.mouse.wheel({ deltaY: 120 });
    await at(280);
    await page.$eval('.spread .w0', (el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.waitForSelector('.spread .w0 .accents.ink', { timeout: 2000 });
    await page.evaluate(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    await page.click('nav a[href="#journey"]');
    await page.waitForFunction(
      () => scrollY > 100 && document.querySelector('#journey').getBoundingClientRect().top > 100,
      { timeout: 3000 },
    );
    await page.waitForFunction(
      () => Math.abs(document.querySelector('#journey').getBoundingClientRect().top - 22) < 1,
      { timeout: 5000 },
    );
    assert.equal(new URL(page.url()).hash, '#journey');
    await page.waitForSelector('.story-art.ink .lit .accents', { timeout: 2000 });
    await page.goBack();
    await at(0);
    await page.click('.talk');
    await page.waitForFunction(() => scrollY > 300, { timeout: 3000 });
    const interruptedAt = await page.evaluate(() => {
      const before = scrollY;
      document.body.dispatchEvent(new WheelEvent('wheel', { deltaY: -120, cancelable: true, bubbles: true }));
      return before;
    });
    await at(interruptedAt - 120);
    await motion(false);
    assert.equal(await wheelStep(120), false, 'Reduced motion preserves native scrolling');
    assert.equal(await position(), interruptedAt - 120);
  }
  assert.deepEqual(
    readdirSync('dist')
      .filter((s) => s.endsWith('.html'))
      .sort(),
    ['index.html', 'night.html', ...projects.map((p) => 'night-' + p.id + '.html')].sort(),
  );
  await go('index');
  assert(await page.$('body.paper'));
  assert.deepEqual(errors, []);
  console.log(
    'Pencil homepage, seven case studies, demos, links, motion and responsive layout checks passed.',
  );
} finally {
  await browser.close();
}
