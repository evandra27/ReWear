import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Heart,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Leaf,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { mockProducts } from '../data/mockProduct';

export default function Cart({
  cart = [],
  onAddToCart,
  onRemoveFromCart,
  wishlist = [],
  onToggleWishlist,
}) {
  const navigate = useNavigate();

  const formatRupiah = (amount) =>
    `Rp ${Number(amount || 0).toLocaleString('id-ID')}`;

  const subtotal = cart.reduce((sum, item) => sum + Number(item.price), 0);
  const totalRetailPrice = cart.reduce(
    (sum, item) => sum + Number(item.originalPrice || item.price),
    0
  );
  const totalSavings = Math.max(0, totalRetailPrice - subtotal);
  const co2Saved = (cart.length * 2.8).toFixed(1);
  const waterSaved = cart.length * 700;

  const handleMoveToWishlist = (item) => {
    if (!wishlist.includes(item.id)) {
      onToggleWishlist?.(item.id);
    }
    onRemoveFromCart?.(item.id);
  };

  // EMPTY CART STATE
  if (cart.length === 0) {
    return (
      <div className="flex min-h-[78vh] flex-col items-center justify-center bg-rewear-cream px-6 text-center text-rewear-charcoal">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-rewear-border bg-white text-rewear-primary shadow-2xs">
          <ShoppingBag className="h-8 w-8" />
        </div>

        <h1 className="mt-5 font-heading text-2xl font-extrabold sm:text-3xl">
          Keranjang Belanjamu Masih Kosong
        </h1>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-rewear-charcoal/70">
          Belum ada pakaian preloved yang ditambahkan. Jelajahi kurasi pakaian
          berkualitas atau coba dulu lewat Virtual Studio.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-full bg-rewear-primary px-6 py-3 text-xs font-semibold text-white transition hover:bg-rewear-primary-dark"
          >
            Jelajahi Katalog
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => onAddToCart?.(mockProducts[0])}
            className="rounded-full border border-rewear-border bg-white px-5 py-3 text-xs font-semibold text-rewear-charcoal transition hover:border-rewear-charcoal"
          >
            + Tambah 1 Item Demo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-rewear-cream py-10 text-rewear-charcoal">
      <div className="mx-auto max-w-6xl px-6">
        {/* Top Navigation */}
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 text-xs font-semibold text-rewear-charcoal/70 transition hover:text-rewear-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Lanjut Eksplorasi Katalog
        </Link>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl font-extrabold tracking-tight">
              Keranjang Preloved ({cart.length})
            </h1>
            <p className="mt-1 text-sm text-rewear-charcoal/70">
              Setiap item bersifat unik (1-of-1). Segera checkout sebelum
              dibeli pengguna lain.
            </p>
          </div>
        </div>

        {/* Main 2-Column Cart Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* LEFT: Cart Items List */}
          <div className="space-y-4 lg:col-span-7">
            {cart.map((item) => {
              const isWishlisted = wishlist.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-3xl border border-rewear-border bg-white p-4 transition hover:shadow-2xs sm:flex-row sm:items-center sm:p-5"
                >
                  {/* Product Thumbnail */}
                  <Link
                    to={`/product/${item.id}`}
                    className="aspect-4/5 w-full shrink-0 overflow-hidden rounded-2xl bg-rewear-sand sm:w-28"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-300 hover:scale-105"
                    />
                  </Link>

                  {/* Product Details */}
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-rewear-secondary/15 px-2.5 py-0.5 text-[11px] font-bold text-rewear-secondary">
                          1-of-1 Unique • Stok 1
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-rewear-charcoal/60">
                          <Store className="h-3.5 w-3.5" />
                          {item.seller}
                        </span>
                      </div>

                      <Link
                        to={`/product/${item.id}`}
                        className="mt-2 block font-heading text-base font-bold text-rewear-charcoal hover:text-rewear-primary"
                      >
                        {item.title}
                      </Link>

                      <p className="mt-0.5 text-xs text-rewear-charcoal/65">
                        Warna: {item.color} • Ukuran:{' '}
                        <strong className="text-rewear-charcoal">
                          {item.size}
                        </strong>
                      </p>

                      {/* Price */}
                      <div className="mt-2.5 flex items-baseline gap-2">
                        <span className="font-heading text-lg font-extrabold text-rewear-primary">
                          {formatRupiah(item.price)}
                        </span>
                        {item.originalPrice && (
                          <span className="text-xs text-rewear-charcoal/45 line-through">
                            {formatRupiah(item.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Item Actions */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rewear-border pt-3">
                      <Link
                        to={`/try-on?item=${item.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-rewear-charcoal transition hover:text-rewear-primary"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-rewear-tertiary" />
                        Coba di Virtual Studio
                      </Link>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleMoveToWishlist(item)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-rewear-charcoal/65 transition hover:text-rewear-primary"
                        >
                          <Heart
                            className={`h-3.5 w-3.5 ${
                              isWishlisted
                                ? 'fill-rewear-primary text-rewear-primary'
                                : ''
                            }`}
                          />
                          <span>Simpan ke Wishlist</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onRemoveFromCart?.(item.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-red-600/80 transition hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Summary & Proceed to Checkout */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-rewear-border bg-white p-6">
              <h2 className="font-heading text-lg font-extrabold">
                Ringkasan Keranjang
              </h2>

              <div className="mt-5 space-y-3 text-xs">
                <div className="flex justify-between text-rewear-charcoal/75">
                  <span>Total Harga Ritel Baru</span>
                  <span className="line-through">
                    {formatRupiah(totalRetailPrice)}
                  </span>
                </div>

                {totalSavings > 0 && (
                  <div className="flex justify-between font-semibold text-rewear-secondary">
                    <span>Kamu Hemat (Circular Discount)</span>
                    <span>- {formatRupiah(totalSavings)}</span>
                  </div>
                )}

                <div className="flex items-baseline justify-between border-t border-rewear-border pt-3">
                  <span className="text-sm font-bold">Subtotal ({cart.length} item)</span>
                  <span className="font-heading text-2xl font-extrabold text-rewear-primary">
                    {formatRupiah(subtotal)}
                  </span>
                </div>
                <p className="text-[11px] text-rewear-charcoal/55">
                  *Ongkos kirim dihitung pada halaman pembayaran berikutnya.
                </p>
              </div>

              {/* Circular Impact Card */}
              <div className="mt-5 rounded-2xl border border-rewear-secondary/30 bg-rewear-secondary/10 p-4 text-xs">
                <div className="flex items-center gap-2 font-bold text-rewear-charcoal">
                  <Leaf className="h-4 w-4 text-rewear-secondary" />
                  <span>Estimasi Dampak Positifmu</span>
                </div>
                <p className="mt-1.5 leading-relaxed text-rewear-charcoal/80">
                  Mencegah <strong>{co2Saved} kg CO₂e</strong> emisi karbon dan
                  menghemat <strong>{waterSaved.toLocaleString('id-ID')} liter</strong>{' '}
                  air bersih dari produksi pakaian baru.
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-rewear-primary py-3.5 text-sm font-semibold text-white transition hover:bg-rewear-primary-dark"
              >
                <span>Lanjut ke Pembayaran</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-rewear-charcoal/60">
                <ShieldCheck className="h-4 w-4 text-rewear-secondary" />
                <span>Garansi kondisi sesuai foto & deskripsi kurator.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}