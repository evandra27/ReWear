import { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Download,
  Heart,
  Maximize,
  Ruler,
  RotateCcw,
  Upload,
  Video,
  Hand,
} from 'lucide-react';
import { mockProducts } from '../../data/mockProduct';
import { findProduct, getFit, getGarment } from '../../data/garments';
import GarmentSilhouette from './GarmentSilhouette';
import { GARMENT_PLACEMENT, garmentSvgMarkup } from '../../data/garmentShapes';
import TryOnPanel, { PurchaseActions } from './TryOnPanel';

const CAMERA_MESSAGES = {
  starting: 'Meminta izin kamera…',
  denied: 'Kamera tidak bisa diakses. Izinkan kamera di browser, atau pakai Upload Photo Mode.',
  unsupported: 'Browser ini tidak mendukung kamera. Pakai Upload Photo Mode.',
};

function drawCover(ctx, el, sw, sh, w, h, mirror) {
  const scale = Math.max(w / sw, h / sh);
  const dw = sw * scale;
  const dh = sh * scale;
  ctx.save();
  if (mirror) {
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(el, (w - dw) / 2, (h - dh) / 2, dw, dh);
  ctx.restore();
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export default function CameraFitting({
  source,
  profile,
  outfit,
  onWear,
  onToggleWear,
  onClear,
  selected,
  wishlist,
  onToggleWishlist,
  cart,
  onAddToCart,
  notify,
}) {
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const fileRef = useRef(null);
  const [camState, setCamState] = useState('starting');
  const [photoUrl, setPhotoUrl] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [snapshot, setSnapshot] = useState(null);
  const [tab, setTab] = useState('viewing');

  // Kamera hanya menyala di Live mode dan selalu dimatikan saat keluar.
  useEffect(() => {
    if (source !== 'live') return undefined;
    let cancelled = false;
    let stream = null;
    (async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        if (!cancelled) setCamState('unsupported');
        return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        const video = videoRef.current;
        if (video) {
          video.srcObject = stream;
          await video.play().catch(() => {});
        }
        setCamState('on');
      } catch {
        if (!cancelled) setCamState('denied');
      }
    })();
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [source]);

  useEffect(() => () => photoUrl && URL.revokeObjectURL(photoUrl), [photoUrl]);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoUrl(URL.createObjectURL(file));
  };

  const topProduct = findProduct(outfit.top);
  const topIsDress = topProduct && getGarment(topProduct).type === 'dress';
  const worn = [topIsDress ? null : findProduct(outfit.bottom), topProduct].filter(Boolean);
  const wornIds = worn.map((p) => p.id);
  const hasMedia = source === 'live' ? camState === 'on' : Boolean(photoUrl);
  const fit = selected ? getFit(profile, selected) : null;

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const id = e.dataTransfer.getData('text/plain');
    if (findProduct(id)) onWear(id);
  };

  const capture = async () => {
    const frame = frameRef.current;
    if (!frame) return;
    const w = frame.clientWidth * 2;
    const h = frame.clientHeight * 2;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#E9DDD2');
    bg.addColorStop(1, '#BFA79A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    if (source === 'live' && camState === 'on' && videoRef.current?.videoWidth) {
      const v = videoRef.current;
      drawCover(ctx, v, v.videoWidth, v.videoHeight, w, h, true);
    } else if (source === 'upload' && photoUrl) {
      const img = await loadImage(photoUrl);
      drawCover(ctx, img, img.naturalWidth, img.naturalHeight, w, h, false);
    }

    for (const product of worn) {
      const g = getGarment(product);
      const place = GARMENT_PLACEMENT[g.type];
      const svg = await loadImage(
        `data:image/svg+xml;charset=utf-8,${encodeURIComponent(garmentSvgMarkup(g.type, g.color))}`
      );
      const gw = (place.width / 100) * w;
      const gh = (place.height / 100) * h;
      ctx.globalAlpha = 0.93;
      ctx.drawImage(svg, (w - gw) / 2, (place.top / 100) * h, gw, gh);
      ctx.globalAlpha = 1;
    }

    setSnapshot(canvas.toDataURL('image/png'));
    notify('Look tersimpan. Klik Download untuk menyimpan gambarnya.');
  };

  const toggleFullscreen = () => {
    const el = frameRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.();
  };

  const tabs = [
    { key: 'viewing', label: 'Currently Viewing' },
    { key: 'wishlist', label: 'My Wishlist', count: wishlist.length },
    { key: 'cart', label: 'Cart Items', count: cart.length },
  ];
  const items =
    tab === 'wishlist'
      ? mockProducts.filter((p) => wishlist.includes(p.id))
      : tab === 'cart'
        ? cart
        : mockProducts;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <div>
        <div
          ref={frameRef}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#E9DDD2] to-[#BFA79A] shadow-sm ring-2 transition ${
            dragging ? 'ring-rewear-primary' : 'ring-transparent'
          }`}
        >
          {/* Media: kamera, foto upload, atau siluet pengganti */}
          {source === 'live' && (
            <video
              ref={videoRef}
              playsInline
              muted
              className={`absolute inset-0 h-full w-full -scale-x-100 object-cover ${
                camState === 'on' ? '' : 'invisible'
              }`}
            />
          )}
          {source === 'upload' && photoUrl && (
            <img src={photoUrl} alt="Foto kamu" className="absolute inset-0 h-full w-full object-cover" />
          )}
          {!hasMedia && (
            <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <circle cx="200" cy="58" r="23" fill="#fff" fillOpacity=".35" />
              <path
                d="M188 82 L212 82 L214 96 Q252 100 262 124 L272 220 L254 222 L250 150 L246 300 L154 300 L150 150 L146 222 L128 220 L138 124 Q148 100 186 96 Z"
                fill="#fff"
                fillOpacity=".3"
              />
            </svg>
          )}

          {/* Pesan status kamera / upload */}
          {!hasMedia && (
            <div className="absolute inset-x-0 top-20 flex justify-center px-6">
              {source === 'upload' ? (
                <button
                  onClick={() => fileRef.current?.click()}
                  className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-rewear-primary shadow-sm hover:bg-rewear-cream"
                >
                  <Upload className="h-4 w-4" /> Upload full-body photo
                </button>
              ) : (
                <p className="max-w-sm rounded-2xl bg-white/90 px-4 py-2 text-center text-xs font-medium shadow-xs">
                  {CAMERA_MESSAGES[camState]}
                </p>
              )}
            </div>
          )}
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />

          {/* Overlay pakaian */}
          {worn.map((product) => {
            const g = getGarment(product);
            const place = GARMENT_PLACEMENT[g.type];
            return (
              <GarmentSilhouette
                key={product.id}
                type={g.type}
                color={g.color}
                className="pointer-events-none absolute opacity-95 drop-shadow-md"
                style={{
                  left: `${(100 - place.width) / 2}%`,
                  top: `${place.top}%`,
                  width: `${place.width}%`,
                  height: `${place.height}%`,
                }}
              />
            );
          })}

          {/* Status chips */}
          <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold shadow-xs">
            <span className={`h-2 w-2 rounded-full ${hasMedia ? 'bg-rewear-secondary' : 'bg-rewear-tertiary'}`} />
            {source === 'live' ? 'Camera' : 'Photo'} {hasMedia ? 'active' : 'waiting'}
            {fit && <span className="font-medium text-rewear-charcoal/70">• Fit score: {fit.score}%</span>}
          </div>

          {/* Label ukuran: ukuran tubuh kamu vs ukuran pakaian */}
          {fit && worn.length > 0 && (
            <>
              <span className="absolute top-[22%] left-[22%] hidden items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold tracking-wide shadow-xs sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-rewear-primary" />
                YOUR SHOULDER {profile.shoulder}CM
              </span>
              {fit.garmentShoulder && (
                <span className="absolute top-[22%] right-[22%] hidden items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold tracking-wide shadow-xs sm:flex">
                  GARMENT SHOULDER {fit.garmentShoulder}CM
                  <span className="h-1.5 w-1.5 rounded-full bg-rewear-primary" />
                </span>
              )}
              <span className="absolute bottom-[22%] left-[22%] hidden items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold shadow-xs sm:flex">
                <Ruler className="h-3 w-3" />
                {fit.garmentLength ? `Garment length: ${fit.garmentLength}cm` : `${fit.key} ease ${fit.easeText}`}
              </span>
              <span className="absolute bottom-[22%] left-[48%] hidden items-center gap-1.5 rounded-full bg-rewear-secondary/90 px-3 py-1 text-[10px] font-semibold text-white shadow-xs sm:flex">
                {fit.label} fit • {fit.easeText}
              </span>
            </>
          )}

          {/* Prompt drop */}
          {(dragging || worn.length === 0) && (
            <div className="pointer-events-none absolute inset-x-0 top-[48%] flex justify-center">
              <span className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold shadow-md">
                <Hand className="h-4 w-4 text-rewear-primary" />
                Drop clothing item here to try on
              </span>
            </div>
          )}

          {/* Bar kontrol bawah */}
          <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center gap-2 rounded-full bg-white/90 p-2 shadow-sm backdrop-blur-sm sm:inset-x-5 sm:bottom-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rewear-sand">
              <Video className="h-4 w-4" />
            </span>
            <button
              onClick={onClear}
              className="flex items-center gap-1.5 rounded-full bg-rewear-sand px-4 py-2 text-xs font-bold transition hover:bg-rewear-border"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Switch / Clear
            </button>
            <span className="min-w-0 flex-1 truncate rounded-full bg-rewear-secondary/15 px-4 py-2 text-xs font-semibold text-rewear-charcoal">
              {fit
                ? `Estimated fit: Size ${selected.size} (${fit.label}) • ${fit.score}% match`
                : 'Select an item to see fit'}
            </span>
            <button
              onClick={capture}
              className="flex items-center gap-1.5 rounded-full bg-rewear-primary px-4 py-2.5 text-xs font-bold text-white transition hover:bg-rewear-primary-dark"
            >
              <Camera className="h-4 w-4" /> Capture Look
            </button>
            <button
              onClick={toggleFullscreen}
              aria-label="Fullscreen"
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-rewear-sand"
            >
              <Maximize className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rewear-border bg-white px-4 py-3 text-xs text-rewear-charcoal/70">
          <span>Garment overlay preview — final fit may differ from the real garment.</span>
          <span className="flex items-center gap-3 font-semibold text-rewear-charcoal">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-rewear-secondary" /> On-device only
            </span>
            <span>No video stored</span>
          </span>
        </div>

        {snapshot && (
          <div className="mt-3 flex items-center gap-4 rounded-2xl border border-rewear-border bg-white p-3">
            <img src={snapshot} alt="Look tersimpan" className="h-20 rounded-lg" />
            <div className="flex-1 text-xs text-rewear-charcoal/70">Snapshot terakhir kamu</div>
            <a
              href={snapshot}
              download="rewear-look.png"
              className="flex items-center gap-1.5 rounded-full bg-rewear-charcoal px-4 py-2 text-xs font-bold text-white hover:bg-rewear-primary"
            >
              <Download className="h-3.5 w-3.5" /> Download
            </a>
          </div>
        )}
      </div>

      <TryOnPanel
        tabs={tabs}
        activeTab={tab}
        onTab={setTab}
        items={items}
        wornIds={wornIds}
        selectedId={selected?.id}
        onWear={onToggleWear}
        hint="Drag any item card onto the camera view, or tap it"
        emptyText={tab === 'cart' ? 'Keranjang masih kosong.' : 'Wishlist masih kosong. Simpan item dari Explore.'}
      >
        {fit && (
          <p className="mt-4 flex gap-2 rounded-xl bg-rewear-sand p-3 text-xs leading-relaxed">
            <Ruler className="mt-0.5 h-4 w-4 shrink-0" />
            {fit.verdict}
          </p>
        )}
        <PurchaseActions
          product={selected}
          inCart={selected ? cart.some((c) => c.id === selected.id) : false}
          wishlisted={selected ? wishlist.includes(selected.id) : false}
          onAddToCart={() => onAddToCart(selected)}
          onToggleWishlist={() => onToggleWishlist(selected.id)}
          secondaryLabel="Save Look to Wishlist"
          secondaryIcon={<Heart className="h-4 w-4" />}
        />
      </TryOnPanel>
    </div>
  );
}
