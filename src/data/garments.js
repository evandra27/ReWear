import { mockProducts } from './mockProduct';

// Metadata tampilan per produk (warna kain, slot pakaian, gaya potongan).
// slot 'top'    -> outer / atasan / dress   (satu per outfit)
// slot 'bottom' -> bawahan
const GARMENT_META = {
  'RW-8942': { type: 'outer', slot: 'top', color: '#8B8466', style: 'Relaxed' },
  'RW-8711': { type: 'top', slot: 'top', color: '#D9C7A8', style: 'Regular' },
  'RW-8503': { type: 'bottom', slot: 'bottom', color: '#2F3B5A', style: 'Structured' },
  'RW-8320': { type: 'dress', slot: 'top', color: '#C9704F', style: 'Fitted' },
};

const FALLBACK_BY_CATEGORY = {
  Outerwear: { type: 'outer', slot: 'top', color: '#8B8466', style: 'Relaxed' },
  Knitwear: { type: 'top', slot: 'top', color: '#D9C7A8', style: 'Regular' },
  Denim: { type: 'bottom', slot: 'bottom', color: '#2F3B5A', style: 'Structured' },
  Dresses: { type: 'dress', slot: 'top', color: '#C9704F', style: 'Fitted' },
};

export function getGarment(product) {
  return (
    GARMENT_META[product.id] ||
    FALLBACK_BY_CATEGORY[product.category] || {
      type: 'top',
      slot: 'top',
      color: '#999999',
      style: 'Regular',
    }
  );
}

export const findProduct = (id) => mockProducts.find((p) => p.id === id) || null;

export const num = (value) => {
  const n = parseFloat(value);
  return Number.isFinite(n) ? n : null;
};

// Ease ideal (cm) antara ukuran pakaian dan tubuh, per jenis pakaian.
const IDEAL_EASE = { outer: 16, top: 10, bottom: 4, dress: 0 };

const heatColorFor = (deviation) => {
  if (deviation < -6) return '#D9534F'; // terlalu ketat
  if (deviation < -2) return '#E8A04A'; // agak ketat
  if (deviation <= 10) return '#7FA07A'; // pas
  return '#6F8FB5'; // longgar
};

const labelFor = (ease) => {
  if (ease < 2) return 'Snug';
  if (ease < 8) return 'Fitted';
  if (ease < 14) return 'Regular';
  return 'Relaxed';
};

// Estimasi kecocokan berbasis aturan sederhana dari ukuran produk vs profil tubuh.
// Ini perkiraan, bukan hasil AI.
export function getFit(profile, product) {
  const g = getGarment(product);
  const m = product.measurements || {};
  const useWaist = g.type === 'bottom';
  const garmentCirc = useWaist ? num(m.waist) : num(m.chest);
  const bodyCirc = useWaist ? profile.waist : profile.chest;
  const key = useWaist ? 'Waist' : 'Chest';
  const ideal = IDEAL_EASE[g.type] ?? 8;

  const ease = garmentCirc == null ? ideal : Math.round(garmentCirc - bodyCirc);
  const deviation = ease - ideal;
  const score = Math.round(Math.min(98, Math.max(35, 100 - Math.abs(deviation) * 2)));
  const label = labelFor(ease);
  const easeText = `${ease >= 0 ? '+' : ''}${ease}cm`;

  let verdict;
  if (deviation < -6) {
    verdict = `Size ${product.size} runs snug on you (${key.toLowerCase()} ease ${easeText}). Consider sizing up.`;
  } else if (deviation > 10) {
    verdict = `Size ${product.size} will feel oversized (${key.toLowerCase()} ease ${easeText}). Consider sizing down.`;
  } else {
    verdict = `Based on your ${profile.height}cm height and ${key.toLowerCase()} measurement, Size ${product.size} gives a ${label.toLowerCase()} fit (${easeText}).`;
  }

  let shoulderLabel = null;
  const garmentShoulder = num(m.shoulder);
  if (garmentShoulder != null) {
    const delta = garmentShoulder - profile.shoulder;
    shoulderLabel =
      delta >= 1.5 ? 'Natural Dropped Shoulder' : delta <= -1 ? 'Tight Shoulder' : 'Shoulder Aligned';
  }

  return {
    key,
    ease,
    easeText,
    label,
    score,
    verdict,
    shoulderLabel,
    heatColor: heatColorFor(deviation),
    garmentLength: num(m.length),
    garmentShoulder,
  };
}
