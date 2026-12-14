import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Box, Camera, ChevronRight, Leaf, Upload } from 'lucide-react';
import Footer from '../components/Footer';
import CameraFitting from '../components/tryon/CameraFitting';
import useBodyProfile from '../hooks/useBodyProfile';
import { findProduct, getGarment } from '../data/garments';

// three.js cukup berat, jadi hanya dimuat saat mode avatar dibuka.
const AvatarFitting = lazy(() => import('../components/tryon/AvatarFitting'));

const MODES = [
  { key: 'live', label: 'Live Camera Mode', Icon: Camera },
  { key: 'upload', label: 'Upload Photo Mode', Icon: Upload },
  { key: 'avatar', label: '3D Custom Avatar Mode', Icon: Box },
];

const HEADERS = {
  camera: {
    title: 'AI Virtual Fitting Room',
    badge: 'Beta Preview',
    text: 'Drag and drop any preloved piece onto your camera view to check the fit before you buy.',
  },
  avatar: {
    title: '3D Avatar Virtual Fitting Studio',
    badge: '3D Parametric Avatar',
    text: 'Customize your 3D body proportions and drag-and-drop preloved clothes to inspect the fit from every angle.',
  },
};

function initialOutfit(item) {
  const outfit = { top: 'RW-8942', bottom: 'RW-8503' };
  if (item) outfit[getGarment(item).slot] = item.id;
  return outfit;
}

export default function VirtualTryOn({
  wishlist = [],
  onToggleWishlist,
  cart = [],
  onAddToCart,
}) {
  const [params, setParams] = useSearchParams();
  const location = useLocation();

  const modeParam = params.get('mode');
  const mode =
    modeParam === 'avatar' || modeParam === 'upload' ? modeParam : 'live';

  const [outfit, setOutfit] = useState(() =>
    initialOutfit(findProduct(params.get('item')))
  );
  const [selectedId, setSelectedId] = useState(
    () => params.get('item') || 'RW-8942'
  );
  const [profile, saveProfile] = useBodyProfile();
  const [profileOverride, setProfileOverride] = useState(
    () => location.state?.bodyProfile || null
  );
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!notice) return undefined;
    const t = setTimeout(() => setNotice(''), 3200);
    return () => clearTimeout(t);
  }, [notice]);

  const effectiveProfile = useMemo(() => {
    if (!profileOverride) return profile;
    return {
      ...profile,
      height: profileOverride.height ?? profile?.height,
      weight: profileOverride.weight ?? profile?.weight,
      heightCm: profileOverride.height ?? profile?.heightCm,
      weightKg: profileOverride.weight ?? profile?.weightKg,
    };
  }, [profile, profileOverride]);

  const handleSaveProfile = useCallback(
    (updater) => {
      setProfileOverride(null);
      saveProfile?.(updater);
    },
    [saveProfile]
  );

  const handleSelectMode = (nextMode) => {
    const nextParams = new URLSearchParams(params);
    if (nextMode === 'live') {
      nextParams.delete('mode');
    } else {
      nextParams.set('mode', nextMode);
    }
    setParams(nextParams, { replace: true });
  };

  const notify = useCallback((msg) => setNotice(msg), []);
  const selected = findProduct(selectedId);

  const wear = (id) => {
    const product = findProduct(id);
    if (!product) return;
    setOutfit((o) => ({ ...o, [getGarment(product).slot]: id }));
    setSelectedId(id);
  };

  const toggleWear = (id) => {
    const product = findProduct(id);
    if (!product) return;
    const slot = getGarment(product).slot;
    if (outfit[slot] === id) setOutfit((o) => ({ ...o, [slot]: null }));
    else wear(id);
    setSelectedId(id);
  };

  const clear = () => setOutfit({ top: null, bottom: null });

  const addToCart = (product) => {
    if (!product) return;
    if (cart.some((c) => c.id === product.id)) {
      notify('Item ini sudah ada di keranjang.');
      return;
    }
    const added = onAddToCart?.(product);
    if (added) {
      notify(`${product.title} ditambahkan ke keranjang.`);
    }
  };

  const toggleWishlist = (id) => {
    onToggleWishlist?.(id);
    notify(
      wishlist.includes(id)
        ? 'Dihapus dari wishlist.'
        : 'Look tersimpan ke wishlist.'
    );
  };

  const header = HEADERS[mode === 'avatar' ? 'avatar' : 'camera'];

  return (
    <div className="min-h-screen bg-rewear-cream text-rewear-charcoal">
      <div className="mx-auto max-w-[1400px] px-6 pt-6 pb-4">
        <nav
          className="flex items-center gap-1.5 text-xs font-medium text-rewear-charcoal/70"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="hover:text-rewear-primary">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/explore" className="hover:text-rewear-primary">
            Explore Catalog
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-rewear-primary">
            {mode === 'avatar'
              ? 'Virtual Fitting Studio'
              : 'AI Virtual Try-On'}
          </span>
        </nav>

        <div className="mt-5 flex flex-col gap-4 border-b border-rewear-border pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {header.title}
              </h1>
              <span className="rounded-full bg-rewear-secondary/20 px-3 py-1 text-xs font-bold text-rewear-secondary">
                {header.badge}
              </span>
            </div>
            <p className="mt-2 max-w-2xl text-sm text-rewear-charcoal/70 sm:text-base">
              {header.text}
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1 rounded-full bg-rewear-sand p-1.5"
            role="tablist"
            aria-label="Fitting mode"
          >
            {MODES.map(({ key, label, Icon }) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={mode === key}
                onClick={() => handleSelectMode(key)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  mode === key
                    ? 'bg-rewear-primary text-white shadow-xs'
                    : 'text-rewear-charcoal/70 hover:text-rewear-charcoal'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-6 pb-4">
        {mode === 'avatar' ? (
          <Suspense
            fallback={
              <div className="flex h-96 items-center justify-center rounded-3xl border border-rewear-border bg-white text-sm font-semibold text-rewear-charcoal/60">
                Loading 3D studio…
              </div>
            }
          >
            <AvatarFitting
              profile={effectiveProfile}
              onSaveProfile={handleSaveProfile}
              outfit={outfit}
              onWear={wear}
              onToggleWear={toggleWear}
              selected={selected}
              wishlist={wishlist}
              cart={cart}
              onAddToCart={addToCart}
              notify={notify}
            />
          </Suspense>
        ) : (
          <CameraFitting
            key={mode}
            source={mode}
            profile={effectiveProfile}
            outfit={outfit}
            onWear={wear}
            onToggleWear={toggleWear}
            onClear={clear}
            selected={selected}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            cart={cart}
            onAddToCart={addToCart}
            notify={notify}
          />
        )}

        <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-rewear-secondary/30 bg-rewear-secondary/10 p-5 sm:flex-row sm:items-center">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rewear-secondary text-white">
            <Leaf className="h-5 w-5" />
          </span>
          <div className="flex-1">
            <p className="font-heading text-xs font-bold tracking-widest text-rewear-secondary uppercase">
              Mindful circular shopping
            </p>
            <p className="mt-1 text-sm">
              Trying on virtually helps you pick the right size first — fewer
              returns, and preloved pieces stay in circulation.
            </p>
          </div>
          <Link
            to="/explore"
            className="text-sm font-bold text-rewear-primary hover:underline"
          >
            Back to Explore →
          </Link>
        </div>
      </div>

      {notice && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-rewear-charcoal px-5 py-3 text-sm font-semibold text-white shadow-lg"
        >
          {notice}
        </div>
      )}

      <Footer />
    </div>
  );
}