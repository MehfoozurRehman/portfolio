import { art as artImage } from './art.mjs';
import { portfolioAnalytics } from './analytics.mjs';
import { note } from './margins.mjs';
import { farewell, windowSky } from './accents.mjs';
import { email, github, linkedin, projects, expoOfferUrl } from './content.mjs';

import { labels } from './casebook.mjs';
import { demo } from './demos.mjs';
const paths = {
  arrow: 'M5 19 19 5M5 5h14v14',
  right: 'M3 12h18m-7-7 7 7-7 7',
  down: 'M12 3v18m-7-7 7 7 7-7',
  up: 'M12 21V3m-7 7 7-7 7 7',
  back: 'M21 12H3m7-7-7 7 7 7',
  menu: 'M3 8h18M3 16h18',
  copy: 'M9 9h12v12H9zM15 5V3H3v12h2',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0',
  download: 'M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5',
  plus: 'M4 12h16M12 4v16',
  check: 'm4 12 5 5L20 6',
  cap: 'm2 9 10-5 10 5-10 5L2 9Zm4 2v6q6 5 12 0v-6m4-2v7',
  chart: 'M4 20V12m6 8V4m6 16V9m5 11V2',
  bag: 'M4 7h16l1 14H3L4 7Zm5 2V6a3 3 0 1 1 6 0v3',
  box: 'M2 7 12 2l10 5v10l-10 5-10-5V7Zm0 0 10 5 10-5M12 12v10',
  phone: 'M6 2h12v20H6zM11 18h2',
  chat: 'M5 17a9 9 0 1 1 4 3l-6 1 2-4ZM9 9h6m-6 4h4',
  spark: 'M12 1Q12 12 2 12q10 0 10 11 0-11 10-11Q12 12 12 1Z',
  code: 'm6 7-5 5 5 5M18 7l5 5-5 5M14 3l-4 18',
};
const icon = (k) => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`;
const monogram = `<svg class="mark" aria-hidden="true" viewBox="0 0 50 38"><path pathLength="1" d="M3 32 14 6l7 21L34 6l3 26" stroke-width="5.5"/><path d="m44 4 1 4 4 1-4 1-1 4-1-4-4-1 4-1Z" fill="currentColor"/></svg>`;
const ext = (url, name, event) => `<a href="${url}" target="_blank" rel="noopener"${event ? ` data-portfolio-event="${event}"` : ''}>${name} ${icon('arrow')}</a>`;
const cv = `<a href="assets/Mehfooz-ur-Rehman.pdf" download>Résumé ${icon('download')}</a>`;
const place = `<div class="place">${icon('pin')} Samundri, Pakistan <span></span> <div><time></time> PKT</div></div>`;
const header = (sub) => {
  const to = sub ? 'index.html' : '';
  return `<header><div class="wrap"><a class="logo" aria-label="Mehfooz-ur-Rehman home" href="${to}#top">${monogram}<b>Mehfooz-ur-Rehman</b></a>
<nav id="menu">${[
    ['work', 'Work'],
    ['capabilities', 'What I build'],
    ['journey', 'My story'],
    ['experience', 'Experience'],
  ]
    .map(([id, t]) => `<a href="${to}#${id}">${t}</a>`)
    .join('')}</nav>
<div class="actions"><a class="talk" href="${to}#contact">Let’s talk ${icon('arrow')}</a><button class="toggle" aria-label="Menu" aria-controls="menu" aria-expanded="false">${icon('menu')}</button></div></div></header>`;
};
function page(content, sub) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="color-scheme" content="light"><meta name="theme-color" content="#fcfbf7"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${sub ? sub + ' — ' : ''}Mehfooz-ur-Rehman · Full-stack developer</title><meta name="description" content="Mehfooz-ur-Rehman builds dashboards, fixes Expo releases and automates business workflows. Explore real projects and what he worked on.">
<link rel="icon" href="assets/mr.svg">
<link rel="stylesheet" href="studio.css"><script defer src="site.js"></script><script defer src="flow.js"></script><script defer src="studio.js"></script></head>
<body id="top" class="paper ${sub ? 'sub' : ''}"><a class="skip" href="#main">Skip to content</a>${header(sub)}<main id="main">${content}</main>
<footer class="wrap"><span>© 2026 Mehfooz-ur-Rehman</span><a href="#top">Back to top ${icon('up')}</a></footer>
<script>${portfolioAnalytics}</script>
</body></html>`;
}
function intro() {
  const art = `<div class="desk-scene">
${artImage('portrait-pencil', { className: 'portrait', width: 1536, height: 1024, alt: 'Pencil portrait of Mehfooz-ur-Rehman working at his laptop in Samundri', sizes: '(max-width: 625px) 92vw, (max-width: 760px) 572px, (max-width: 1020px) 51vw, (max-width: 1430px) 50vw, 708px', critical: true })}
${windowSky}
<svg class="steam" viewBox="0 0 1536 1024" aria-hidden="true">
  <path pathLength="1" d="M945 823C921 781 988 775 945 724Q925 698 950 674"/>
  <path pathLength="1" d="M968 823C1008 774 919 766 969 701Q985 680 968 660"/>
  <path pathLength="1" d="M991 823C971 782 1020 777 992 732"/>
</svg></div>`;
  const underline = `<svg class="flourish" aria-hidden="true" viewBox="0 0 268 18" preserveAspectRatio="none"><path pathLength="1" d="M3 13Q58 4 155 5T265 9Q176 6 107 13" stroke-width="2.4"/><path pathLength="1" d="M9 15Q137 -2 261 8" stroke-width="1" opacity=".55"/></svg>`;
  const lead = `<div class="salam">Salam, I’m<svg viewBox="0 0 32 29" aria-hidden="true"><path pathLength="1" d="M3 16 7 3m3 17L23 6m-9 20 14-5"/></svg></div><h1 aria-label="Mehfooz-ur-Rehman">Mehfooz<span class="sr">-</span><br>ur-<span class="surname">Rehman${underline}</span><span>.</span></h1><p>I build dashboards, fix Expo releases, and automate the work your team still does by hand.<span class="hero-credential">Full-stack developer from Samundri. Six years building software.</span></p>`;
  return `<section class="intro">${note('branch', 'left', 58)}${note('birds', 'right', 7)}<div class="wrap">
<div class="greeting">${lead}<div class="cta"><a class="primary" href="#contact" data-portfolio-event="hero_inquiry_click">Tell me what’s stuck ${icon('arrow')}</a><a href="#work" data-portfolio-event="hero_work_click">See my work ${icon('down')}</a></div></div>
${art}<div class="baseline">${place}${cv}</div>
</div></section>`;
}
import { middle, preview } from './middle.mjs';
const contact = `<section id="contact"><div class="wrap"><div class="signoff">${artImage('contact-pencil', { width: 1220, height: 610, alt: '', sizes: '(max-width: 590px) 82vw, (max-width: 760px) 512px, (max-width: 1430px) 44vw, 627px' })}${farewell}</div><small>Get in touch</small><h2>Let’s talk.</h2><p class="project-inquiry">Tell me what’s stuck, what done looks like, and when you need it. A few lines are enough.</p><div class="address"><a href="mailto:${email}?subject=Portfolio%20project%20inquiry" data-portfolio-event="contact_email_click">${email}</a> <button id="copy" aria-label="Copy email" data-portfolio-event="contact_copy_email_click">${icon('copy')}</button></div><div id="feedback" role="status"></div><p class="contact-example">Just one Expo release blocker? ${ext(expoOfferUrl, 'See the $160 fixed-scope offer on Contra', 'offer_expo_click')}</p><div class="links">${ext(github, 'GitHub')}${ext(linkedin, 'LinkedIn')}${cv}</div></div></section>`;
export function front() {
  return page(intro() + middle({ icon, cv, ext }) + contact);
}
export function project(p, i) {
  const next = projects[(i + 1) % projects.length];
  const part = (j, s) => `<section><h2>${labels[i][j]}</h2><p>${s}</p></section>`;
  const sample = demo(p.id).replace('class="demo"', 'id="try" class="demo"');
  const contribution = p.contributions
    ? `<section class="case-contribution" aria-labelledby="case-contribution-heading"><h2 id="case-contribution-heading">What I worked on</h2><ul>${p.contributions.map((item) => `<li>${item}</li>`).join('')}</ul></section>`
    : '';
  return page(
    `<article class="wrap">${note('branch', 'left', 23)}${note('pencil', 'right', 57)}${note('birds', 'left', 85)}<a href="index.html#work">${icon('back')} All projects</a><div class="duo study-head"><div><small>${p.name} &nbsp; / &nbsp; ${p.type}</small><h1>${p.title}</h1><p>${p.lead}</p><a href="#try">${p.contributions ? 'Try the sample workflow' : 'Try the example'} ${icon('down')}</a></div>${preview(i, 'case')}</div><div class="facts"><div><small>My role</small>${p.role}</div><div><small>Tools</small>${p.stack}</div><div>${p.url ? ext(p.url, 'Visit site') : p.platform}${p.repo ? ext(p.repo, 'Source code') : ''}${(p.references || []).map(([label, href]) => ext(href, label)).join('')}</div></div>
${contribution}${p.contributions ? sample : ''}
${part(0, p.challenge)}${part(1, p.decision)}
${i < 2 ? `<figure class="site-shot"><img loading="lazy" alt="${p.name} website" src="assets/${p.id}.webp"><figcaption>${p.name} · Public website</figcaption></figure>` : ''}
${part(2, p.tradeoff)}
${p.contributions ? '' : sample}${part(3, p.result)}<div class="next"><a href="index.html#contact">Let’s talk ${icon('arrow')}</a><a href="night-${next.id}.html">Next · ${next.name} ${icon('right')}</a></div></article>`,
    p.name,
  );
}
