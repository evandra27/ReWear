import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { mockProducts } from '../data/mockProduct';

const CATEGORIES = ['All', 'Outerwear', 'Knitwear', 'Denim', 'Dresses'];
const SIZES = ['All', 'S', 'M', 'L', 'XL', 'W31 / L32'];

export default function Explore({
  products = mockProducts,
  wishlist = [],
  onToggleWishlist,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    return products
      .filter((item) => {
        if (item.status === 'Sold') return false;

        const matchesSearch =
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.color.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.seller.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory =
          selectedCategory === 'All' || item.category === selectedCategory;

        const matchesSize =
          selectedSize === 'All' || item.size === selectedSize;

        return matchesSearch && matchesCategory && matchesSize;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return 0;
      });
  }, [products, searchQuery, selectedCategory, selectedSize, sortBy]);

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedCategory !== 'All' ||
    selectedSize !== 'All' ||
    sortBy !== 'featured';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedSize('All');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen bg-rewear-cream text-rewear-charcoal">
      <section className="border-b border-rewear-border bg-white py-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-widest text-rewear-secondary uppercase">
                Circular Wardrobe Catalog
              </span>
              <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Explore Preloved Pieces
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-rewear-charcoal/70">
                Temukan koleksi pakaian siap pakai dari sesama pengguna ReWear.
                Gunakan filter ukuran atau coba langsung di Virtual Studio.
              </p>
            </div>

            <Link
              to="/try-on"
              className="inline-flex items-center gap-2 self-start rounded-full bg-rewear-charcoal px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-rewear-primary md:self-auto"
            >
              <Sparkles className="h-4 w-4 text-rewear-tertiary" />
              Buka Virtual Try-On Studio
            </Link>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-rewear-charcoal/45" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari blazer, cardigan, warna, atau username penjual..."
                className="w-full rounded-full border border-rewear-border bg-rewear-cream/60 py-2.5 pr-10 pl-11 text-sm text-rewear-charcoal placeholder:text-rewear-charcoal/45 focus:border-rewear-primary focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute top-1/2 right-3.5 -translate-y-1/2 text-rewear-charcoal/50 hover:text-rewear-charcoal"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-rewear-charcoal/60" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-full border border-rewear-border bg-white px-4 py-2.5 text-xs font-semibold text-rewear-charcoal focus:border-rewear-primary focus:outline-none"
              >
                <option value="featured">Urutkan: Terbaru</option>
                <option value="price-asc">Harga: Terendah ke Tertinggi</option>
                <option value="price-desc">Harga: Tertinggi ke Terendah</option>
              </select>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rewear-border pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-bold text-rewear-charcoal/60">
              Kategori:
            </span>
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === category
                    ? 'bg-rewear-primary text-white'
                    : 'border border-rewear-border bg-white text-rewear-charcoal hover:border-rewear-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-bold text-rewear-charcoal/60">
              Ukuran:
            </span>
            {SIZES.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  selectedSize === size
                    ? 'bg-rewear-charcoal text-white'
                    : 'border border-rewear-border bg-white text-rewear-charcoal hover:border-rewear-charcoal'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <p className="text-xs text-rewear-charcoal/70">
            Menampilkan{' '}
            <span className="font-bold text-rewear-charcoal">
              {filteredProducts.length}
            </span>{' '}
            pakaian preloved
          </p>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="text-xs font-semibold text-rewear-primary hover:underline"
            >
              Reset Semua Filter
            </button>
          )}
        </div>
        {filteredProducts.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-3xl border border-rewear-border bg-white p-12 text-center">
            <p className="font-heading text-lg font-bold">
              Tidak ada pakaian yang cocok dengan filter ini
            </p>
            <p className="mt-1 text-sm text-rewear-charcoal/65">
              Coba ubah kata kunci pencarian atau atur ulang filter kategori dan
              ukuran.
            </p>
            <button
              onClick={resetFilters}
              className="mt-5 rounded-full bg-rewear-primary px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-rewear-primary-dark"
            >
              Tampilkan Semua Produk
            </button>
          </div>
        )}
      </section>
    </div>
  );
}