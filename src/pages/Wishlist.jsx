import { Link } from 'react-router-dom';
import { Heart, ArrowRight, Sparkles, ShoppingBag } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { mockProducts } from '../data/mockProduct';

export default function Wishlist({
  products = mockProducts,
  wishlist = [],
  onToggleWishlist,
  cart = [],
  onAddToCart,
}) {
  const wishlistedProducts = products.filter((item) =>
    wishlist.includes(item.id)
  );

  const handleMoveAllToCart = () => {
    wishlistedProducts.forEach((item) => {
      if (!cart.some((c) => c.id === item.id)) {
        onAddToCart?.(item);
      }
    });
  };

  return (
    <div className="min-h-screen bg-rewear-cream py-10 text-rewear-charcoal">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rewear-border pb-6">
          <div>
            <span className="text-xs font-bold tracking-widest text-rewear-primary uppercase">
              Saved Curations
            </span>
            <h1 className="mt-1 font-heading text-3xl font-extrabold tracking-tight">
              Wishlist Kamu ({wishlistedProducts.length})
            </h1>
            <p className="mt-1 text-sm text-rewear-charcoal/70">
              Simpan pakaian incaranmu sebelum dicoba di Virtual Studio atau
              dipindahkan ke keranjang.
            </p>
          </div>

          {wishlistedProducts.length > 0 && (
            <button
              type="button"
              onClick={handleMoveAllToCart}
              className="inline-flex items-center gap-2 rounded-full bg-rewear-charcoal px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-rewear-primary"
            >
              <ShoppingBag className="h-4 w-4" />
              Masukkan Semua ke Keranjang
            </button>
          )}
        </div>

        {wishlistedProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wishlistedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={true}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-3xl border border-rewear-border bg-white p-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rewear-sand text-rewear-primary">
              <Heart className="h-7 w-7" />
            </div>
            <h2 className="mt-4 font-heading text-xl font-extrabold">
              Wishlist Masih Kosong
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-rewear-charcoal/65">
              Klik ikon hati pada kartu produk di halaman Home atau Explore untuk
              menyimpan pakaian favoritmu di sini.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-full bg-rewear-primary px-6 py-3 text-xs font-semibold text-white transition hover:bg-rewear-primary-dark"
              >
                Jelajahi Katalog
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/try-on"
                className="inline-flex items-center gap-2 rounded-full border border-rewear-border bg-white px-5 py-3 text-xs font-semibold text-rewear-charcoal transition hover:border-rewear-charcoal"
              >
                <Sparkles className="h-4 w-4 text-rewear-tertiary" />
                Coba Virtual Studio
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}