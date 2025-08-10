// src/utils/imageByName.js
// Auto-load any jpg/jpeg/png/webp/svg in /src/assets/menu and pick by dish name.
const images = import.meta.glob('/src/assets/menu/**/*.{jpg,jpeg,png,webp,svg}', { eager: true, as: 'url' });

const exts = ['.jpg', '.jpeg', '.png', '.webp', '.svg'];

export function slugify(name = '') {
  return name
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function imageByName(name, explicit = null) {
  if (explicit) return explicit;
  const base = slugify(name);
  for (const ext of exts) {
    const want = `/src/assets/menu/${base}${ext}`;
    if (images[want]) return images[want];
  }
  // fuzzy
  const hit = Object.keys(images).find(k => k.toLowerCase().includes(`/${base}`));
  if (hit) return images[hit];

  // Fallback SVG with the dish name
  const safe = String(name || '').replace(/</g,'&lt;');
  const svg = encodeURIComponent(`
    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'>
      <defs>
        <linearGradient id='g' x1='0' x2='1'>
          <stop offset='0' stop-color='#2fb9a8' stop-opacity='.32'/>
          <stop offset='1' stop-color='#f29f5c' stop-opacity='.32'/>
        </linearGradient>
      </defs>
      <rect width='800' height='500' rx='28' fill='url(#g)'/>
      <g fill='white' opacity='.15'>
        <circle cx='200' cy='180' r='80'/><circle cx='420' cy='140' r='60'/><circle cx='620' cy='220' r='90'/>
      </g>
      <text x='400' y='270' text-anchor='middle' font-family='system-ui,Segoe UI,Roboto,Arial'
        font-size='42' font-weight='700' fill='#ffffff' opacity='.92'>${safe}</text>
    </svg>
  `);
  return `data:image/svg+xml;charset=utf-8,${svg}`;
}
