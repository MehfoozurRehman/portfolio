// Each viewBox matches the visible crop of its pencil illustration.
function drawing(width, height, marks) {
  return `<svg class="accents" aria-hidden="true" viewBox="0 0 ${width} ${height}">${marks}</svg>`;
}

const sky = `<g class="sun">
  <path pathLength="1" d="M-15 2C-16-18 13-21 15-2C17 17-13 20-15 1"/>
  <path pathLength="1" d="M-2-22l-1-9M13-18l6-7M21-5l8-3M22 9l7 4M9 20l2 8M-6 21l-3 8M-18 13l-7 5M-22-1l-9-1M-17-15l-6-6"/>
</g>
<g class="moon">
  <path pathLength="1" d="M-3-21C-34-10-13 33 13 16Q18 12 20 6C0 12-11-6-3-21Z"/>
  <path pathLength="1" d="M13-23l1.5 6 5 1-5 2-1.5 6-1-6-5-2 5-1ZM29-6v6m-3-3h6M-24 8v8m-4-4h8"/>
</g>`;

export const windowSky = drawing(1536, 1024, `<g transform="translate(620 144) scale(1.45)">${sky}</g>`);

const scenes = {
  // Headlights and a few quick lines from the bus horn.
  w0: drawing(600, 261, `<g class="lamps">
    <circle cx="79" cy="216" r="16"/><circle cx="135" cy="215" r="17"/>
  </g><path class="beep" pathLength="1" d="M42 181l-14-12m11 23-24-5m22 17-16 4"/>`),
  w1: drawing(600, 261, `<path pathLength="1" d="M106 155l29-21 17 9 24-24 20 9 29-29 17 7 41-40" stroke-width="3.6"/>
    <path class="later" pathLength="1" d="M272 69l13-4-5 13"/>`),
  q0: drawing(600, 400, `<g class="mail-trail">
    <path pathLength="1" d="M195 287Q199 250 249 235"/>
    <path class="later" pathLength="1" d="M343 192Q385 172 407 130"/>
    <path class="last" pathLength="1" d="M450 116Q473 109 483 85"/>
  </g>`),
  r0: drawing(520, 390, `<g transform="translate(196 46)">${sky}</g>`),
  r1: drawing(520, 390, `<path pathLength="1" d="M143 116L272 95 367 221 187 257 143 116"/>
    <path class="later" pathLength="1" d="M201 108l17 41-56 9m6 17 36-6 12 30-39 6"/>`),
  r2: drawing(520, 390, `<path pathLength="1" d="M275 193l18-30 18 29Zm20-5 12-14 15 15zM331 192v-28l24 2v26z"/>
    <path class="later" pathLength="1" d="M331 164l10-8 24 2-10 8m10-8v25l-10 9"/>`),
  q2: drawing(520, 390, `<circle class="light" cx="415" cy="230" r="64"/>
    <path class="rays" pathLength="1" d="M390 177l-8-16m32 12 1-10m24 15 9-14m11 25 14-9m-4 30 21-6m-17 31 13 2m-23 21 14 10"/>`),
  friends: drawing(520, 390, `<text x="266" y="44" transform="rotate(-6 266 44)">That’s me</text>
    <path class="later" pathLength="1" d="M304 50C335 80 284 65 266 101l-1-14m1 14 13-7"/>`),
  r5: drawing(520, 390, `<g class="chalk" transform="rotate(3 113 86)">
    <text x="115" y="78">3,000 + 2,000</text>
    <text class="later" x="119" y="111">= 5,000</text>
    <path class="last" pathLength="1" d="M100 117q29-5 53-3"/>
  </g>`),
};

export const accent = (key) => scenes[key] || '';

export const farewell = drawing(600, 302, `
  <text x="219" y="232" transform="rotate(-9 219 232)">Shukriya!</text>
  <path class="later" pathLength="1" d="M182 247q40-12 78-16"/>
  <path class="last" pathLength="1" d="M376 64C389 32 446 76 460 42C468 22 431 37 440 51Q462 75 516 41"/>`);
