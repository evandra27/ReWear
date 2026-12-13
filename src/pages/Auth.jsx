import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail,
  Lock,
  User,
  AtSign,
  Eye,
  EyeOff,
  Recycle,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

export default function Auth() {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [roleRedirect, setRoleRedirect] = useState('/');
  const [statusMessage, setStatusMessage] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const displayUser = isSignUp
      ? formData.fullName || 'Curator Baru'
      : formData.email || '@elena_vintage';

    setStatusMessage(
      isSignUp
        ? `Akun ${displayUser} berhasil dibuat! Mengalihkan...`
        : `Selamat datang kembali, ${displayUser}! Mengalihkan...`
    );

    setTimeout(() => {
      navigate(roleRedirect);
    }, 900);
  };

  const handleDemoLogin = (targetPath) => {
    setStatusMessage('Masuk sebagai @elena_vintage (Demo Account)...');
    setTimeout(() => {
      navigate(targetPath);
    }, 700);
  };

  return (
    <div className="flex min-h-[calc(100vh-73px)] items-center justify-center bg-rewear-cream px-6 py-12 text-rewear-charcoal">
      <div className="grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-rewear-border bg-white shadow-sm lg:grid-cols-12">
        {/* LEFT PANEL: Editorial Visual & Circular Value */}
        <div className="relative hidden flex-col justify-between bg-rewear-charcoal p-10 text-white lg:col-span-5 lg:flex">
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80"
            alt="Curated Preloved Wardrobe"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rewear-charcoal via-rewear-charcoal/55 to-rewear-charcoal/30" />

          {/* Top Brand Tag */}
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-xs">
              <Recycle className="h-3.5 w-3.5 text-rewear-secondary" />
              Single Account • Dual Role
            </span>
          </div>

          {/* Bottom Quote & Feature Highlights */}
          <div className="relative z-10 space-y-5">
            <h2 className="text-2xl leading-snug font-extrabold">
              Satu Akun untuk Belanja Preloved & Kelola Lemari Jualanmu.
            </h2>
            <p className="text-sm leading-relaxed text-white/80">
              Beralih antara <strong>Buyer Mode</strong> dan{' '}
              <strong>Seller Mode</strong> kapan saja tanpa perlu membuat akun
              terpisah.
            </p>

            <div className="space-y-2.5 border-t border-white/15 pt-5 text-xs text-white/85">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-rewear-secondary" />
                <span>Akses penuh AI Camera & 3D Custom Avatar Fitting</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-rewear-tertiary" />
                <span>Upload pakaian bekas & pantau dampak sirkularmu</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Sign In / Create Account Form */}
        <div className="p-8 sm:p-12 lg:col-span-7">
          {/* Segmented Mode Tabs */}
          <div className="inline-flex rounded-full bg-rewear-sand p-1">
            <button
              type="button"
              onClick={() => {
                setIsSignUp(false);
                setStatusMessage('');
              }}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                !isSignUp
                  ? 'bg-rewear-primary text-white shadow-2xs'
                  : 'text-rewear-charcoal/70 hover:text-rewear-charcoal'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setIsSignUp(true);
                setStatusMessage('');
              }}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                isSignUp
                  ? 'bg-rewear-primary text-white shadow-2xs'
                  : 'text-rewear-charcoal/70 hover:text-rewear-charcoal'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Heading */}
          <div className="mt-6">
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {isSignUp ? 'Join the Circular Closet' : 'Welcome Back to ReWear'}
            </h1>
            <p className="mt-1.5 text-sm text-rewear-charcoal/65">
              {isSignUp
                ? 'Mulai kurasi gaya berkelanjutan dan jual pakaian yang jarang terpakai.'
                : 'Masuk untuk melanjutkan eksplorasi katalog atau kelola pesanan tokomu.'}
            </p>
          </div>

          {/* Status Feedback Banner */}
          {statusMessage && (
            <div className="mt-5 flex items-center gap-2 rounded-2xl border border-rewear-secondary/40 bg-rewear-secondary/15 px-4 py-3 text-xs font-semibold text-rewear-charcoal">
              <Sparkles className="h-4 w-4 shrink-0 text-rewear-secondary" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {isSignUp && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-rewear-charcoal">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-rewear-charcoal/45" />
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Elena Rostova"
                      className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 py-2.5 pr-4 pl-10 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-rewear-charcoal">
                    Curator Handle
                  </label>
                  <div className="relative">
                    <AtSign className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-rewear-charcoal/45" />
                    <input
                      type="text"
                      name="username"
                      required
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="elena_vintage"
                      className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 py-2.5 pr-4 pl-10 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-bold text-rewear-charcoal">
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-rewear-charcoal/45" />
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="elena@rewear.id"
                  className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 py-2.5 pr-4 pl-10 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-bold text-rewear-charcoal">
                  Password
                </label>
                {!isSignUp && (
                  <button
                    type="button"
                    onClick={() =>
                      setStatusMessage(
                        'Link reset password telah dikirim ke email terdaftar.'
                      )
                    }
                    className="text-xs font-semibold text-rewear-primary hover:underline"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-rewear-charcoal/45" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Minimal 8 karakter"
                  className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 py-2.5 pr-11 pl-10 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute top-1/2 right-3.5 -translate-y-1/2 text-rewear-charcoal/50 hover:text-rewear-charcoal"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Destination Selector after Login */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
              <span className="text-rewear-charcoal/65">
                Setelah masuk, arahkan ke:
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRoleRedirect('/')}
                  className={`rounded-full px-3 py-1 font-semibold transition ${
                    roleRedirect === '/'
                      ? 'bg-rewear-charcoal text-white'
                      : 'bg-rewear-sand text-rewear-charcoal'
                  }`}
                >
                  Buyer Home
                </button>
                <button
                  type="button"
                  onClick={() => setRoleRedirect('/seller/wardrobe')}
                  className={`rounded-full px-3 py-1 font-semibold transition ${
                    roleRedirect === '/seller/wardrobe'
                      ? 'bg-rewear-charcoal text-white'
                      : 'bg-rewear-sand text-rewear-charcoal'
                  }`}
                >
                  Seller Wardrobe
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-rewear-primary py-3 text-sm font-semibold text-white transition hover:bg-rewear-primary-dark"
            >
              <span>{isSignUp ? 'Create ReWear Account' : 'Sign In'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Divider + Quick Demo Access */}
          <div className="mt-6">
            <div className="relative flex items-center justify-center">
              <div className="w-full border-t border-rewear-border" />
              <span className="bg-white px-3 text-[11px] font-medium text-rewear-charcoal/50 uppercase">
                Quick Demo Access
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleDemoLogin('/explore')}
                className="rounded-xl border border-rewear-border bg-rewear-cream/70 px-4 py-2.5 text-xs font-semibold text-rewear-charcoal transition hover:border-rewear-primary hover:bg-white"
              >
                Demo Buyer (@elena_vintage)
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('/seller/wardrobe')}
                className="rounded-xl border border-rewear-border bg-rewear-cream/70 px-4 py-2.5 text-xs font-semibold text-rewear-charcoal transition hover:border-rewear-secondary hover:bg-white"
              >
                Demo Seller Studio
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-rewear-charcoal/60">
            Ingin langsung lihat koleksi tanpa masuk?{' '}
            <Link
              to="/explore"
              className="font-semibold text-rewear-primary hover:underline"
            >
              Jelajahi Katalog
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}