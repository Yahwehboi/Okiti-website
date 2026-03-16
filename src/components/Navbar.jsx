import React from "react";
import { Link } from "react-router-dom";

function Navbar({ cartCount, onCartOpen, onMenuOpen }) {
  return (
    <nav className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">temp_preferences_custom</span>
          <h1 className="font-serif text-xl font-bold tracking-tight">OKITI</h1>
        </Link>
        <div className="flex items-center gap-4">
          <button
            onClick={onCartOpen}
            className="relative p-2 text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-primary text-background-dark text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={onMenuOpen}
            className="p-2 text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;