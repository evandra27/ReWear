import { useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Explore from './pages/Explore';
import ProductDetail from './pages/ProductDetail';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import VirtualTryOn from './pages/VirtualTryOn';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import SellerWardrobe from './pages/seller/SellerWardrobe';
import { mockProducts } from './data/mockProduct';

function ProtectedRoute({ user, message, children }) {
  const location = useLocation();

  if (!user) {
    return (
      <Navigate
        to="/auth"
        replace
        state={{
          from: location.pathname + location.search,
          message:
            message || 'Silakan login terlebih dahulu untuk melanjutkan.',
        }}
      />
    );
  }

  return children;
}

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [products, setProducts] = useState(() =>
    mockProducts.map((item, idx) => ({
      ...item,
      status: item.status || 'Active',
      tryOnCount: item.tryOnCount ?? 42 + idx * 19,
      has3DFit: item.has3DFit ?? true,
    }))
  );

  const [wishlist, setWishlist] = useState(['RW-8942']);
  const [cart, setCart] = useState([]);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const updateUser = (updatedFields) => {
    setUser((prev) => (prev ? { ...prev, ...updatedFields } : prev));
  };

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const requireAuth = (message, redirectPath) => {
    if (!user) {
      navigate('/auth', {
        state: {
          from: redirectPath || location.pathname + location.search,
          message,
        },
      });
      return false;
    }
    return true;
  };

  const addProduct = (newProduct) => {
    if (!requireAuth('Silakan login untuk menambahkan produk.', '/seller/wardrobe')) {
      return;
    }
    setProducts((prev) => [
      { ...newProduct, seller: user.username || '@elena_vintage' },
      ...prev,
    ]);
  };

  const toggleProductStatus = (id) => {
    if (!requireAuth('Silakan login untuk mengubah status produk.', '/seller/wardrobe')) {
      return;
    }
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'Active' ? 'Sold' : 'Active' }
          : item
      )
    );
  };

  const deleteProduct = (id) => {
    if (!requireAuth('Silakan login untuk menghapus produk.', '/seller/wardrobe')) {
      return;
    }
    setProducts((prev) => prev.filter((item) => item.id !== id));
    setWishlist((prev) => prev.filter((itemId) => itemId !== id));
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleWishlist = (id) => {
    if (!requireAuth('Silakan login untuk menyimpan pakaian ke Wishlist.')) {
      return;
    }
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToCart = (product) => {
    if (!requireAuth('Silakan login untuk menambahkan pakaian ke keranjang.')) {
      return false;
    }
    setCart((prev) =>
      prev.some((item) => item.id === product.id) ? prev : [...prev, product]
    );
    return true;
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        user={user}
        onLogout={handleLogout}
        wishlistCount={user ? wishlist.length : 0}
        cartCount={user ? cart.length : 0}
      />
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                products={products}
                wishlist={user ? wishlist : []}
                onToggleWishlist={toggleWishlist}
              />
            }
          />
          <Route
            path="/explore"
            element={
              <Explore
                products={products}
                wishlist={user ? wishlist : []}
                onToggleWishlist={toggleWishlist}
              />
            }
          />
          <Route
            path="/product/:id"
            element={
              <ProductDetail
                user={user}
                products={products}
                wishlist={user ? wishlist : []}
                onToggleWishlist={toggleWishlist}
                cart={user ? cart : []}
                onAddToCart={addToCart}
              />
            }
          />
          <Route
            path="/wishlist"
            element={
              <ProtectedRoute
                user={user}
                message="Silakan login untuk melihat Wishlist kamu."
              >
                <Wishlist
                  products={products}
                  wishlist={wishlist}
                  onToggleWishlist={toggleWishlist}
                  cart={cart}
                  onAddToCart={addToCart}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute
                user={user}
                message="Silakan login untuk membuka keranjang belanja."
              >
                <Cart
                  cart={cart}
                  onAddToCart={addToCart}
                  onRemoveFromCart={removeFromCart}
                  wishlist={wishlist}
                  onToggleWishlist={toggleWishlist}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute
                user={user}
                message="Silakan login terlebih dahulu untuk melakukan pembayaran."
              >
                <Checkout
                  cart={cart}
                  onAddToCart={addToCart}
                  onRemoveFromCart={removeFromCart}
                  onClearCart={clearCart}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/try-on"
            element={
              <VirtualTryOn
                products={products}
                wishlist={user ? wishlist : []}
                onToggleWishlist={toggleWishlist}
                cart={user ? cart : []}
                onAddToCart={addToCart}
              />
            }
          />
          <Route path="/auth" element={<Auth onLogin={handleLogin} />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute
                user={user}
                message="Silakan login terlebih dahulu untuk membuka halaman Profil."
              >
                <Profile
                  user={user}
                  onUpdateUser={updateUser}
                  onLogout={handleLogout}
                  products={products}
                  wishlist={wishlist}
                  cart={cart}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/seller/wardrobe"
            element={
              <ProtectedRoute
                user={user}
                message="Silakan login untuk mengakses Seller Mode & menambah produk."
              >
                <SellerWardrobe
                  user={user}
                  products={products}
                  onAddProduct={addProduct}
                  onToggleProductStatus={toggleProductStatus}
                  onDeleteProduct={deleteProduct}
                />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}