import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Explore from './pages/Explore';
import ProductDetail from './pages/ProductDetail';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import VirtualTryOn from './pages/VirtualTryOn';
import Auth from './pages/Auth';
import SellerWardrobe from './pages/seller/SellerWardrobe';

export default function App() {
  const [wishlist, setWishlist] = useState(['RW-8942']);
  const [cart, setCart] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToCart = (product) => {
    setCart((prev) =>
      prev.some((item) => item.id === product.id) ? prev : [...prev, product]
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Navbar wishlistCount={wishlist.length} cartCount={cart.length} />
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <Home wishlist={wishlist} onToggleWishlist={toggleWishlist} />
              }
            />
            <Route
              path="/explore"
              element={
                <Explore
                  wishlist={wishlist}
                  onToggleWishlist={toggleWishlist}
                />
              }
            />
            <Route
              path="/product/:id"
              element={
                <ProductDetail
                  wishlist={wishlist}
                  onToggleWishlist={toggleWishlist}
                  cart={cart}
                  onAddToCart={addToCart}
                />
              }
            />
            <Route
              path="/wishlist"
              element={
                <Wishlist
                  wishlist={wishlist}
                  onToggleWishlist={toggleWishlist}
                  cart={cart}
                  onAddToCart={addToCart}
                />
              }
            />
            <Route
              path="/cart"
              element={
                <Cart
                  cart={cart}
                  onAddToCart={addToCart}
                  onRemoveFromCart={removeFromCart}
                  wishlist={wishlist}
                  onToggleWishlist={toggleWishlist}
                />
              }
            />
            <Route
              path="/checkout"
              element={
                <Checkout
                  cart={cart}
                  onAddToCart={addToCart}
                  onRemoveFromCart={removeFromCart}
                  onClearCart={clearCart}
                />
              }
            />
            <Route
              path="/try-on"
              element={<VirtualTryOn onAddToCart={addToCart} />}
            />
            <Route path="/auth" element={<Auth />} />
            <Route path="/seller/wardrobe" element={<SellerWardrobe />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}