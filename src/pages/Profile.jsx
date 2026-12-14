import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Ruler,
  Sparkles,
  Leaf,
  Heart,
  Package,
  ShoppingBag,
  CheckCircle2,
  Store,
  LogOut,
  ArrowUpRight,
  ShieldCheck,
  Clock,
} from 'lucide-react';

const MOCK_ORDER_HISTORY = [
  {
    id: 'RW-INV-482910',
    date: '10 Des 2026',
    title: 'Vintage Oversized Wool Blazer',
    seller: '@elena_vintage',
    size: 'L',
    total: 305000,
    status: 'Selesai',
  },
  {
    id: 'RW-INV-479104',
    date: '02 Des 2026',
    title: 'Ribbed Knit Organic Cardigan',
    seller: '@marcus.finds',
    size: 'M',
    total: 205000,
    status: 'Dalam Pengiriman',
  },
];

export default function Profile({
  user,
  onUpdateUser,
  onLogout,
  products = [],
  wishlist = [],
  cart = [],
}) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('account');
  const [savedToast, setSavedToast] = useState('');

  const [profileForm, setProfileForm] = useState({
    name: user?.name || 'Elena Rostova',
    username: user?.username || '@elena_vintage',
    email: user?.email || 'elena@rewear.id',
    phone: '0812-8890-4412',
    city: 'Tangerang / Jakarta Barat',
    bio: 'Kurator gaya earth-tone & vintage outerwear. Mendukung slow fashion lewat lemari sirkular.',
  });

  const [bodyProfile, setBodyProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('rewear_body_profile');
      if (saved) return JSON.parse(saved);
    } catch {
      // Abaikan jika localStorage tidak tersedia
    }
    return {
      height: 168,
      weight: 58,
      preferredSize: 'M',
      fitPreference: 'Regular Fit',
    };
  });

  const showToast = (msg) => {
    setSavedToast(msg);
    setTimeout(() => setSavedToast(''), 3000);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const formattedHandle = profileForm.username.startsWith('@')
      ? profileForm.username
      : `@${profileForm.username}`;

    onUpdateUser?.({
      name: profileForm.name,
      username: formattedHandle,
      email: profileForm.email,
    });

    try {
      localStorage.setItem('rewear_body_profile', JSON.stringify(bodyProfile));
    } catch {
      // Abaikan jika localStorage penuh/diblokir
    }

    showToast('Perubahan profil & ukuran 3D Avatar berhasil disimpan!');
  };

  const handleTestAvatar = () => {
    try {
      localStorage.setItem('rewear_body_profile', JSON.stringify(bodyProfile));
    } catch {
      // Abaikan jika localStorage penuh/diblokir
    }
    navigate('/try-on?mode=avatar', {
      state: { bodyProfile },
    });
  };

  const activeListings = products.filter((item) => item.status !== 'Sold');
  const initials = (profileForm.name || 'ER')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-rewear-cream pb-16 text-rewear-charcoal">
      {/* PROFILE HEADER BANNER */}
      <section className="border-b border-rewear-border bg-white py-10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-5">
              {/* Avatar Initials Circle */}
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-rewear-charcoal font-heading text-2xl font-extrabold text-white shadow-xs">
                {initials}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-rewear-secondary/15 px-3 py-0.5 text-[11px] font-bold text-rewear-secondary">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified Circular Member
                  </span>
                  <span className="rounded-full bg-rewear-sand px-3 py-0.5 text-[11px] font-semibold text-rewear-charcoal/75">
                    Buyer & Seller Role
                  </span>
                </div>

                <h1 className="mt-2 font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {profileForm.name}
                </h1>
                <p className="text-xs font-semibold text-rewear-primary">
                  {profileForm.username} •{' '}
                  <span className="font-normal text-rewear-charcoal/65">
                    {profileForm.city}
                  </span>
                </p>
                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-rewear-charcoal/70">
                  {profileForm.bio}
                </p>
              </div>
            </div>

            {/* Quick Role & Logout Actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/seller/wardrobe"
                className="inline-flex items-center gap-1.5 rounded-full bg-rewear-charcoal px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-rewear-primary"
              >
                <Store className="h-3.5 w-3.5" />
                Buka Seller Studio
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 rounded-full border border-rewear-border bg-white px-4 py-2.5 text-xs font-semibold text-rewear-charcoal transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </div>
          </div>

          {/* SUMMARY STATS CARDS */}
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Link
              to="/wishlist"
              className="rounded-2xl border border-rewear-border bg-rewear-cream/55 p-4 transition hover:border-rewear-primary"
            >
              <div className="flex items-center justify-between text-rewear-charcoal/60">
                <span className="text-xs font-semibold">Wishlist Tersimpan</span>
                <Heart className="h-4 w-4 text-rewear-primary" />
              </div>
              <p className="mt-2 font-heading text-2xl font-extrabold">
                {wishlist.length} Item
              </p>
              <p className="mt-0.5 text-[11px] text-rewear-charcoal/60">
                Klik untuk lihat koleksi
              </p>
            </Link>

            <Link
              to="/cart"
              className="rounded-2xl border border-rewear-border bg-rewear-cream/55 p-4 transition hover:border-rewear-primary"
            >
              <div className="flex items-center justify-between text-rewear-charcoal/60">
                <span className="text-xs font-semibold">Keranjang Aktif</span>
                <ShoppingBag className="h-4 w-4 text-rewear-tertiary" />
              </div>
              <p className="mt-2 font-heading text-2xl font-extrabold">
                {cart.length} Item
              </p>
              <p className="mt-0.5 text-[11px] text-rewear-charcoal/60">
                Siap lanjut checkout
              </p>
            </Link>

            <Link
              to="/seller/wardrobe"
              className="rounded-2xl border border-rewear-border bg-rewear-cream/55 p-4 transition hover:border-rewear-primary"
            >
              <div className="flex items-center justify-between text-rewear-charcoal/60">
                <span className="text-xs font-semibold">Etalase Jualan</span>
                <Package className="h-4 w-4 text-rewear-charcoal" />
              </div>
              <p className="mt-2 font-heading text-2xl font-extrabold">
                {activeListings.length} Aktif
              </p>
              <p className="mt-0.5 text-[11px] text-rewear-charcoal/60">
                Kelola di Seller Wardrobe
              </p>
            </Link>

            <div className="rounded-2xl border border-rewear-secondary/30 bg-rewear-secondary/10 p-4">
              <div className="flex items-center justify-between text-rewear-secondary">
                <span className="text-xs font-bold">Circular Impact</span>
                <Leaf className="h-4 w-4" />
              </div>
              <p className="mt-2 font-heading text-2xl font-extrabold text-rewear-secondary">
                19.8 kg CO₂e
              </p>
              <p className="mt-0.5 text-[11px] text-rewear-charcoal/70">
                Total emisi tekstil dicegah
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TOAST MESSAGE */}
      {savedToast && (
        <div className="mx-auto mt-6 max-w-6xl px-6">
          <div className="flex items-center gap-2 rounded-2xl border border-rewear-secondary/40 bg-rewear-secondary/15 px-4 py-3 text-xs font-semibold text-rewear-charcoal">
            <CheckCircle2 className="h-4 w-4 text-rewear-secondary" />
            <span>{savedToast}</span>
          </div>
        </div>
      )}

      {/* MAIN CONTENT TABS */}
      <section className="mx-auto max-w-6xl px-6 pt-8">
        <div className="flex flex-wrap items-center gap-2 border-b border-rewear-border pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('account')}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
              activeTab === 'account'
                ? 'bg-rewear-charcoal text-white'
                : 'bg-white text-rewear-charcoal hover:bg-rewear-sand'
            }`}
          >
            Biodata & Profil Tubuh 3D
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
              activeTab === 'orders'
                ? 'bg-rewear-charcoal text-white'
                : 'bg-white text-rewear-charcoal hover:bg-rewear-sand'
            }`}
          >
            Riwayat Transaksi ({MOCK_ORDER_HISTORY.length})
          </button>
        </div>

        {/* TAB 1: ACCOUNT & 3D BODY PROFILE */}
        {activeTab === 'account' && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            {/* Left: Personal Info */}
            <div className="space-y-4 rounded-3xl border border-rewear-border bg-white p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2 font-heading text-lg font-extrabold">
                <User className="h-5 w-5 text-rewear-primary" />
                <h2>Informasi Akun & Alamat</h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    value={profileForm.name}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 px-3.5 py-2.5 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold">
                    Username Kurator
                  </label>
                  <input
                    type="text"
                    required
                    value={profileForm.username}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        username: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 px-3.5 py-2.5 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold">Email</label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-rewear-charcoal/45" />
                    <input
                      type="email"
                      required
                      value={profileForm.email}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          email: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 py-2.5 pr-3.5 pl-10 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold">
                    Nomor WhatsApp
                  </label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-rewear-charcoal/45" />
                    <input
                      type="text"
                      value={profileForm.phone}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          phone: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 py-2.5 pr-3.5 pl-10 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">
                  Kota / Lokasi Utama
                </label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-rewear-charcoal/45" />
                  <input
                    type="text"
                    value={profileForm.city}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, city: e.target.value })
                    }
                    className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 py-2.5 pr-3.5 pl-10 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">
                  Bio Singkat Lemari
                </label>
                <textarea
                  rows="3"
                  value={profileForm.bio}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, bio: e.target.value })
                  }
                  className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 px-3.5 py-2.5 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Right: 3D Avatar Body Measurements */}
            <div className="flex flex-col justify-between rounded-3xl border border-rewear-border bg-white p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-heading text-lg font-extrabold">
                    <Ruler className="h-5 w-5 text-rewear-tertiary" />
                    <h2>Profil Tubuh 3D Avatar</h2>
                  </div>
                  <span className="rounded-full bg-rewear-tertiary/15 px-2.5 py-0.5 text-[11px] font-bold text-rewear-tertiary">
                    AI Fit Sync
                  </span>
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-rewear-charcoal/65">
                  Data tinggi dan berat badan ini otomatis membentuk proporsi
                  avatar 3D saat kamu mencoba pakaian di Virtual Studio.
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold">
                      Tinggi Badan (cm)
                    </label>
                    <input
                      type="number"
                      min="140"
                      max="210"
                      value={bodyProfile.height}
                      onChange={(e) =>
                        setBodyProfile({
                          ...bodyProfile,
                          height: Number(e.target.value),
                        })
                      }
                      className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 px-3.5 py-2.5 text-sm font-bold focus:border-rewear-primary focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold">
                      Berat Badan (kg)
                    </label>
                    <input
                      type="number"
                      min="35"
                      max="160"
                      value={bodyProfile.weight}
                      onChange={(e) =>
                        setBodyProfile({
                          ...bodyProfile,
                          weight: Number(e.target.value),
                        })
                      }
                      className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 px-3.5 py-2.5 text-sm font-bold focus:border-rewear-primary focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="mb-1.5 block text-xs font-bold">
                    Ukuran Pakaian Harian
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {['S', 'M', 'L', 'XL'].map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() =>
                          setBodyProfile({ ...bodyProfile, preferredSize: sz })
                        }
                        className={`rounded-xl py-2 text-xs font-bold transition ${
                          bodyProfile.preferredSize === sz
                            ? 'bg-rewear-charcoal text-white'
                            : 'border border-rewear-border bg-rewear-cream/50 text-rewear-charcoal hover:border-rewear-charcoal'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <label className="mb-1 block text-xs font-bold">
                    Preferensi Potongan (Fit)
                  </label>
                  <select
                    value={bodyProfile.fitPreference}
                    onChange={(e) =>
                      setBodyProfile({
                        ...bodyProfile,
                        fitPreference: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 px-3.5 py-2.5 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                  >
                    <option value="Slim / Fitted">Slim / Fitted</option>
                    <option value="Regular Fit">Regular Fit</option>
                    <option value="Relaxed / Oversized">
                      Relaxed / Oversized
                    </option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleTestAvatar}
                  className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-2xl border border-rewear-border bg-rewear-cream/70 py-2.5 text-xs font-semibold text-rewear-charcoal transition hover:border-rewear-primary hover:text-rewear-primary"
                >
                  <Sparkles className="h-3.5 w-3.5 text-rewear-tertiary" />
                  Tes Avatar di Virtual Studio
                </button>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-rewear-primary py-3.5 text-sm font-semibold text-white transition hover:bg-rewear-primary-dark"
              >
                Simpan Profil & Ukuran 3D
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: ORDER HISTORY */}
        {activeTab === 'orders' && (
          <div className="mt-6 space-y-4">
            {MOCK_ORDER_HISTORY.map((order) => (
              <div
                key={order.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-rewear-border bg-white p-5 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-rewear-charcoal">
                      {order.id}
                    </span>
                    <span className="text-rewear-charcoal/40">•</span>
                    <span className="inline-flex items-center gap-1 text-rewear-charcoal/65">
                      <Clock className="h-3.5 w-3.5" />
                      {order.date}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        order.status === 'Selesai'
                          ? 'bg-rewear-secondary/15 text-rewear-secondary'
                          : 'bg-rewear-tertiary/15 text-rewear-tertiary'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <h3 className="font-heading text-base font-bold">
                    {order.title}{' '}
                    <span className="text-xs font-normal text-rewear-charcoal/60">
                      (Size {order.size})
                    </span>
                  </h3>

                  <p className="text-xs text-rewear-charcoal/70">
                    Kurator: <strong>{order.seller}</strong> • Total Bayar:{' '}
                    <strong className="text-rewear-primary">
                      Rp {order.total.toLocaleString('id-ID')}
                    </strong>
                  </p>
                </div>

                <Link
                  to="/explore"
                  className="self-start rounded-full border border-rewear-border px-4 py-2 text-xs font-semibold text-rewear-charcoal transition hover:border-rewear-primary hover:text-rewear-primary sm:self-center"
                >
                  Cari Item Serupa
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}