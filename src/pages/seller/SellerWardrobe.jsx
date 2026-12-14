import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Package,
  TrendingUp,
  Leaf,
  Box,
  Sparkles,
  CheckCircle2,
  Trash2,
  ArrowUpRight,
  Truck,
  X,
  Tag,
} from 'lucide-react';

const SAMPLE_PRESET_IMAGES = [
  {
    label: 'Linen Blazer',
    url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Knit Cardigan',
    url: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Vintage Denim',
    url: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
  },
];

const INITIAL_ORDERS = [
  {
    id: 'ORD-2091',
    buyer: '@nadia_style',
    itemTitle: 'Oversized Earthy Linen Blazer',
    size: 'M',
    total: 245000,
    courier: 'SiCepat REG',
    status: 'Perlu Dikirim',
    date: 'Hari ini, 14:20',
  },
  {
    id: 'ORD-2084',
    buyer: '@rafi.wardrobe',
    itemTitle: 'Vintage Washed Straight Denim',
    size: 'W31 / L32',
    total: 195000,
    courier: 'J&T Express',
    status: 'Dikirim',
    date: 'Kemarin',
  },
];

const DEFAULT_MEASUREMENTS_BY_SIZE = {
  S: { chest: '92 cm', length: '62 cm', shoulder: '40 cm' },
  M: { chest: '102 cm', length: '66 cm', shoulder: '43 cm' },
  L: { chest: '110 cm', length: '72 cm', shoulder: '46 cm' },
  XL: { chest: '118 cm', length: '75 cm', shoulder: '49 cm' },
  'W31 / L32': { waist: '80 cm', length: '102 cm', thigh: '58 cm' },
};

export default function SellerWardrobe({
  products = [],
  onAddProduct,
  onToggleProductStatus,
  onDeleteProduct,
}) {
  const listings = products;

  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [activeTab, setActiveTab] = useState('listings');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const [newItem, setNewItem] = useState({
    title: '',
    category: 'Outerwear',
    size: 'M',
    condition: 'Like New • 9.5/10',
    price: '',
    color: 'Sage Green',
    image: SAMPLE_PRESET_IMAGES[0].url,
    has3DFit: true,
  });

  const formatPrice = (val) => {
    const num = Number(val) || 0;
    return `Rp ${num.toLocaleString('id-ID')}`;
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleAddListing = (e) => {
    e.preventDefault();
    const numericPrice = Number(newItem.price) || 175000;

    const created = {
      id: `RW-${Math.floor(1000 + Math.random() * 9000)}`,
      title: newItem.title,
      category: newItem.category,
      size: newItem.size,
      condition: newItem.condition,
      price: numericPrice,
      originalPrice: Math.round((numericPrice * 2.4) / 5000) * 5000,
      color: newItem.color,
      seller: '@elena_vintage',
      image: newItem.image || SAMPLE_PRESET_IMAGES[0].url,
      measurements:
        DEFAULT_MEASUREMENTS_BY_SIZE[newItem.size] ||
        DEFAULT_MEASUREMENTS_BY_SIZE.M,
      status: 'Active',
      tryOnCount: 1,
      has3DFit: newItem.has3DFit,
    };

    onAddProduct?.(created);
    setIsAddModalOpen(false);
    setNewItem({
      title: '',
      category: 'Outerwear',
      size: 'M',
      condition: 'Like New • 9.5/10',
      price: '',
      color: 'Sage Green',
      image: SAMPLE_PRESET_IMAGES[0].url,
      has3DFit: true,
    });
    showToast(`"${created.title}" berhasil dipublikasikan ke katalog!`);
  };

  const toggleItemStatus = (id) => {
    onToggleProductStatus?.(id);
    showToast('Status ketersediaan item diperbarui.');
  };

  const handleDeleteItem = (id) => {
    onDeleteProduct?.(id);
    showToast('Item dihapus dari lemari jualan.');
  };

  const handleShipOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId ? { ...ord, status: 'Dikirim' } : ord
      )
    );
    showToast(`Pesanan ${orderId} ditandai sudah dikirim!`);
  };

  const activeCount = listings.filter((i) => i.status === 'Active').length;
  const soldCount = listings.filter((i) => i.status === 'Sold').length;
  const totalTryOns = listings.reduce((acc, i) => acc + (i.tryOnCount || 0), 0);

  return (
    <div className="min-h-screen bg-rewear-cream text-rewear-charcoal">
      {/* TOP SELLER STUDIO HEADER */}
      <section className="border-b border-rewear-border bg-white py-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-rewear-secondary/15 px-3.5 py-1 text-xs font-semibold text-rewear-secondary">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Seller Studio • @elena_vintage</span>
              </div>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                My Circular Wardrobe
              </h1>
              <p className="mt-1.5 text-sm text-rewear-charcoal/70">
                Kelola koleksi pakaian preloved, aktifkan 3D Virtual Fit, dan
                pantau pesanan masuk dalam satu dashboard.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/explore"
                className="inline-flex items-center gap-1.5 rounded-full border border-rewear-border bg-rewear-cream/70 px-5 py-2.5 text-xs font-semibold text-rewear-charcoal transition hover:border-rewear-charcoal"
              >
                Lihat sebagai Buyer
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-rewear-primary px-6 py-2.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-rewear-primary-dark"
              >
                <Plus className="h-4 w-4" />
                Jual Pakaian Baru
              </button>
            </div>
          </div>

          {/* KPI STATS ROW */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-rewear-border bg-rewear-cream/50 p-5">
              <div className="flex items-center justify-between text-rewear-charcoal/60">
                <span className="text-xs font-semibold">Estimasi Pendapatan</span>
                <TrendingUp className="h-4 w-4 text-rewear-primary" />
              </div>
              <p className="mt-2 font-heading text-2xl font-extrabold">
                Rp 1.450.000
              </p>
              <p className="mt-1 text-[11px] font-semibold text-rewear-secondary">
                +24% dibanding bulan lalu
              </p>
            </div>

            <div className="rounded-2xl border border-rewear-border bg-rewear-cream/50 p-5">
              <div className="flex items-center justify-between text-rewear-charcoal/60">
                <span className="text-xs font-semibold">Etalase Aktif</span>
                <Package className="h-4 w-4 text-rewear-charcoal" />
              </div>
              <p className="mt-2 font-heading text-2xl font-extrabold">
                {activeCount} Item
              </p>
              <p className="mt-1 text-[11px] text-rewear-charcoal/60">
                {soldCount} item sudah terjual
              </p>
            </div>

            <div className="rounded-2xl border border-rewear-border bg-rewear-cream/50 p-5">
              <div className="flex items-center justify-between text-rewear-charcoal/60">
                <span className="text-xs font-semibold">Total Virtual Try-On</span>
                <Box className="h-4 w-4 text-rewear-tertiary" />
              </div>
              <p className="mt-2 font-heading text-2xl font-extrabold">
                {totalTryOns}x Dicoba
              </p>
              <p className="mt-1 text-[11px] text-rewear-charcoal/60">
                Via AI Camera & 3D Avatar
              </p>
            </div>

            <div className="rounded-2xl border border-rewear-border bg-rewear-cream/50 p-5">
              <div className="flex items-center justify-between text-rewear-charcoal/60">
                <span className="text-xs font-semibold">Limbah Tekstil Dicegah</span>
                <Leaf className="h-4 w-4 text-rewear-secondary" />
              </div>
              <p className="mt-2 font-heading text-2xl font-extrabold text-rewear-secondary">
                14.2 kg CO₂e
              </p>
              <p className="mt-1 text-[11px] text-rewear-charcoal/60">
                Setara 580 liter air dihemat
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TOAST FEEDBACK */}
      {toastMessage && (
        <div className="mx-auto mt-6 max-w-7xl px-6">
          <div className="flex items-center gap-2 rounded-2xl border border-rewear-secondary/40 bg-rewear-secondary/15 px-4 py-3 text-xs font-semibold text-rewear-charcoal">
            <CheckCircle2 className="h-4 w-4 text-rewear-secondary" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* MAIN WORKSPACE TABS */}
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex items-center gap-2 border-b border-rewear-border pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('listings')}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
              activeTab === 'listings'
                ? 'bg-rewear-charcoal text-white'
                : 'bg-white text-rewear-charcoal hover:bg-rewear-sand'
            }`}
          >
            Koleksi Lemari ({listings.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition ${
              activeTab === 'orders'
                ? 'bg-rewear-charcoal text-white'
                : 'bg-white text-rewear-charcoal hover:bg-rewear-sand'
            }`}
          >
            <span>Pesanan Masuk</span>
            <span className="rounded-full bg-rewear-primary px-2 py-0.5 text-[10px] text-white">
              {orders.filter((o) => o.status === 'Perlu Dikirim').length}
            </span>
          </button>
        </div>

        {/* TAB 1: WARDROBE LISTINGS */}
        {activeTab === 'listings' && (
          <div className="mt-6 grid grid-cols-1 gap-4">
            {listings.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-rewear-border bg-white p-4 transition hover:shadow-xs sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4">
                  <div className="aspect-4/5 w-20 shrink-0 overflow-hidden rounded-xl bg-rewear-sand">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          item.status === 'Active'
                            ? 'bg-rewear-secondary/15 text-rewear-secondary'
                            : 'bg-rewear-charcoal/10 text-rewear-charcoal/65'
                        }`}
                      >
                        {item.status === 'Active' ? 'Tersedia' : 'Terjual'}
                      </span>

                      {item.has3DFit && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rewear-tertiary/15 px-2.5 py-0.5 text-[11px] font-semibold text-rewear-tertiary">
                          <Box className="h-3 w-3" />
                          3D Fit Ready
                        </span>
                      )}

                      <span className="text-xs text-rewear-charcoal/50">
                        • {item.tryOnCount}x dicoba di Virtual Studio
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-heading text-base font-bold">
                      {item.title}
                    </h3>

                    <p className="mt-0.5 text-xs text-rewear-charcoal/65">
                      Kategori: {item.category} • Ukuran:{' '}
                      <strong className="text-rewear-charcoal">{item.size}</strong>{' '}
                      • Kondisi: {item.condition || 'Like New'}
                    </p>

                    <p className="mt-2 font-heading text-sm font-extrabold text-rewear-primary">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                </div>

                {/* Action Controls */}
                <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
                  <Link
                    to={`/try-on?item=${item.id}`}
                    className="rounded-full border border-rewear-border px-3.5 py-2 text-xs font-semibold text-rewear-charcoal transition hover:border-rewear-primary hover:text-rewear-primary"
                  >
                    Tes Try-On
                  </Link>

                  <button
                    type="button"
                    onClick={() => toggleItemStatus(item.id)}
                    className="rounded-full bg-rewear-sand px-3.5 py-2 text-xs font-semibold text-rewear-charcoal transition hover:bg-rewear-charcoal hover:text-white"
                  >
                    {item.status === 'Active'
                      ? 'Tandai Terjual'
                      : 'Aktifkan Lagi'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteItem(item.id)}
                    className="rounded-full p-2 text-rewear-charcoal/45 transition hover:bg-red-50 hover:text-red-600"
                    aria-label="Hapus item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: INCOMING ORDERS */}
        {activeTab === 'orders' && (
          <div className="mt-6 grid grid-cols-1 gap-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-rewear-border bg-white p-5 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-rewear-charcoal">
                      {order.id}
                    </span>
                    <span className="text-rewear-charcoal/40">•</span>
                    <span className="text-rewear-charcoal/65">{order.date}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        order.status === 'Perlu Dikirim'
                          ? 'bg-rewear-tertiary/15 text-rewear-tertiary'
                          : 'bg-rewear-secondary/15 text-rewear-secondary'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <h3 className="font-heading text-base font-bold">
                    {order.itemTitle}{' '}
                    <span className="text-xs font-normal text-rewear-charcoal/60">
                      (Size {order.size})
                    </span>
                  </h3>

                  <p className="text-xs text-rewear-charcoal/70">
                    Pembeli: <strong>{order.buyer}</strong> • Kurir:{' '}
                    {order.courier} • Total:{' '}
                    <strong className="text-rewear-primary">
                      {formatPrice(order.total)}
                    </strong>
                  </p>
                </div>

                <div>
                  {order.status === 'Perlu Dikirim' ? (
                    <button
                      type="button"
                      onClick={() => handleShipOrder(order.id)}
                      className="inline-flex items-center gap-2 rounded-full bg-rewear-primary px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-rewear-primary-dark"
                    >
                      <Truck className="h-4 w-4" />
                      Konfirmasi Pengiriman
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rewear-secondary">
                      <CheckCircle2 className="h-4 w-4" />
                      Dalam Perjalanan
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ADD NEW ITEM MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-rewear-charcoal/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-rewear-border bg-white p-6 shadow-xl sm:p-8">
            <div className="flex items-center justify-between border-b border-rewear-border pb-4">
              <div>
                <h2 className="font-heading text-xl font-extrabold">
                  Upload Pakaian Preloved
                </h2>
                <p className="text-xs text-rewear-charcoal/65">
                  Otomatis menghasilkan 3D mesh untuk fitur Virtual Try-On pembeli.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="rounded-full p-1.5 text-rewear-charcoal/60 hover:bg-rewear-sand"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddListing} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold">
                  Nama Pakaian
                </label>
                <input
                  type="text"
                  required
                  value={newItem.title}
                  onChange={(e) =>
                    setNewItem({ ...newItem, title: e.target.value })
                  }
                  placeholder="Contoh: Uniqlo Linen Relaxed Shirt"
                  className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 px-3.5 py-2.5 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold">
                    Kategori
                  </label>
                  <select
                    value={newItem.category}
                    onChange={(e) =>
                      setNewItem({ ...newItem, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 px-3.5 py-2.5 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                  >
                    <option value="Outerwear">Outerwear</option>
                    <option value="Knitwear">Knitwear</option>
                    <option value="Denim">Denim</option>
                    <option value="Dresses">Dresses</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold">Ukuran</label>
                  <select
                    value={newItem.size}
                    onChange={(e) =>
                      setNewItem({ ...newItem, size: e.target.value })
                    }
                    className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 px-3.5 py-2.5 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                  >
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                    <option value="W31 / L32">W31 / L32</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold">
                    Harga Jual (Rp)
                  </label>
                  <div className="relative">
                    <Tag className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-rewear-charcoal/45" />
                    <input
                      type="number"
                      required
                      min="10000"
                      value={newItem.price}
                      onChange={(e) =>
                        setNewItem({ ...newItem, price: e.target.value })
                      }
                      placeholder="185000"
                      className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 py-2.5 pr-3 pl-9 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold">
                    Kondisi Barang
                  </label>
                  <select
                    value={newItem.condition}
                    onChange={(e) =>
                      setNewItem({ ...newItem, condition: e.target.value })
                    }
                    className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 px-3.5 py-2.5 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                  >
                    <option value="Like New • 9.8/10">Like New • 9.8/10</option>
                    <option value="Excellent • 9.0/10">Excellent • 9.0/10</option>
                    <option value="Vintage Gem • 8.5/10">
                      Vintage Gem • 8.5/10
                    </option>
                  </select>
                </div>
              </div>

              {/* Quick Image Presets for Easy Demo */}
              <div>
                <label className="mb-1.5 block text-xs font-bold">
                  Foto Produk (Pilih Preset Cepat atau Tempel URL)
                </label>
                <div className="mb-2 flex flex-wrap gap-2">
                  {SAMPLE_PRESET_IMAGES.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() =>
                        setNewItem({ ...newItem, image: preset.url })
                      }
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                        newItem.image === preset.url
                          ? 'bg-rewear-charcoal text-white'
                          : 'bg-rewear-sand text-rewear-charcoal hover:bg-rewear-border'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                <input
                  type="url"
                  value={newItem.image}
                  onChange={(e) =>
                    setNewItem({ ...newItem, image: e.target.value })
                  }
                  placeholder="https://..."
                  className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 px-3.5 py-2 text-xs focus:border-rewear-primary focus:bg-white focus:outline-none"
                />
              </div>

              {/* 3D Virtual Fit Toggle */}
              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-rewear-border bg-rewear-cream/60 p-3.5">
                <div>
                  <p className="text-xs font-bold">
                    Aktifkan Simulasi 3D Avatar & AI Camera
                  </p>
                  <p className="text-[11px] text-rewear-charcoal/65">
                    Pembeli bisa mencoba ukuran baju ini secara virtual.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={newItem.has3DFit}
                  onChange={(e) =>
                    setNewItem({ ...newItem, has3DFit: e.target.checked })
                  }
                  className="h-4 w-4 accent-rewear-primary"
                />
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-full px-5 py-2.5 text-xs font-semibold text-rewear-charcoal/70 hover:bg-rewear-sand"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-rewear-primary px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-rewear-primary-dark"
                >
                  Publikasikan ke Katalog
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}