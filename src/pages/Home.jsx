import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Leaf,
  ShieldCheck,
  Camera,
  Box,
  Recycle,
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { mockProducts } from '../data/mockProduct';

export default function Home({ wishlist = [], onToggleWishlist }) {
  return (
    <div className="bg-rewear-cream text-rewear-charcoal">
      <section className="mx-auto max-w-7xl px-6 pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-rewear-border bg-white px-4 py-1.5 text-xs font-semibold text-rewear-secondary shadow-2xs">
              <Recycle className="h-3.5 w-3.5" />
              <span>Circular Fashion Marketplace</span>
            </div>

            <h1 className="mt-6 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-[54px]">
              Wear More. <br />
              <span className="text-rewear-primary">Waste Less.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-rewear-charcoal/75 sm:text-lg">
              Temukan pakaian <em>preloved</em> terkurasi dengan kualitas terbaik.
              Coba langsung kecocokan ukuran di tubuhmu lewat{' '}
              <span className="font-semibold text-rewear-charcoal">
                AI Camera
              </span>{' '}
              atau{' '}
              <span className="font-semibold text-rewear-charcoal">
                3D Custom Avatar
              </span>{' '}
              sebelum membeli.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-full bg-rewear-primary px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-rewear-primary-dark"
              >
                Explore Preloved
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/try-on"
                className="inline-flex items-center gap-2 rounded-full border border-rewear-charcoal/20 bg-white px-6 py-3.5 text-sm font-semibold text-rewear-charcoal transition hover:border-rewear-primary hover:text-rewear-primary"
              >
                <Sparkles className="h-4 w-4 text-rewear-tertiary" />
                Try Virtual Studio
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-rewear-border pt-6">
              <div>
                <p className="font-heading text-2xl font-extrabold text-rewear-charcoal">
                  2,400+
                </p>
                <p className="mt-0.5 text-xs text-rewear-charcoal/60">
                  Pieces Rehomed
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl font-extrabold text-rewear-secondary">
                  28.4 kg
                </p>
                <p className="mt-0.5 text-xs text-rewear-charcoal/60">
                  Avg. Waste Saved
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl font-extrabold text-rewear-primary">
                  360°
                </p>
                <p className="mt-0.5 text-xs text-rewear-charcoal/60">
                  AI & 3D Fit Check
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg">
              <div className="aspect-4/5 overflow-hidden rounded-3xl border border-rewear-border bg-rewear-sand shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80"
                  alt="Curated Preloved Fashion Collection"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute top-6 -left-4 rounded-2xl border border-rewear-border bg-white/95 p-3.5 shadow-sm backdrop-blur-xs sm:-left-6">
                <p className="text-[11px] font-semibold tracking-wider text-rewear-secondary uppercase">
                  Curated Quality
                </p>
                <p className="mt-0.5 font-heading text-sm font-bold text-rewear-charcoal">
                  Like New • 9.8/10
                </p>
              </div>

              <Link
                to="/try-on"
                className="absolute -right-4 bottom-6 flex items-center gap-3 rounded-2xl border border-rewear-border bg-rewear-charcoal p-4 text-white shadow-md transition hover:scale-[1.02] sm:-right-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rewear-primary text-white">
                  <Box className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-heading text-xs font-bold">
                    3D Avatar Fit Ready
                  </p>
                  <p className="text-[11px] text-white/75">
                    Cek ukuran sesuai TB & BB →
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-rewear-border bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold tracking-widest text-rewear-primary uppercase">
              Why ReWear?
            </span>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Cara Baru Belanja & Jual Pakaian Preloved
            </h2>
            <p className="mt-3 text-sm text-rewear-charcoal/70 sm:text-base">
              Menggabungkan gaya hidup berkelanjutan, kurasi kualitas transparan,
              dan teknologi <em>virtual fitting</em> dalam satu platform.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-rewear-border bg-rewear-cream/60 p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rewear-secondary/15 text-rewear-secondary">
                <Leaf className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-bold">Smart & Sustainable</h3>
              <p className="mt-2 text-sm leading-relaxed text-rewear-charcoal/75">
                Perpanjang siklus hidup pakaian berkualitas dan kurangi limbah
                tekstil tanpa mengorbankan gaya berpakaianmu sehari-hari.
              </p>
            </div>

            <div className="rounded-2xl border border-rewear-border bg-rewear-cream/60 p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rewear-primary/15 text-rewear-primary">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-bold">Verified Quality</h3>
              <p className="mt-2 text-sm leading-relaxed text-rewear-charcoal/75">
                Setiap item dilengkapi rating kondisi jujur (seperti{' '}
                <em>Like New</em> atau <em>Vintage Gem</em>) serta detail ukuran
                yang jelas.
              </p>
            </div>

            <div className="rounded-2xl border border-rewear-border bg-rewear-cream/60 p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rewear-tertiary/15 text-rewear-tertiary">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-bold">AI & 3D Virtual Fit</h3>
              <p className="mt-2 text-sm leading-relaxed text-rewear-charcoal/75">
                Bebas ragu salah ukuran dengan simulasi kamera langsung maupun
                avatar 3D 360° yang disesuaikan dengan tinggi dan berat badanmu.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-widest text-rewear-secondary uppercase">
              Freshly Curated
            </span>
            <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              Pilihan Preloved Minggu Ini
            </h2>
          </div>

          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-rewear-primary hover:underline"
          >
            Lihat Semua Katalog
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {mockProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlist.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="overflow-hidden rounded-3xl bg-rewear-charcoal p-8 text-white sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-rewear-tertiary">
                <Sparkles className="h-3.5 w-3.5" />
                Interactive Fitting Technology
              </span>

              <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                Ragu Ukurannya Pas atau Tidak? Coba Dulu di Virtual Studio!
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                Pilih mode <strong>AI Camera Fitting</strong> untuk melihat
                tampilan baju secara <em>real-time</em>, atau gunakan{' '}
                <strong>3D Custom Avatar</strong> dengan input Tinggi & Berat
                Badan untuk mengecek jatuhnya pakaian dari sudut 360°.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/try-on"
                  className="inline-flex items-center gap-2 rounded-full bg-rewear-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-rewear-primary-dark"
                >
                  <Camera className="h-4 w-4" />
                  Buka Virtual Try-On
                </Link>
                <Link
                  to="/seller/wardrobe"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Mulai Jual Bajumu
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Camera className="h-6 w-6 text-rewear-tertiary" />
                <h3 className="mt-3 text-base font-bold">AI Camera Mode</h3>
                <p className="mt-1 text-xs leading-relaxed text-white/70">
                  Drag-and-drop item ke layar kamera untuk cek kecocokan warna &
                  gaya secara instan.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Box className="h-6 w-6 text-rewear-secondary" />
                <h3 className="mt-3 text-base font-bold">3D Avatar 360°</h3>
                <p className="mt-1 text-xs leading-relaxed text-white/70">
                  Simulasi proporsi tubuh berbasis TB/BB dengan tampilan putar
                  depan, samping, hingga belakang.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-rewear-border bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-rewear-charcoal/60 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="font-heading text-sm font-extrabold text-rewear-charcoal">
              RE<span className="text-rewear-primary">WEAR</span>
            </span>
            <span>• Wear More. Waste Less.</span>
          </div>
          <p>© 2026 ReWear Circular Fashion Marketplace. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}