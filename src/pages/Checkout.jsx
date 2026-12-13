import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Truck,
  CreditCard,
  QrCode,
  Building2,
  ShieldCheck,
  CheckCircle2,
  Trash2,
  Leaf,
  ShoppingBag,
} from 'lucide-react';
import { mockProducts } from '../data/mockProduct';

const COURIERS = [
  { id: 'sicepat', name: 'SiCepat REG (2-3 Hari)', fee: 15000 },
  { id: 'jnt', name: 'J&T Express (1-2 Hari)', fee: 18000 },
  { id: 'gosend', name: 'GoSend Instant (Hari Ini)', fee: 32000 },
];

const PAYMENT_METHODS = [
  {
    id: 'qris',
    name: 'QRIS (GoPay, OVO, DANA, ShopeePay)',
    desc: 'Konfirmasi otomatis instan via scan QR',
    icon: QrCode,
  },
  {
    id: 'bca',
    name: 'BCA Virtual Account',
    desc: 'Dicek otomatis dalam 1 menit',
    icon: Building2,
  },
  {
    id: 'mandiri',
    name: 'Mandiri Virtual Account',
    desc: 'Transfer mudah via Livin’ by Mandiri',
    icon: CreditCard,
  },
];

export default function Checkout({
  cart = [],
  onAddToCart,
  onRemoveFromCart,
  onClearCart,
}) {
  const [selectedCourier, setSelectedCourier] = useState(COURIERS[0]);
  const [selectedPayment, setSelectedPayment] = useState(PAYMENT_METHODS[0].id);
  const [orderCompleted, setOrderCompleted] = useState(null);

  const [shipping, setShipping] = useState({
    recipient: 'Elena Rostova',
    phone: '0812-8890-4412',
    city: 'Tangerang / Jakarta Barat',
    address: 'Jl. Duta Garden Blok B4 No. 12, Jurumudi Baru',
  });

  const formatRupiah = (amount) =>
    `Rp ${Number(amount || 0).toLocaleString('id-ID')}`;

  const subtotal = cart.reduce((sum, item) => sum + Number(item.price), 0);
  const curationFee = cart.length > 0 ? 5000 : 0;
  const grandTotal = subtotal + selectedCourier.fee + curationFee;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const paymentObj = PAYMENT_METHODS.find((p) => p.id === selectedPayment);
    const snapshot = {
      orderId: `RW-INV-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cart],
      total: grandTotal,
      courier: selectedCourier.name,
      payment: paymentObj?.name || 'QRIS',
      recipient: shipping.recipient,
      address: `${shipping.address}, ${shipping.city}`,
    };

    setOrderCompleted(snapshot);
    onClearCart?.();
  };

  // SCREEN 1: ORDER SUCCESS / INVOICE
  if (orderCompleted) {
    return (
      <div className="min-h-[85vh] bg-rewear-cream px-6 py-12 text-rewear-charcoal">
        <div className="mx-auto max-w-xl rounded-3xl border border-rewear-border bg-white p-8 text-center shadow-xs sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rewear-secondary/15 text-rewear-secondary">
            <CheckCircle2 className="h-9 w-9" />
          </div>

          <span className="mt-4 inline-block rounded-full bg-rewear-secondary/15 px-3.5 py-1 text-xs font-bold text-rewear-secondary">
            Pembayaran Terverifikasi
          </span>

          <h1 className="mt-3 font-heading text-2xl font-extrabold sm:text-3xl">
            Terima Kasih, {orderCompleted.recipient}!
          </h1>
          <p className="mt-2 text-sm text-rewear-charcoal/70">
            Pesanan preloved kamu telah diteruskan ke kurator untuk segera
            dikemas dan dikirim.
          </p>

          <div className="mt-6 space-y-3 rounded-2xl border border-rewear-border bg-rewear-cream/60 p-5 text-left text-xs">
            <div className="flex justify-between">
              <span className="text-rewear-charcoal/60">No. Invoice</span>
              <span className="font-bold">{orderCompleted.orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-rewear-charcoal/60">Metode Bayar</span>
              <span className="font-semibold">{orderCompleted.payment}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-rewear-charcoal/60">Kurir</span>
              <span className="font-semibold">{orderCompleted.courier}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="shrink-0 text-rewear-charcoal/60">Alamat</span>
              <span className="text-right font-semibold">
                {orderCompleted.address}
              </span>
            </div>
            <div className="flex justify-between border-t border-rewear-border pt-3 text-sm">
              <span className="font-bold">Total Dibayar</span>
              <span className="font-heading font-extrabold text-rewear-primary">
                {formatRupiah(orderCompleted.total)}
              </span>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-rewear-secondary/10 px-4 py-3 text-xs font-semibold text-rewear-secondary">
            <Leaf className="h-4 w-4 shrink-0" />
            <span>
              Kamu baru saja menyelamatkan {orderCompleted.items.length} pakaian
              dari limbah tekstil!
            </span>
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/explore"
              className="rounded-full bg-rewear-primary px-6 py-3 text-xs font-semibold text-white transition hover:bg-rewear-primary-dark"
            >
              Lanjut Eksplorasi Katalog
            </Link>
            <Link
              to="/seller/wardrobe"
              className="rounded-full border border-rewear-border bg-white px-6 py-3 text-xs font-semibold text-rewear-charcoal transition hover:border-rewear-charcoal"
            >
              Cek Dashboard Seller
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // SCREEN 2: EMPTY CART STATE
  if (cart.length === 0) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-rewear-cream px-6 text-center text-rewear-charcoal">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rewear-sand text-rewear-charcoal">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="mt-4 font-heading text-2xl font-extrabold">
          Keranjang Belanjamu Masih Kosong
        </h1>
        <p className="mt-1.5 max-w-md text-sm text-rewear-charcoal/70">
          Pilih pakaian preloved dari katalog terlebih dahulu sebelum melanjutkan
          ke halaman pembayaran.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/explore"
            className="rounded-full bg-rewear-primary px-6 py-3 text-xs font-semibold text-white transition hover:bg-rewear-primary-dark"
          >
            Jelajahi Katalog
          </Link>
          <button
            type="button"
            onClick={() => onAddToCart?.(mockProducts[0])}
            className="rounded-full border border-rewear-border bg-white px-5 py-3 text-xs font-semibold text-rewear-charcoal transition hover:border-rewear-charcoal"
          >
            + Isi 1 Item Demo untuk Tes Bayar
          </button>
        </div>
      </div>
    );
  }

  // SCREEN 3: ACTIVE CHECKOUT FORM
  return (
    <div className="min-h-screen bg-rewear-cream py-10 text-rewear-charcoal">
      <div className="mx-auto max-w-6xl px-6">
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 text-xs font-semibold text-rewear-charcoal/70 transition hover:text-rewear-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali Belanja
        </Link>

        <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight">
          Checkout & Pembayaran
        </h1>
        <p className="mt-1 text-sm text-rewear-charcoal/70">
          Lengkapi detail pengiriman dan pilih metode pembayaran untuk
          menyelesaikan pesananmu.
        </p>

        <form
          onSubmit={handlePlaceOrder}
          className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* LEFT COLUMN: Shipping, Courier & Payment */}
          <div className="space-y-6 lg:col-span-7">
            {/* 1. Alamat Pengiriman */}
            <div className="rounded-3xl border border-rewear-border bg-white p-6">
              <div className="flex items-center gap-2 font-heading text-base font-bold">
                <MapPin className="h-5 w-5 text-rewear-primary" />
                <h2>1. Alamat Pengiriman</h2>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold">
                    Nama Penerima
                  </label>
                  <input
                    type="text"
                    required
                    value={shipping.recipient}
                    onChange={(e) =>
                      setShipping({ ...shipping, recipient: e.target.value })
                    }
                    className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 px-3.5 py-2.5 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold">
                    Nomor WhatsApp
                  </label>
                  <input
                    type="text"
                    required
                    value={shipping.phone}
                    onChange={(e) =>
                      setShipping({ ...shipping, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 px-3.5 py-2.5 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1 block text-xs font-bold">
                  Kota / Kecamatan
                </label>
                <input
                  type="text"
                  required
                  value={shipping.city}
                  onChange={(e) =>
                    setShipping({ ...shipping, city: e.target.value })
                  }
                  className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 px-3.5 py-2.5 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label className="mb-1 block text-xs font-bold">
                  Alamat Lengkap
                </label>
                <textarea
                  rows="2"
                  required
                  value={shipping.address}
                  onChange={(e) =>
                    setShipping({ ...shipping, address: e.target.value })
                  }
                  className="w-full rounded-xl border border-rewear-border bg-rewear-cream/50 px-3.5 py-2.5 text-sm focus:border-rewear-primary focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* 2. Kurir Pengiriman */}
            <div className="rounded-3xl border border-rewear-border bg-white p-6">
              <div className="flex items-center gap-2 font-heading text-base font-bold">
                <Truck className="h-5 w-5 text-rewear-secondary" />
                <h2>2. Metode Pengiriman</h2>
              </div>

              <div className="mt-4 space-y-2.5">
                {COURIERS.map((courier) => (
                  <label
                    key={courier.id}
                    className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition ${
                      selectedCourier.id === courier.id
                        ? 'border-rewear-primary bg-rewear-primary/5'
                        : 'border-rewear-border hover:border-rewear-charcoal/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="courier"
                        checked={selectedCourier.id === courier.id}
                        onChange={() => setSelectedCourier(courier)}
                        className="accent-rewear-primary"
                      />
                      <span className="text-sm font-semibold">
                        {courier.name}
                      </span>
                    </div>
                    <span className="font-heading text-sm font-bold">
                      {formatRupiah(courier.fee)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* 3. Metode Pembayaran */}
            <div className="rounded-3xl border border-rewear-border bg-white p-6">
              <div className="flex items-center gap-2 font-heading text-base font-bold">
                <CreditCard className="h-5 w-5 text-rewear-tertiary" />
                <h2>3. Metode Pembayaran</h2>
              </div>

              <div className="mt-4 space-y-2.5">
                {PAYMENT_METHODS.map((method) => {
                  const IconComponent = method.icon;
                  return (
                    <label
                      key={method.id}
                      className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition ${
                        selectedPayment === method.id
                          ? 'border-rewear-primary bg-rewear-primary/5'
                          : 'border-rewear-border hover:border-rewear-charcoal/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={selectedPayment === method.id}
                          onChange={() => setSelectedPayment(method.id)}
                          className="accent-rewear-primary"
                        />
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rewear-sand text-rewear-charcoal">
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold">{method.name}</p>
                          <p className="text-xs text-rewear-charcoal/60">
                            {method.desc}
                          </p>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Order Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-rewear-border bg-white p-6">
              <h2 className="font-heading text-lg font-extrabold">
                Ringkasan Pesanan ({cart.length} Item)
              </h2>

              <div className="mt-4 divide-y divide-rewear-border">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 py-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-16 w-14 rounded-xl bg-rewear-sand object-cover"
                      />
                      <div>
                        <p className="line-clamp-1 text-sm font-bold">
                          {item.title}
                        </p>
                        <p className="text-xs text-rewear-charcoal/60">
                          Size {item.size} • {item.seller}
                        </p>
                        <p className="mt-1 font-heading text-sm font-extrabold text-rewear-primary">
                          {formatRupiah(item.price)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveFromCart?.(item.id)}
                      className="rounded-full p-2 text-rewear-charcoal/45 transition hover:bg-red-50 hover:text-red-600"
                      aria-label="Hapus dari keranjang"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="mt-4 space-y-2.5 border-t border-rewear-border pt-4 text-xs">
                <div className="flex justify-between text-rewear-charcoal/75">
                  <span>Subtotal Pakaian</span>
                  <span className="font-semibold text-rewear-charcoal">
                    {formatRupiah(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-rewear-charcoal/75">
                  <span>Ongkos Kirim</span>
                  <span className="font-semibold text-rewear-charcoal">
                    {formatRupiah(selectedCourier.fee)}
                  </span>
                </div>
                <div className="flex justify-between text-rewear-charcoal/75">
                  <span>Biaya Proteksi Kurasi & Escrow</span>
                  <span className="font-semibold text-rewear-charcoal">
                    {formatRupiah(curationFee)}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-rewear-border pt-3">
                  <span className="text-sm font-bold">Total Pembayaran</span>
                  <span className="font-heading text-xl font-extrabold text-rewear-primary">
                    {formatRupiah(grandTotal)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-rewear-primary py-3.5 text-sm font-semibold text-white transition hover:bg-rewear-primary-dark"
              >
                Bayar Sekarang • {formatRupiah(grandTotal)}
              </button>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-rewear-charcoal/60">
                <ShieldCheck className="h-4 w-4 text-rewear-secondary" />
                <span>Dana diteruskan ke penjual setelah barang diterima.</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}