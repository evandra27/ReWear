import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Explore from './pages/Explore';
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

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Navbar wishlistCount={wishlist.length} cartCount={cart.length} />
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={<Home wishlist={wishlist} onToggleWishlist={toggleWishlist} />}
            />
            <Route
              path="/explore"
              element={<Explore wishlist={wishlist} onToggleWishlist={toggleWishlist} />}
            />
            <Route
              path="/try-on"
              element={
                <VirtualTryOn
                  wishlist={wishlist}
                  onToggleWishlist={toggleWishlist}
                  cart={cart}
                  onAddToCart={(item) => setCart((prev) => [...prev, item])}
                />
              }
            />
            <Route path="/auth" element={<Auth />} />
            <Route path="/seller/wardrobe" element={<SellerWardrobe />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}