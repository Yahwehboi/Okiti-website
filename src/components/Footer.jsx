import React from "react";
import { Link } from "react-router-dom";
import { shopLinks, supportLinks } from "../data";

const shopRoutes = {
  "Fragrances": "/fragrances",
  "Jewelry": "/jewelry",
  "Gift Boxes": "/gift-boxes",
  "New Arrivals": "/new-arrivals",
};

const supportRoutes = {
  "Shipping Policy": "/shipping-policy",
  "Return Center": "/return-center",
  "Contact Us": "/contact-us",
  "FAQs": "/faqs",
};

function Footer() {
  return (
    <footer className="bg-background-light dark:bg-background-dark border-t border-primary/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary text-3xl">temp_preferences_custom</span>
              <h1 className="font-serif text-2xl font-bold tracking-tight">OKITI</h1>
            </div>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-6">
              Bringing you the finest selection of global fragrances and luxury fashion accessories since 2018.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-background-dark transition-all">
                <span className="material-symbols-outlined text-xl">camera</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-background-dark transition-all">
                <span className="material-symbols-outlined text-xl">chat</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-background-dark transition-all">
                <span className="material-symbols-outlined text-xl">mail</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-[0.2em] text-primary">Shop</h4>
            <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
              {shopLinks.map((link) => (
                <li key={link}>
                  <Link to={shopRoutes[link]} className="hover:text-primary transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-[0.2em] text-primary">Support</h4>
            <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
              {supportLinks.map((link) => (
                <li key={link}>
                  <Link to={supportRoutes[link]} className="hover:text-primary transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-primary/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>2024 Okiti Fragrance and Fashion Essential. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;