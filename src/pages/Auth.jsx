import { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  Mail,
  Lock,
  User,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

export default function Auth({ onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || '/';
  const authNotice = location.state?.message || '';

  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const completeLogin = (userObj) => {
    onLogin?.(userObj);
    navigate(redirectTo, { replace: true });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const rawName =
      formData.name.trim() ||
      formData.email.split('@')[0] ||
      'elena_vintage';

    const cleanHandle =
      '@' + rawName.toLowerCase().replace(/[^a-z0-9_]/g, '_');

    completeLogin({
      name: rawName,
      username: cleanHandle,
      email: formData.email || 'elena@rewear.id',
    });
  };

  const handleDemoLogin = () => {
    completeLogin({
      name: 'Elena Rostova',
      username: '@elena_vintage',
      email: 'elena@rewear.id',
    });
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center bg-rewear-cream px-6 py-12 text-rewear-charcoal">
      <div className="grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border border-rewear-border bg-white shadow-xs lg:grid-cols-12">
        {/* LEFT VISUAL PANEL */}
        <div className="relative flex flex-col justify-between bg-rewear-charcoal p-8 text-white lg:col-span-5">
          <div>
            <Link to="/" className="text-2xl font-extrabold tracking-tight">
              <span>RE</span>
              <span className="text-rewear-primary">WEAR</span>
            </Link>
            <div className="mt-8 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-rewear-tertiary">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Single Account, Dual Role</span>
            </div>
            <h2 className="mt-4 font-heading text-2xl font-extrabold leading-snug">
              Satu Akun untuk Belanja & Kelola Lemari Preloved.
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-white/75">
              Coba pakaian lewat AI Camera & 3D Avatar, simpan wishlist, lakukan
              pembayaran aman, dan beralih ke Seller Mode kapan saja.
            </p>
          </div>

          <div className="mt-8 space-y-2 border-t border-white/15 pt-5 text-xs text-white/80">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-rewear-secondary" />
              <span>Transaksi terproteksi sistem escrow</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-rewear-secondary" />
              <span>Akses langsung ke Seller Studio</span>
            </div>
          </div>
        </div>

        {/* RIGHT FORM PANEL */}
        <div className="p-8 sm:p-10 lg:col-span-7">
          {authNotice && (
            <div className="mb-5 flex items-center gap-2.5 rounded-2xl border border-rewear-primary/30 bg-rewear-primary/10 px-4 py-3 text-xs font-semibold text-rewear-charcoal">
              <AlertCircle className="h-4 w-4 shrink-0 text-rewear-primary" />
              <span>{authNotice}</span>
            </div>
          )}

          {/* Login / Register Toggle */}
          <div className="inline-flex rounded-full bg-rewear-sand p-1">
            <button
              type="button"
              onClick={() => setIsRegister(false)}
              className={`rounded-full px-5 py-1.5 text-xs font-semibold transition ${
                !isRegister
                  ? 'bg-rewear-charcoal text-white'
                  : 'text-rewear-charcoal/70 hover:text-rewear-charcoal'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setIsRegister(true)}
              className={`rounded-full px-5 py-1.5 text-xs font-semibold transition ${
                isRegister
                  ? 'bg-rewear-charcoal text-white'
                  : 'text-rewear-charcoal/70 hover:text-rewear-charcoal'
              }`}
            >
              Buat Akun
            </button>
          </div>

          <h1 className="mt-5 font-heading text-2xl font-extrabold">
            {isRegister ? 'Gabung ke Komunitas ReWear' : 'Selamat Datang Kembali'}
          </h1>
          <p className="mt-1 text-xs text-rewear-charcoal/65">
            {isRegister
              ? 'Daftar dalam hitungan detik untuk mulai membeli atau menjual pakaian.'
              : 'Masuk untuk mengakses keranjang, pembayaran, dan Seller Wardrobe.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {isRegister && (
              <div>
                <label className="mb-1 block text-xs font-bold">
                  Nama Lengkap / Username
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-rewear-charcoal/45" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Contoh: Elena Rostova"
                    className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 py-2.5 pr-3.5 pl-10 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-bold">Email</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-rewear-charcoal/45" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="nama@email.com"
                  className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 py-2.5 pr-3.5 pl-10 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold">Password</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-rewear-charcoal/45" />
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 py-2.5 pr-3.5 pl-10 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-rewear-primary py-3 text-sm font-semibold text-white transition hover:bg-rewear-primary-dark"
            >
              <span>{isRegister ? 'Daftar & Lanjutkan' : 'Masuk Sekarang'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Quick Demo Login */}
          <div className="mt-5 border-t border-rewear-border pt-5">
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full rounded-full border border-rewear-border bg-rewear-cream/70 py-2.5 text-xs font-semibold text-rewear-charcoal transition hover:border-rewear-charcoal hover:bg-rewear-sand"
            >
              Masuk Instan dengan Akun Demo (@elena_vintage)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}