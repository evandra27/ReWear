import { GripVertical, ShoppingBag } from 'lucide-react';

// Panel daftar pakaian (kanan). Item bisa di-drag ke area preview atau diklik untuk dicoba.
export default function TryOnPanel({
  tabs,
  activeTab,
  onTab,
  items,
  wornIds,
  selectedId,
  onWear,
  hint,
  emptyText = 'Belum ada item.',
  children,
}) {
  return (
    <aside className="flex flex-col rounded-3xl border border-rewear-border bg-white p-5 shadow-xs">
      <div className="flex items-center gap-1 border-b border-rewear-border" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            role="tab"
            aria-selected={activeTab === tab.key}
            onClick={() => onTab(tab.key)}
            className={`-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-sm font-semibold transition ${
              activeTab === tab.key
                ? 'border-rewear-primary text-rewear-primary'
                : 'border-transparent text-rewear-charcoal/60 hover:text-rewear-charcoal'
            }`}
          >
            {tab.label}
            {tab.count != null && (
              <span className="rounded-full bg-rewear-primary/10 px-1.5 text-[11px] text-rewear-primary">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {hint && (
        <p className="mt-3 flex items-center gap-2 rounded-xl bg-rewear-primary/10 px-3 py-2 text-xs font-semibold text-rewear-primary">
          <GripVertical className="h-3.5 w-3.5" />
          {hint}
        </p>
      )}

      <ul className="mt-3 flex max-h-[360px] flex-col gap-2 overflow-y-auto pr-1">
        {items.length === 0 && (
          <li className="rounded-xl border border-dashed border-rewear-border p-4 text-center text-xs text-rewear-charcoal/60">
            {emptyText}
          </li>
        )}
        {items.map((item) => {
          const worn = wornIds.includes(item.id);
          return (
            <li
              key={item.id}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', item.id);
                e.dataTransfer.effectAllowed = 'copy';
              }}
              onClick={() => onWear(item.id)}
              className={`flex cursor-grab items-center gap-3 rounded-2xl border p-2.5 transition active:cursor-grabbing ${
                worn
                  ? 'border-rewear-primary bg-rewear-primary/5 ring-1 ring-rewear-primary'
                  : item.id === selectedId
                    ? 'border-rewear-primary/50'
                    : 'border-rewear-border hover:border-rewear-primary/40'
              }`}
            >
              <GripVertical className="h-4 w-4 shrink-0 text-rewear-charcoal/30" />
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-rewear-sand">
                <img src={item.image} alt="" draggable={false} className="h-full w-full object-cover" />
                {worn && (
                  <span className="absolute inset-x-0 top-0 bg-rewear-primary text-center text-[8px] font-bold tracking-wider text-white">
                    TRY-ON
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate rounded-full bg-rewear-sand px-2 py-0.5 text-[10px] font-semibold">
                    {item.condition}
                  </span>
                  <span className="font-heading text-sm font-extrabold">${item.price}</span>
                </div>
                <p className="mt-1 truncate font-heading text-sm font-bold">{item.title}</p>
                <p className="flex justify-between text-[11px] text-rewear-charcoal/60">
                  <span>Size {item.size}</span>
                  <span>{item.seller}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      {children}
    </aside>
  );
}

export function PurchaseActions({ product, inCart, wishlisted, onAddToCart, onToggleWishlist, secondaryLabel, secondaryIcon }) {
  if (!product) return null;
  return (
    <div className="mt-4 border-t border-rewear-border pt-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs text-rewear-charcoal/60">Currently selected</p>
          <p className="font-heading text-base font-bold leading-tight">{product.title}</p>
        </div>
        <div className="text-right">
          <p className="font-heading text-xl font-extrabold">${product.price}</p>
          <p className="text-[11px] text-rewear-charcoal/45 line-through">Orig. ${product.originalPrice}</p>
        </div>
      </div>
      <button
        onClick={onAddToCart}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-rewear-primary py-3 text-sm font-bold text-white transition hover:bg-rewear-primary-dark"
      >
        <ShoppingBag className="h-4 w-4" />
        {inCart ? 'In your cart' : `Love the Fit? Add to Cart — $${product.price}`}
      </button>
      <button
        onClick={onToggleWishlist}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-rewear-primary/60 py-3 text-sm font-bold text-rewear-primary transition hover:bg-rewear-primary/5"
      >
        {secondaryIcon}
        {wishlisted ? 'Saved ✓' : secondaryLabel}
      </button>
    </div>
  );
}
