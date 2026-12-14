import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Sparkles,
  Heart,
  ShoppingBag,
  ShieldCheck,
  Leaf,
  Ruler,
  Check,
  Store,
} from 'lucide-react';
import { mockProducts } from '../data/mockProduct';

const MEASUREMENT_LABELS = {
  chest: 'Lingkar Dada',
  length: 'Panjang',
  shoulder: 'Lebar Bahu',
  waist: 'Lingkar Pinggang',
  thigh: 'Lingkar Paha',
};

export default function ProductDetail({
  user,
  products = mockProducts,
  wishlist = [],
  onToggleWishlist,
  cart = [],
  onAddToCart,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [addedFeedback, setAddedFeedback] = useState(false);

  const product = products.find((item) => item.id === id);

  if (!product) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-rewear-cream px-6 text-center text-rewear-charcoal">
        <h1 className="font-heading text-2xl font-extrabold">
          Produk tidak ditemukan
        </h1>
        <p className="mt-2 text-sm text-rewear-charcoal/70">
          Item preloved ini mungkin sudah terjual atau tautan tidak valid.
        </p>
        <Link
          to="/explore"
          className="mt-6 rounded-full bg-rewear-primary px-6 py-3 text-xs font-semibold text-white transition hover:bg-rewear-primary-dark"
        >
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const isInCart = cart.some((item) => item.id === product.id);
  const discountPercent = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  const handleAddToCart = () => {
    const added = onAddToCart?.(product);
    if (added) {
      setAddedFeedback(true);
      setTimeout(() => setAddedFeedback(false), 2000);
    }
  };

  const handleBuyNow = () => {
    if (!user) {
      navigate('/auth', {
        state: {
          from: `/product/${product.id}`,
          message: 'Silakan login terlebih dahulu untuk melakukan pembelian.',
        },
      });
      return;
    }

    if (!isInCart) {
      onAddToCart?.(product);
    }
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-rewear-cream py-8 text-rewear-charcoal sm:py-12">
      <div className="mx-auto max-w-6xl px-6">
        {/* Back Navigation */}
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 text-xs font-semibold text-rewear-charcoal/70 transition hover:text-rewear-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Katalog Preloved
        </Link>

        {/* Main 2-Column Product Layout */}
        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Product Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-rewear-border bg-rewear-sand shadow-2xs">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute top-4 left-4 rounded-full bg-rewear-cream/95 px-3.5 py-1.5 text-xs font-bold text-rewear-charcoal shadow-2xs">
                {product.condition}
              </span>
              <button
                type="button"
                onClick={() => onToggleWishlist?.(product.id)}
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-rewear-charcoal shadow-2xs transition hover:scale-105"
                aria-label="Simpan ke Wishlist"
              >
                <Heart
                  className={`h-5 w-5 ${
                    isWishlisted ? 'fill-rewear-primary text-rewear-primary' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Right: Product Info & Actions */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              {/* Category & Seller Pill */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-rewear-secondary/15 px-3 py-1 text-xs font-bold text-rewear-secondary">
                  {product.category}
                </span>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rewear-charcoal/75">
                  <Store className="h-3.5 w-3.5 text-rewear-primary" />
                  <span>Kurator: {product.seller}</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="mt-3 font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
                {product.title}
              </h1>

              {/* Price Block */}
              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="font-heading text-3xl font-extrabold text-rewear-primary">
                  Rp {Number(product.price).toLocaleString('id-ID')}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-sm text-rewear-charcoal/45 line-through">
                      Rp {Number(product.originalPrice).toLocaleString('id-ID')}
                    </span>
                    <span className="rounded-full bg-rewear-tertiary/15 px-2.5 py-0.5 text-xs font-bold text-rewear-tertiary">
                      Hemat {discountPercent}%
                    </span>
                  </>
                )}
              </div>

              {/* Color & Size Tags */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-rewear-border bg-white p-3.5">
                  <p className="text-[11px] font-semibold text-rewear-charcoal/55 uppercase">
                    Warna
                  </p>
                  <p className="mt-0.5 text-sm font-bold">{product.color}</p>
                </div>
                <div className="rounded-2xl border border-rewear-border bg-white p-3.5">
                  <p className="text-[11px] font-semibold text-rewear-charcoal/55 uppercase">
                    Ukuran Label
                  </p>
                  <p className="mt-0.5 text-sm font-bold">
                    Size {product.size}{' '}
                    <span className="text-xs font-normal text-rewear-charcoal/60">
                      (Stok: 1 pcs)
                    </span>
                  </p>
                </div>
              </div>

              {/* Detailed Measurements */}
              {product.measurements && (
                <div className="mt-5 rounded-2xl border border-rewear-border bg-white p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-rewear-charcoal">
                    <Ruler className="h-4 w-4 text-rewear-primary" />
                    <span>Detail Ukuran Aktual (Flat Lay)</span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {Object.entries(product.measurements).map(([key, val]) => (
                      <div
                        key={key}
                        className="rounded-xl bg-rewear-cream/80 px-3 py-2 text-center"
                      >
                        <p className="text-[11px] text-rewear-charcoal/60">
                          {MEASUREMENT_LABELS[key] || key}
                        </p>
                        <p className="mt-0.5 font-heading text-sm font-bold">
                          {val}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Circular Impact & Authenticity Note */}
              <div className="mt-5 space-y-2.5 rounded-2xl border border-rewear-secondary/30 bg-rewear-secondary/10 p-4 text-xs">
                <div className="flex items-center gap-2 font-semibold text-rewear-charcoal">
                  <Leaf className="h-4 w-4 shrink-0 text-rewear-secondary" />
                  <span>
                    Membeli item ini menghemat ~2.8 kg emisi karbon & 700 liter
                    air produksi tekstil baru.
                  </span>
                </div>
                <div className="flex items-center gap-2 text-rewear-charcoal/75">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-rewear-primary" />
                  <span>
                    Lolos kurasi kondisi & siap dicoba lewat AI Camera / 3D
                    Avatar.
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 space-y-3 border-t border-rewear-border pt-6">
              <Link
                to={`/try-on?item=${product.id}`}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-rewear-charcoal py-3.5 text-sm font-semibold text-white transition hover:bg-rewear-charcoal/90"
              >
                <Sparkles className="h-4 w-4 text-rewear-tertiary" />
                Coba di Virtual Studio (AI Camera & 3D Avatar)
              </Link>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={isInCart}
                  className={`flex items-center justify-center gap-2 rounded-full border py-3.5 text-sm font-semibold transition ${
                    isInCart
                      ? 'border-rewear-secondary bg-rewear-secondary/15 text-rewear-secondary'
                      : 'border-rewear-charcoal/25 bg-white text-rewear-charcoal hover:border-rewear-primary hover:text-rewear-primary'
                  }`}
                >
                  {isInCart || addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Sudah di Keranjang</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>+ Keranjang</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="flex items-center justify-center gap-2 rounded-full bg-rewear-primary py-3.5 text-sm font-semibold text-white transition hover:bg-rewear-primary-dark"
                >
                  Beli Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}