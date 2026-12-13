import { useCallback, useRef, useState } from 'react';
import {
  Bookmark,
  Circle,
  Flame,
  Lock,
  Maximize,
  Minus,
  Plus,
  Ruler,
  RotateCcw,
  RotateCw,
  Scissors,
  UserRound,
  Waves,
  WandSparkles,
  ChevronDown,
} from 'lucide-react';
import { mockProducts } from '../../data/mockProduct';
import { findProduct, getFit, getGarment } from '../../data/garments';
import { HAIR_STYLES, SKIN_TONES } from '../../data/avatarOptions';
import AvatarScene from './AvatarScene';
import TryOnPanel, { PurchaseActions } from './TryOnPanel';

const HAIR_ICONS = { waves: Waves, bun: Circle, bob: UserRound, cropped: Scissors };
const ANGLE_NAMES = ['Front', 'Side', 'Back', 'Side'];
const CM_PER_IN = 2.54;
const LB_PER_KG = 2.2046;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

function FitInput({ label, value, unit, min, max, onCommit }) {
  const shown = unit === 'metric' ? value : +(value / CM_PER_IN).toFixed(1);
  const [text, setText] = useState(null);
  const commit = () => {
    const n = parseFloat(text);
    if (Number.isFinite(n)) {
      const cm = unit === 'metric' ? n : n * CM_PER_IN;
      onCommit(clamp(Math.round(cm), min, max));
    }
    setText(null);
  };
  return (
    <label className="rounded-2xl bg-white px-3 py-2">
      <span className="block text-[11px] font-semibold text-rewear-charcoal/55">{label}</span>
      <span className="flex items-baseline gap-1">
        <input
          type="number"
          inputMode="decimal"
          value={text ?? shown}
          onChange={(e) => setText(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
          className="w-14 bg-transparent font-heading text-sm font-bold outline-none"
        />
        <span className="text-xs text-rewear-charcoal/55">{unit === 'metric' ? 'cm' : 'in'}</span>
      </span>
    </label>
  );
}

export default function AvatarFitting({
  profile,
  onSaveProfile,
  outfit,
  onWear,
  onToggleWear,
  selected,
  wishlist,
  cart,
  onAddToCart,
  notify,
}) {
  const [draft, setDraft] = useState(profile);
  const [unit, setUnit] = useState('metric');
  const [fitOpen, setFitOpen] = useState(true);
  const [angle, setAngle] = useState(0);
  const [zoom, setZoom] = useState(1.15);
  const [heatOn, setHeatOn] = useState(false);
  const [tab, setTab] = useState('wishlist');
  const [dragging, setDragging] = useState(false);
  const sceneApi = useRef(null);
  const cardRef = useRef(null);
  const onReady = useCallback((api) => {
    sceneApi.current = api;
  }, []);

  const dirty = JSON.stringify(draft) !== JSON.stringify(profile);
  const topItem = findProduct(outfit.top);
  const bottomItem = findProduct(outfit.bottom);
  const topIsDress = topItem && getGarment(topItem).type === 'dress';
  const wornIds = [outfit.top, topIsDress ? null : outfit.bottom].filter(Boolean);
  const fit = selected ? getFit(profile, selected) : null;
  const topFit = topItem ? getFit(profile, topItem) : null;

  const set = (key) => (value) => setDraft((d) => ({ ...d, [key]: value }));
  const heightShown = unit === 'metric' ? `${draft.height} cm` : `${(draft.height / CM_PER_IN).toFixed(1)} in`;
  const weightShown = unit === 'metric' ? `${draft.weight} kg` : `${Math.round(draft.weight * LB_PER_KG)} lbs`;

  const rotateTo = (deg) => {
    setAngle(deg);
    sceneApi.current?.setAngle(deg);
  };
  const rotateBy = (deg) => sceneApi.current?.rotateBy(deg);

  const apply = () => {
    onSaveProfile(draft);
    notify('Avatar diperbarui. Ukuran tubuh disimpan di browser kamu.');
  };

  const saveSnapshot = () => {
    try {
      const key = 'rewear.fitSnapshots';
      const list = JSON.parse(localStorage.getItem(key) || '[]');
      list.push({ date: new Date().toISOString(), profile, outfit });
      localStorage.setItem(key, JSON.stringify(list.slice(-20)));
      notify('Fit snapshot tersimpan di profil (browser ini).');
    } catch {
      notify('Snapshot tidak bisa disimpan: penyimpanan browser diblokir.');
    }
  };

  const toggleFullscreen = () => {
    const el = cardRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.();
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const id = e.dataTransfer.getData('text/plain');
    if (findProduct(id)) onWear(id);
  };

  const tabs = [
    { key: 'wishlist', label: 'Saved Wishlist', count: wishlist.length },
    { key: 'catalog', label: 'Catalog Picks' },
  ];
  const items = tab === 'wishlist' ? mockProducts.filter((p) => wishlist.includes(p.id)) : mockProducts;

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr_360px]">
      {/* ===== Kiri: Body profile ===== */}
      <aside className="rounded-3xl border border-rewear-border bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between gap-3 border-b border-rewear-border pb-4">
          <h2 className="flex items-center gap-2 font-heading text-lg font-bold leading-tight">
            <UserRound className="h-5 w-5 text-rewear-primary" />
            Your Body Profile
          </h2>
          <div className="flex rounded-full bg-rewear-sand p-1 text-[11px] font-bold">
            {[
              ['metric', 'cm / kg'],
              ['imperial', 'in / lbs'],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setUnit(key)}
                className={`rounded-full px-2.5 py-1 transition ${
                  unit === key ? 'bg-rewear-primary text-white' : 'text-rewear-charcoal/70'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {[
          ['Height', draft.height, 140, 205, heightShown, 'height'],
          ['Weight', draft.weight, 40, 140, weightShown, 'weight'],
        ].map(([label, value, min, max, shown, key]) => (
          <div key={key} className="mt-5">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor={`rw-${key}`} className="font-semibold">
                {label}
              </label>
              <span className="rounded-full bg-rewear-sand px-3 py-1 text-xs font-bold">{shown}</span>
            </div>
            <input
              id={`rw-${key}`}
              type="range"
              min={min}
              max={max}
              value={value}
              onChange={(e) => set(key)(Number(e.target.value))}
              className="mt-2 w-full accent-rewear-primary"
            />
            <div className="flex justify-between text-[11px] text-rewear-charcoal/50">
              <span>{unit === 'metric' ? `${min} ${key === 'height' ? 'cm' : 'kg'}` : key === 'height' ? `${(min / CM_PER_IN).toFixed(0)} in` : `${Math.round(min * LB_PER_KG)} lbs`}</span>
              <span>{unit === 'metric' ? `${max} ${key === 'height' ? 'cm' : 'kg'}` : key === 'height' ? `${(max / CM_PER_IN).toFixed(0)} in` : `${Math.round(max * LB_PER_KG)} lbs`}</span>
            </div>
          </div>
        ))}

        <div className="mt-5 rounded-3xl bg-rewear-cream p-3">
          <button
            onClick={() => setFitOpen((o) => !o)}
            className="flex w-full items-center justify-between px-1 py-1 font-heading text-sm font-bold"
            aria-expanded={fitOpen}
          >
            <span className="flex items-center gap-2">
              <Ruler className="h-4 w-4" /> Detailed Fit Points
            </span>
            <ChevronDown className={`h-4 w-4 transition ${fitOpen ? 'rotate-180' : ''}`} />
          </button>
          {fitOpen && (
            <div className="mt-2 grid grid-cols-2 gap-2">
              <FitInput label="Bust / Chest" value={draft.chest} unit={unit} min={70} max={140} onCommit={set('chest')} />
              <FitInput label="Natural Waist" value={draft.waist} unit={unit} min={50} max={130} onCommit={set('waist')} />
              <FitInput label="Hips / Thigh" value={draft.hips} unit={unit} min={70} max={150} onCommit={set('hips')} />
              <FitInput label="Shoulder Span" value={draft.shoulder} unit={unit} min={34} max={56} onCommit={set('shoulder')} />
            </div>
          )}
        </div>

        <p className="mt-5 text-sm font-semibold">Skin Tone Preset</p>
        <div className="mt-2 flex gap-2.5">
          {SKIN_TONES.map((tone, i) => (
            <button
              key={tone}
              onClick={() => set('skin')(i)}
              aria-label={`Skin tone ${i + 1}`}
              aria-pressed={draft.skin === i}
              style={{ backgroundColor: tone }}
              className={`h-8 w-8 rounded-full ring-offset-2 transition ${
                draft.skin === i ? 'ring-2 ring-rewear-primary' : 'ring-1 ring-black/10'
              }`}
            />
          ))}
        </div>

        <p className="mt-5 text-sm font-semibold">Hairstyle Silhouette</p>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {HAIR_STYLES.map(({ id, label }) => {
            const Icon = HAIR_ICONS[id];
            return (
              <button
                key={id}
                onClick={() => set('hair')(id)}
                aria-pressed={draft.hair === id}
                className={`flex flex-col items-center gap-1 rounded-2xl border py-2.5 text-[11px] font-semibold transition ${
                  draft.hair === id
                    ? 'border-rewear-primary bg-rewear-primary/10 text-rewear-primary'
                    : 'border-rewear-border hover:border-rewear-primary/40'
                }`}
              >
                <Icon className="h-5 w-5" />
                {label}
              </button>
            );
          })}
        </div>

        <button
          onClick={apply}
          disabled={!dirty}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-rewear-charcoal py-3 text-sm font-bold text-white transition hover:bg-rewear-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          <WandSparkles className="h-4 w-4" />
          Update 3D Avatar Fit
        </button>
        {dirty && <p className="mt-2 text-center text-[11px] font-semibold text-rewear-tertiary">Perubahan belum diterapkan</p>}
        <p className="mt-3 flex gap-2 text-[11px] leading-relaxed text-rewear-charcoal/60">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          Measurements are stored only in this browser. Never shared publicly.
        </p>
      </aside>

      {/* ===== Tengah: Avatar 3D ===== */}
      <section
        ref={cardRef}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`flex flex-col rounded-3xl border bg-rewear-sand/70 p-4 shadow-xs transition ${
          dragging ? 'border-rewear-primary ring-2 ring-rewear-primary' : 'border-rewear-border'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold shadow-xs">
            <span className="h-2 w-2 rounded-full bg-rewear-secondary" />
            Parametric 3D mesh
            {fit && <span className="font-medium text-rewear-charcoal/70">• Fit score {fit.score}%</span>}
          </span>
          <button
            onClick={toggleFullscreen}
            aria-label="Fullscreen"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-xs hover:bg-rewear-cream"
          >
            <Maximize className="h-4 w-4" />
          </button>
        </div>

        <div className="relative mt-3 min-h-[460px] flex-1 overflow-hidden rounded-2xl border-2 border-dashed border-rewear-primary/25 bg-gradient-to-b from-[#EFE6DB] to-[#D9CBBB] sm:min-h-[560px]">
          <AvatarScene
            profile={profile}
            topItem={topItem}
            bottomItem={bottomItem && !topIsDress ? bottomItem : null}
            heatOn={heatOn}
            zoom={zoom}
            onReady={onReady}
            onAngle={setAngle}
          />
          {topFit?.shoulderLabel && (
            <span className="pointer-events-none absolute top-[27%] left-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-rewear-secondary" />
              {topFit.shoulderLabel}
            </span>
          )}
          {fit && (
            <span className="pointer-events-none absolute top-[52%] right-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-rewear-secondary" />
              {fit.key} Ease: {fit.easeText}
            </span>
          )}
          {!topItem && !bottomItem && (
            <p className="pointer-events-none absolute inset-x-0 top-6 text-center text-xs font-semibold text-rewear-charcoal/60">
              Drag a piece from the right panel onto the avatar
            </p>
          )}
          <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-semibold text-white">
            <RotateCw className="h-3 w-3" />
            {angle}° • {ANGLE_NAMES[Math.round(angle / 90) % 4]} Silhouette
          </div>
          {heatOn && (
            <div className="pointer-events-none absolute right-3 bottom-3 flex gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold">
              {[
                ['#D9534F', 'Tight'],
                ['#7FA07A', 'Good'],
                ['#6F8FB5', 'Loose'],
              ].map(([c, l]) => (
                <span key={l} className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c }} />
                  {l}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-3 rounded-2xl bg-white p-3 shadow-xs">
          <div className="flex items-center gap-3">
            <button
              onClick={() => rotateBy(-45)}
              aria-label="Rotate left"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rewear-border hover:bg-rewear-sand"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex justify-between text-[11px] font-semibold text-rewear-charcoal/60">
                <span>0° Front</span>
                <span>90° Side</span>
                <span>180° Back</span>
                <span>270° Side</span>
              </div>
              <input
                type="range"
                min={0}
                max={359}
                value={angle}
                onChange={(e) => rotateTo(Number(e.target.value))}
                aria-label="Rotate avatar"
                className="mt-1 w-full accent-rewear-primary"
              />
            </div>
            <button
              onClick={() => rotateBy(45)}
              aria-label="Rotate right"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rewear-border hover:bg-rewear-sand"
            >
              <RotateCw className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <button
              onClick={() => setHeatOn((h) => !h)}
              aria-pressed={heatOn}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                heatOn ? 'bg-rewear-primary text-white' : 'bg-rewear-secondary/15 text-rewear-charcoal'
              }`}
            >
              <Flame className="h-3.5 w-3.5" /> Tension Heatmap
            </button>
            <div className="flex items-center rounded-full bg-rewear-sand">
              <button
                onClick={() => setZoom((z) => clamp(+(z - 0.2).toFixed(2), 0.7, 2))}
                aria-label="Zoom out"
                className="flex h-8 w-9 items-center justify-center"
              >
                <Minus className="h-4 w-4" />
              </button>
              <button
                onClick={() => setZoom((z) => clamp(+(z + 0.2).toFixed(2), 0.7, 2))}
                aria-label="Zoom in"
                className="flex h-8 w-9 items-center justify-center"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <span className="ml-auto hidden text-[11px] text-rewear-charcoal/50 sm:block">Drag the avatar to rotate</span>
          </div>
        </div>
      </section>

      {/* ===== Kanan: Daftar pakaian ===== */}
      <TryOnPanel
        tabs={tabs}
        activeTab={tab}
        onTab={setTab}
        items={items}
        wornIds={wornIds}
        selectedId={selected?.id}
        onWear={onToggleWear}
        hint="Drag to try — or tap an item"
        emptyText="Wishlist masih kosong. Simpan item dari Explore atau lihat Catalog Picks."
      >
        {fit && (
          <div className="mt-4 rounded-2xl border border-rewear-secondary/40 bg-rewear-secondary/10 p-3">
            <p className="flex items-center gap-1.5 text-xs font-bold text-rewear-secondary">
              <Ruler className="h-3.5 w-3.5" /> Fit Analysis
            </p>
            <p className="mt-1 text-xs leading-relaxed">{fit.verdict}</p>
          </div>
        )}
        <PurchaseActions
          product={selected}
          inCart={selected ? cart.some((c) => c.id === selected.id) : false}
          wishlisted={false}
          onAddToCart={() => onAddToCart(selected)}
          onToggleWishlist={saveSnapshot}
          secondaryLabel="Save Fit Snapshot to Profile"
          secondaryIcon={<Bookmark className="h-4 w-4" />}
        />
      </TryOnPanel>
    </div>
  );
}
