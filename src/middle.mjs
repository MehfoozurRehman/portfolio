import { art as artImage } from './art.mjs';
import { note } from './margins.mjs';
import { accent } from './accents.mjs';
import { projects, jobs, quotes, github, linkedin } from './content.mjs';
import { story } from './life.mjs';

const places = [
  'School bus outside a school in Pakistan',
  'An online seller’s desk and parcels',
  'A glass office building',
  'A clothing shop',
  'A delivery rider crossing the city',
  'A receipt printer and phone at the counter',
];
const memories = [
  'The rooftops of Samundri',
  'A drafting table',
  'The training centre computer lab',
  'A laptop and university books',
  'A desk stacked with parcels',
  'Light falling on classroom desks',
];
const captions = [
  'Schools were struggling to keep track of fees and expenses. We built Schooliee so the office could take one payment from a parent and still know what each child owed.',
  'I used to look for products to sell on Amazon. Later I helped sellers see what they earned on each order after shipping, fees and the cost of the goods.',
  'We built this software house’s main website, the dashboard its team uses to update it and the API behind both.',
  'A client had about twenty domains and hardly any mail. We built one inbox where email costs follow usage, so keeping a quiet address open doesn’t mean paying for another subscription.',
  'I built different trip screens for brokers, drivers and shippers, and connected a coaching app to health data on iOS and Android.',
  'I built a queue that sends fee receipts to families while the school office serves the next parent.',
];
const publicWork = [
  [
    'Fast Launcher',
    'fast-launcher',
    'Android',
    'I built a lighter home screen for an Honor X8b. A swipe opens the app drawer, and a second touch can catch it in mid-motion. Try searching by initials or typing a calculation.',
  ],
  [
    'Kassir POS',
    'kassir-pos',
    'Electron · Next.js',
    'I split a shop’s work between a desktop till with barcode entry and a web dashboard for managing shops and reviewing payments. Both apps share a codebase.',
  ],
  [
    'Attendance integration',
    null,
    'Integration sample',
    'One swipe should make one attendance record. The bridge stores each swipe once, so a retried webhook cannot clock someone in twice. An operator can review unmatched records.',
  ],
  [
    'WhatsApp Issue Bridge',
    null,
    'Local demo',
    'A browser extension and a local Windows service turn selected chat reports into GitHub issues. Gemini helps draft the issue. This runs locally, not as a hosted service.',
  ],
  [
    'Shorty CLI',
    'shorty-cli',
    'Node.js',
    'I wanted to shorten a link without leaving the terminal. This little tool also works in reverse, showing where a short link points.',
  ],
];
function notebook(icon) {
  return `<div class="notebook"><h3>Selected code &amp; engineering notes</h3><div>${publicWork.map(([title, repo, platform, body]) => `<details name="github-notes"><summary><b>${title}</b><span>${platform}</span>${icon('plus')}</summary><div><p>${body}</p>${repo ? `<a href="${github}/${repo}" rel="noopener" target="_blank">View source ${icon('arrow')}</a>` : ''}</div></details>`).join('')}</div><p><a href="${github}" rel="noopener" target="_blank">Browse my GitHub ${icon('arrow')}</a></p></div>`;
}
const chapters = [
  'A laptop and envelopes in flight',
  'A magnifying glass over job applications',
  'A multimeter and electrical tools',
];
const cropSizes = {
  spread: '(max-width: 625px) 176vw, (max-width: 760px) 1100px, (max-width: 1430px) 91vw, 1300px',
  short: '(max-width: 625px) 176vw, (max-width: 760px) 1100px, (max-width: 1430px) 55vw, 735px',
  case: '(max-width: 625px) 176vw, (max-width: 760px) 1100px, (max-width: 1430px) 83vw, 1091px',
  story: '(max-width: 442px) 264vw, (max-width: 760px) 1170px, (max-width: 1430px) 122vw, 1705px',
};
function sketch(key, base, placement = key[0] === 'r' || key === 'friends' ? 'story' : 'spread') {
  const i = Number(key[1]);
  const [sheet, alt, width, height] =
    key === 'friends'
      ? ['friends', 'Arslan sketching an interface, me coding and Fahad at the family gold shop', 1448, 1086]
      : key[0] === 'q'
        ? ['chapters', chapters[i], 1536, 1024]
        : key[0] === 'r'
          ? ['story-pencil', memories[i], 1774, 887]
          : ['work-pencil', places[i], 1536, 1024];
  return `<div class="${base} ${key}">${artImage(sheet, { width, height, alt: 'Pencil sketch · ' + alt, sizes: cropSizes[placement], critical: placement === 'case' })}${accent(key)}</div>`;
}
export const preview = (i, placement = 'spread') =>
  sketch(i === 3 ? 'q0' : i === 6 ? 'q1' : 'w' + i, 'vista', placement);
const heading = (label, title) => `<div class="title"><span>${label}</span><h2>${title}</h2></div>`;
const link = (i) => 'night-' + projects[i].id + '.html';
const capabilities = [
  ['chart', 'Web apps & dashboards', 'Give your team one place to manage fees, orders or other daily operations.', 'See the LeadProfit dashboard', 'night-leadprofit.html', 'Get a dashboard', 'https://contra.com/s/LbvrFEWs-nextjs-dashboard-for-your-existing-data'],
  ['phone', 'Mobile & desktop apps', 'Build for iOS, Android or the desktop, including tools people need when the internet drops.', 'See the Schooliee app on the App Store', 'https://apps.apple.com/sa/app/schooliee/id6761752126', 'Get help with an Expo release on Contra', 'https://contra.com/s/cOWsW7Ze-expo-release-blocker-fix?r=mehfoozurrehman'],
  ['chat', 'Integrations & automation', 'Connect the systems you already use so routine work, like sending receipts, happens in the background.', 'See the WhatsApp gateway', 'night-gateway.html', 'Get WhatsApp automation', 'https://contra.com/s/gE2UWbbm-whats-app-notifications-and-api-automation'],
  ['spark', 'AI-assisted workflows', 'Use a model where it saves manual work, like helping a restaurant set up a storefront and import its menu.', 'See the Karobari prototype', '#next'],
];
function capabilityGuide(icon) {
  return `<section class="wrap" id="capabilities" aria-labelledby="capabilities-heading"><div class="title"><span>Work with me</span><h2 id="capabilities-heading">What I can build for you</h2></div><ul class="capability-list">${capabilities.map(([symbol, title, text, proof, href, offer, offerHref]) => `<li>${icon(symbol)}<h3>${title}</h3><p>${text}</p><a href="${href}">${proof} ${icon('right')}</a>${offer ? `<a class="capability-offer" href="${offerHref}">${offer} ${icon('arrow')}</a>` : ''}</li>`).join('')}</ul></section>`;
}
function work(icon) {
  return `<section class="wrap" id="work">${note('pencil', 'right', 8)}${note('plane', 'left', 58)}${note('tea', 'right', 91)}${heading('Selected work', 'Things I’ve built')}
${[0, 3, 1].map((i, j) => `<a class="spread" href="${link(i)}">${preview(i)}<div class="pitch"><small>0${j + 1} &nbsp; / &nbsp; ${projects[i].type}</small><h3>${projects[i].name}</h3><p>${captions[i]}</p><span>Read case study ${icon('arrow')}</span></div></a>`).join('')}</section>
<section id="more" class="wrap"><h2>More from my desk</h2><div class="shorts">${[2, 4, 5].map((i) => `<a class="short" href="${link(i)}">${preview(i, 'short')}<h3>${projects[i].name} ${icon('arrow')}</h3><p>${captions[i]}</p></a>`).join('')}</div><a class="first-work" href="${link(6)}">My first team project · AIDA Pro ${icon('arrow')}</a>${notebook(icon)}</section>`;
}
const future = `<section class="future" id="next">${note('plane', 'left', 60)}<div class="wrap"><div><small>In development · AI-assisted ordering tools</small><h2>Karobari</h2><p>I’m building Karobari so a restaurant can set up its own storefront, manage its menu and track orders. The development version includes AI-assisted setup and menu import, so a restaurant owner doesn’t have to enter everything by hand.</p><p>WhatsApp ordering is the next step and isn’t live. Imagine asking a burger shop in Samundri for something spicy for two. An assistant could find a match on the menu and help place the order, while the owner keeps track of orders in one dashboard.</p>
<details><summary><span lang="ur" dir="rtl">دو زنگر برگر گھر بھجوا دیں گے؟</span><span>Translate</span></summary><p>Can you deliver two Zinger burgers to my house?</p></details>
<a href="${github}/karobari" target="_blank" rel="noopener">Read the Karobari source and status</a>
</div>${sketch('w3', 'vista')}</div></section>`;
function journey(icon) {
  return `<section class="wrap" id="journey">${note('birds', 'left', 2)}${note('compass', 'right', 16)}${note('pencil', 'left', 36)}${note('tea', 'right', 54)}${note('branch', 'left', 70)}${note('plane', 'right', 85)}${heading('My story', 'It started in Samundri')}
<div class="past"><div class="story-art" aria-hidden="true">${story.map((item, i) => sketch(item[3], 'recollection scene-' + i)).join('')}</div><div class="path">${story.map(([date, title, body, key, slug, schedule], i) => `<div class="memory" data-moment="${i}">${sketch(key, 'recollection')}<small>${date}</small><h3>${title}</h3><p>${body}</p>${schedule ? `<dl class="hours">${schedule.map(([when, what]) => `<div><dt>${when}</dt><dd>${what}</dd></div>`).join('')}</dl>` : ''}${slug ? `<a href="night-${slug}.html">Explore ${projects.find((p) => p.id === slug).name} ${icon('arrow')}</a>` : ''}</div>`).join('')}</div></div></section>`;
}
const photos = `<section class="wrap" id="about">${note('birds', 'right', -7)}<h2>From my camera roll</h2><figure class="photoline">${artImage('camera-roll', { width: 1774, height: 887, alt: 'Three pencil sketches from my photos. Me in a school tie, my laptop and backpack in April 2021, and me at work in a cap.', sizes: '(max-width: 625px) 88vw, (max-width: 760px) 550px, (max-width: 980px) 88vw, (max-width: 1430px) 81vw, 1160px' })}<figcaption><span>An early portrait</span><span>10 April 2021</span><span>At my desk</span></figcaption></figure></section>`;
const skills = [
  [
    'Web',
    'React · Next.js · TypeScript',
    'I build tools for school offices to track unpaid fees and for Amazon sellers to see what each order earned.',
  ],
  [
    'Mobile',
    'React Native · Expo · EAS',
    'I’ve shipped more than ten mobile apps. I’ve worked on freight tracking maps and connected a fitness app to Apple HealthKit and Google Fit.',
  ],
  [
    'Desktop',
    'Electron · SQLite',
    'I built offline tools so the school office can look up dues, record payments and print receipts during an internet outage.',
  ],
  [
    'Backend',
    'Node.js · Convex · MongoDB · Docker',
    'I connect orders, fees and payments to background services that send updates while people keep working.',
  ],
];
function roleBlock([org, role, date, body, work], icon) {
  return `<div class="role"><small>${date}</small><h3>${org}</h3><strong>${role}</strong><p>${body}</p><ul class="contributions">${work.map(([name, summary, slug]) => `<li>${slug ? `<a href="night-${slug}.html">${name} ${icon('arrow')}</a>` : `<b>${name}</b>`}<span>${summary}</span></li>`).join('')}</ul></div>`;
}
const career = ({
  cv,
  icon,
  ext,
}) => `<section class="wrap career" id="experience">${note('branch', 'left', 58)}${note('pencil', 'right', 20)}<div class="career-heading">${heading('Experience', 'Where I’ve worked')}<div class="links">${cv}${ext(linkedin, 'LinkedIn')}</div></div><div class="roles">${jobs.map((job) => roleBlock(job, icon)).join('')}</div></section>
<section id="skills"><div class="wrap"><div class="skill-title"><h2>How I build</h2>${ext(github, 'GitHub')}</div><p class="method">At LeadProfit I worked with Knockout.js and Meteor.js, and at Devscot I picked up Next.js. AI is now part of our daily work at Devscot. I’m using it here, too, to turn memories and old photos into the illustrated story you just read.</p><div class="craft" data-slider><div class="layers">${skills.map(([name], i) => `<button data-select="${i}" aria-pressed="${!i}">${icon(['box', 'phone', 'code', 'chart'][i])}${name}</button>`).join('')}</div><div aria-live="polite">${skills.map(([, tools, body], i) => `<div data-slide ${i ? 'hidden' : ''}><h3>${tools}</h3><p>${body}</p></div>`).join('')}</div></div></div></section>
<section id="reviews" class="wrap" data-slider><h2 class="sr">Recommendations</h2><div class="quote-mark" aria-hidden="true">“</div><div class="testimony" aria-live="polite">${quotes.map(([photo, name, title, text], i) => `<figure data-slide ${i ? 'hidden' : ''}><blockquote>${text}</blockquote><figcaption>${photo ? '<img src="assets/' + photo + '" alt="" loading="lazy">' : '<b class="initial" aria-hidden="true">b</b>'}<div>${name}<span>${title}</span></div></figcaption></figure>`).join('')}</div><div class="readers"><button data-step="-1" aria-label="Previous recommendation">${icon('back')}</button><button data-step="1" aria-label="Next recommendation">${icon('right')}</button></div></section>`;
export const middle = (helpers) =>
  capabilityGuide(helpers.icon) + work(helpers.icon) + journey(helpers.icon) + photos + career(helpers) + future;
