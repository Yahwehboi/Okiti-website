import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Home from "./pages/Home";
import Fragrances from "./pages/Fragrances";
import Jewelry from "./pages/Jewelry";
import GiftBoxes from "./pages/GiftBoxes";
import NewArrivals from "./pages/NewArrivals";
import ShippingPolicy from "./pages/ShippingPolicy";
import ReturnCenter from "./pages/ReturnCenter";
import ContactUs from "./pages/ContactUs";
import Faqs from "./pages/Faqs";
import { initialCartItems } from "./data";

function WhatsAppFloat() {
  const floatStyle = {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    width: "56px",
    height: "56px",
    backgroundColor: "#25D366",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 40,
    boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
    cursor: "pointer",
    textDecoration: "none",
  };
  return (
    <a href="https://wa.me/yournumber" target="_blank" rel="noreferrer" style={floatStyle}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.025 3.14l-.696 2.54 2.597-.681c.844.539 1.939.851 2.842.851 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.586-5.767-5.768-5.767zm3.387 8.213c-.154.434-.891.791-1.229.831-.337.041-.767.067-1.24-.087-.294-.096-.64-.226-1.102-.423-1.967-.838-3.23-2.856-3.328-2.99-.099-.134-.805-.968-.805-1.847 0-.878.446-1.31.606-1.488.16-.178.349-.223.465-.223.116 0 .232.001.332.006.107.005.25-.04.391.297.141.338.483 1.176.525 1.264.041.088.069.19.011.306-.058.117-.087.19-.174.292-.087.102-.183.228-.261.307-.093.095-.19.198-.081.385.109.187.484.798 1.039 1.291.716.637 1.318.835 1.505.927.187.092.297.077.407-.05.11-.127.467-.542.592-.726.125-.185.25-.155.422-.091.171.065 1.085.512 1.272.605.187.093.312.139.358.218.046.08.046.46-.108.894z" />
      </svg>
    </a>
  );
}

function MobileMenu({ isOpen, onClose }) {
  const slideClass = isOpen ? "translate-x-0" : "translate-x-full";
  return (
    <div>
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose}></div>
      )}
      <div className={"fixed top-0 right-0 h-full w-72 z-50 bg-white dark:bg-slate-900 shadow-2xl transition-transform duration-300 overflow-hidden " + slideClass}>
        <div className="p-6 h-full overflow-y-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-serif text-xl font-bold">Menu</h2>
            <button onClick={onClose} className="text-slate-400">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <div className="space-y-2">

            <Link to="/" onClick={onClose} className="flex items-center gap-2 py-3 border-b border-primary/10 hover:text-primary transition-colors font-bold text-primary">
              <span className="material-symbols-outlined text-sm">home</span>
              Home
            </Link>

            <p className="text-xs uppercase tracking-widest text-primary/60 font-bold pt-4 pb-2">Shop</p>
            <Link to="/fragrances" onClick={onClose} className="block py-3 border-b border-primary/10 hover:text-primary transition-colors">Fragrances</Link>
            <Link to="/jewelry" onClick={onClose} className="block py-3 border-b border-primary/10 hover:text-primary transition-colors">Jewelry</Link>
            <Link to="/gift-boxes" onClick={onClose} className="block py-3 border-b border-primary/10 hover:text-primary transition-colors">Gift Boxes</Link>
            <Link to="/new-arrivals" onClick={onClose} className="block py-3 border-b border-primary/10 hover:text-primary transition-colors">New Arrivals</Link>

            <p className="text-xs uppercase tracking-widest text-primary/60 font-bold pt-4 pb-2">Support</p>
            <Link to="/shipping-policy" onClick={onClose} className="block py-3 border-b border-primary/10 hover:text-primary transition-colors">Shipping Policy</Link>
            <Link to="/return-center" onClick={onClose} className="block py-3 border-b border-primary/10 hover:text-primary transition-colors">Return Center</Link>
            <Link to="/contact-us" onClick={onClose} className="block py-3 border-b border-primary/10 hover:text-primary transition-colors">Contact Us</Link>
            <Link to="/faqs" onClick={onClose} className="block py-3 border-b border-primary/10 hover:text-primary transition-colors">FAQs</Link>

          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartItems, setCartItems] = useState(initialCartItems);

  const totalItems = cartItems.reduce((sum, i) => sum + i.qty, 0);

  const handleIncrease = (id) =>
    setCartItems(cartItems.map((i) =>
      i.id === id ? { ...i, qty: i.qty + 1 } : i
    ));

  const handleDecrease = (id) =>
    setCartItems(
      cartItems
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );

  const handleAddToCart = (product) => {
    const exists = cartItems.find((i) => i.id === product.id);
    if (exists) {
      handleIncrease(product.id);
    } else {
      setCartItems([
        ...cartItems,
        { ...product, subtitle: product.category, qty: 1 },
      ]);
    }
    setCartOpen(true);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen font-display">
      <Navbar
        cartCount={totalItems}
        onCartOpen={() => setCartOpen(true)}
        onMenuOpen={() => setMenuOpen(true)}
      />
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <Routes>
        <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
        <Route path="/fragrances" element={<Fragrances onAddToCart={handleAddToCart} />} />
        <Route path="/jewelry" element={<Jewelry onAddToCart={handleAddToCart} />} />
        <Route path="/gift-boxes" element={<GiftBoxes onAddToCart={handleAddToCart} />} />
        <Route path="/new-arrivals" element={<NewArrivals onAddToCart={handleAddToCart} />} />
        <Route path="/shipping-policy" element={<ShippingPolicy />} />
        <Route path="/return-center" element={<ReturnCenter />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/faqs" element={<Faqs />} />
      </Routes>
      <Footer />
      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
      />
      <WhatsAppFloat />
    </div>
  );
}

export default App;