import { Heart, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, isWishlisted, onToggleWishlist }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-rewear-border bg-white transition hover:shadow-md">
      <div className="relative aspect-4/5 overflow-hidden bg-rewear-sand">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </Link>
        <span className="absolute top-3 left-3 rounded-full bg-rewear-cream/95 px-3 py-1 text-[11px] font-semibold text-rewear-charcoal shadow-2xs">
          {product.condition}
        </span>
        <button
          onClick={() => onToggleWishlist?.(product.id)}
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-rewear-charcoal transition hover:scale-105"
          aria-label="Save to wishlist"
        >
          <Heart
            className={`h-4 w-4 ${
              isWishlisted ? 'fill-rewear-primary text-rewear-primary' : ''
            }`}
          />
        </button>
        <Link
          to={`/try-on?item=${product.id}`}
          className="absolute right-3 bottom-3 left-3 flex items-center justify-center gap-1.5 rounded-full bg-rewear-charcoal/90 py-2 text-xs font-semibold text-white opacity-0 backdrop-blur-xs transition group-hover:opacity-100"
        >
          <Sparkles className="h-3.5 w-3.5 text-rewear-tertiary" />
          Try in 3D / Camera
        </Link>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between text-xs text-rewear-charcoal/60">
          <span>{product.color}</span>
          <span className="font-medium text-rewear-charcoal">Size {product.size}</span>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="mt-1 line-clamp-1 block font-heading text-sm font-bold text-rewear-charcoal hover:text-rewear-primary"
        >
          {product.title}
        </Link>

        <div className="mt-3 flex items-end justify-between gap-2">
          <div>
            {product.originalPrice && (
              <p className="text-[11px] text-rewear-charcoal/45 line-through">
                Rp {Number(product.originalPrice).toLocaleString('id-ID')}
              </p>
            )}
            <p className="font-heading text-base font-extrabold text-rewear-charcoal">
              Rp {Number(product.price).toLocaleString('id-ID')}
            </p>
          </div>
          <span className="truncate text-xs text-rewear-charcoal/60">{product.seller}</span>
        </div>
      </div>
    </div>
  );
}