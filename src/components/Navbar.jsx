import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Sparkles, LogOut, User } from 'lucide-react';

export default function Navbar({
  user,
  onLogout,
  wishlistCount = 0,
  cartCount = 0,
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const isSellerMode = location.pathname.startsWith('/seller');

  const handleSellerModeClick = () => {
    if (!user) {
      navigate('/auth', {
        state: {
          from: '/seller/wardrobe',
          message: 'Silakan login terlebih dahulu untuk beralih ke Seller Mode.',
        },
      });
      return;
    }
    navigate('/seller/wardrobe');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-rewear-border bg-rewear-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-2xl font-extrabold tracking-tight">
            <span className="text-rewear-charcoal">RE</span>
            <span className="text-rewear-primary">WEAR</span>
          </Link>

          <div className="hidden items-center rounded-full bg-rewear-sand p-1 sm:flex">
            <button
              type="button"
              onClick={() => navigate('/')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                !isSellerMode
                  ? 'bg-rewear-primary text-white shadow-xs'
                  : 'text-rewear-charcoal/70 hover:text-rewear-charcoal'
              }`}
            >
              Buyer Mode
            </button>
            <button
              type="button"
              onClick={handleSellerModeClick}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                isSellerMode
                  ? 'bg-rewear-primary text-white shadow-xs'
                  : 'text-rewear-charcoal/70 hover:text-rewear-charcoal'
              }`}
            >
              Seller Mode
            </button>
          </div>
        </div>

        {!isSellerMode && (
          <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
            <Link to="/" className="hover:text-rewear-primary">
              Home
            </Link>
            <Link to="/explore" className="hover:text-rewear-primary">
              Explore
            </Link>
            <Link
              to="/try-on"
              className="flex items-center gap-1.5 font-semibold text-rewear-primary"
            >
              <Sparkles className="h-4 w-4" />
              Virtual Try-On
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-3">
          {!isSellerMode && (
            <>
              <Link
                to="/explore"
                className="rounded-full p-2 text-rewear-charcoal hover:bg-rewear-sand"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </Link>
              <Link
                to="/wishlist"
                className="relative rounded-full p-2 text-rewear-charcoal hover:bg-rewear-sand"
              >
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rewear-primary text-[10px] font-bold text-white">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <Link
                to="/cart"
                className="relative rounded-full p-2 text-rewear-charcoal hover:bg-rewear-sand"
              >
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rewear-secondary text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>
            </>
          )}

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                to="/profile"
                className="inline-flex items-center gap-1.5 rounded-full border border-rewear-border bg-white px-3.5 py-1.5 text-xs font-semibold text-rewear-charcoal transition hover:border-rewear-primary hover:text-rewear-primary"
                title="Buka Profil & Ukuran 3D Avatar"
              >
                <User className="h-3.5 w-3.5 text-rewear-primary" />
                <span>{user.username}</span>
              </Link>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 rounded-full border border-rewear-border bg-white px-4 py-2 text-xs font-semibold text-rewear-charcoal transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <Link
              to="/auth"
              className="rounded-full bg-rewear-primary px-5 py-2 text-xs font-semibold text-white transition hover:bg-rewear-primary-dark"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}