// Data siluet pakaian 2D untuk preview kamera. Viewbox 200x260, diwarnai sesuai warna produk.

export const GARMENT_PLACEMENT = {
  // posisi & ukuran dalam persen dari frame kamera (rasio 4:3)
  outer: { top: 26, height: 50, width: 36 },
  top: { top: 27, height: 44, width: 32 },
  bottom: { top: 55, height: 50, width: 27 },
  dress: { top: 27, height: 66, width: 38 },
};

export const SHAPES = {
  outer: [
    { d: 'M58 14 L100 4 L142 14 L176 36 L190 168 L166 172 L152 78 L150 252 L50 252 L48 78 L34 172 L10 168 L24 36 Z', fill: 'main' },
    { d: 'M100 4 L84 70 L100 150 L116 70 Z', fill: 'dark' },
    { d: 'M100 4 L58 14 L74 72 L84 70 Z', fill: 'light' },
    { d: 'M100 4 L142 14 L126 72 L116 70 Z', fill: 'light' },
  ],
  top: [
    { d: 'M62 14 L100 8 L138 14 L170 34 L182 150 L160 154 L148 70 L146 214 L54 214 L52 70 L40 154 L18 150 L30 34 Z', fill: 'main' },
    { d: 'M97 8 L103 8 L106 214 L94 214 Z', fill: 'dark' },
    { circle: [100, 70, 3.5], fill: 'dark' },
    { circle: [100, 110, 3.5], fill: 'dark' },
    { circle: [100, 150, 3.5], fill: 'dark' },
  ],
  bottom: [
    { d: 'M60 8 L140 8 L148 110 L134 252 L104 252 L100 70 L96 252 L66 252 L52 110 Z', fill: 'main' },
    { d: 'M60 8 L140 8 L141 26 L59 26 Z', fill: 'dark' },
    { d: 'M99 26 L101 26 L102 72 L98 72 Z', fill: 'dark' },
  ],
  dress: [
    { d: 'M76 6 L88 6 L100 36 L112 6 L124 6 L130 70 L176 254 L24 254 L70 70 Z', fill: 'main' },
    { d: 'M70 70 L130 70 L132 86 L68 86 Z', fill: 'light' },
  ],
};

export function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const target = amount < 0 ? 0 : 255;
  const p = Math.abs(amount);
  const mix = (c) => Math.round(c * (1 - p) + target * p);
  const r = mix((n >> 16) & 255);
  const g = mix((n >> 8) & 255);
  const b = mix(n & 255);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function fillFor(role, color) {
  if (role === 'dark') return shade(color, -0.28);
  if (role === 'light') return shade(color, 0.2);
  return color;
}

// Versi string dipakai untuk menggambar siluet ke canvas saat "Capture Look".
export function garmentSvgMarkup(type, color) {
  const inner = (SHAPES[type] || [])
    .map((s) =>
      s.circle
        ? `<circle cx="${s.circle[0]}" cy="${s.circle[1]}" r="${s.circle[2]}" fill="${fillFor(s.fill, color)}"/>`
        : `<path d="${s.d}" fill="${fillFor(s.fill, color)}"/>`
    )
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260" preserveAspectRatio="none">${inner}</svg>`;
}
