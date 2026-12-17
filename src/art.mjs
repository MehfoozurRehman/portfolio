const widths = {
  'portrait-pencil': [432, 768, 1080, 1536],
  'work-pencil': [720, 1080, 1536],
  chapters: [720, 1080, 1536],
  'story-pencil': [1080, 1774],
  friends: [1080, 1448],
  'camera-roll': [432, 864, 1774],
  'contact-pencil': [432, 864, 1220],
};

export function art(name, { width, height, alt, sizes, className, critical = false }) {
  const candidates = widths[name].map((w) => `assets/art/${name}-${w}.avif ${w}w`).join(', ');
  return `<picture><source type="image/avif" srcset="${candidates}" sizes="${sizes}"><img ${className ? `class="${className}" ` : ''}src="assets/${name}.webp" width="${width}" height="${height}" alt="${alt}" ${critical ? 'loading="eager" fetchpriority="high"' : 'loading="lazy" decoding="async" fetchpriority="low"'}></picture>`;
}
