import React from "react";
import { catalogueProducts } from "../data";

const giftBoxItems = [
  {
    id: 101,
    name: "Royal Oud Gift Set",
    price: 199.0,
    category: "Gift Box",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdQxlxjBmgU1wzLcxoEs8M4bR1GWIhjT_AiNIFC0oUHEx6iuFyycUL6-Ua8yLd2WNLSN04aBZNUvbLbX3m5vU1EudOXF8W3bkydpT8BbhUAC6n1TUImnZldRbtV-vk82mfJ8NY2yEghVr6Mo743N2vhAn62c0x1Dq_0NpzzlR1SOaOJL7dJll46BW4KaZX5rA6GYwuh1RdDYfxMnxS-2oRKtNa6mqoQIpyyWDB5ThlP1ZsnymWrlk57SN_t7GOHUgVyjSxo31ncKQ",
    alt: "Royal Oud luxury gift box set",
  },
  {
    id: 102,
    name: "Luxury Fragrance Trio",
    price: 249.0,
    category: "Gift Box",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmVuONcy2ZY1Ivm7UZ0YN3Da11Przb1IsDIr7wAVcN7xMAJwddEfgHKTbvzO1VnrDA2PVOT7ZcT-bpefJI3eeMftmBkzw9B5eiRY-fJswns8bFU0B8wH-ooWuG4l3ulyAY0-g2SNQyIq3Y-qhH3TzeC8esEhiHs35YN6cWECRbOyawDtNuivHk0s_74hVVBNLQeOcIvVLAMHI6NCZm1YQA8iB5avocSILGQXQg2bCrVJRTE-MyvG7xFIwaVqOypw2sdnBW3VPZsTA",
    alt: "Luxury fragrance trio gift box",
  },
  {
    id: 103,
    name: "Gold Jewelry Box",
    price: 320.0,
    category: "Gift Box",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLt18tm9EjGeCqJ7WQXjTOplrdPrI91DQJVCZ4uZlenygV2GQfKoKb0IyPu-apfS6JQKQ1hjUx5g0G5LkuuMCvUH2pkXLLJujIxrplBRrMaglGiUV4v6Tan91hFS_j6pLmyKDGdND5JWmt0KkgOjN-yoAVuOLsoD9T4ktprfHCXhzdLVQVB6HXakJUWHA1nBpwXAAQ7rArmikEOLrJxl1bxDzwGa65iivHbRvWiOrOZWVQuyzpJVsr4FfUwPYc-HL_dnvIFTGlWJ0",
    alt: "Gold jewelry gift box",
  },
  {
    id: 104,
    name: "Rose Silk Collection",
    price: 175.0,
    category: "Gift Box",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAR-7LtdYM7sheuzDAJn95gMvO_s_fE8oxNasXEBK6yivsYwTnSw1IvC4zy-uPyvA7tf4p2aFX2ijqPp6WHoG1QmP0gh6Z-RETwv0jJwPAcR245RBPCnQwQleo3sgRWEpIVO-PdAQ_H_ZcVuQcq5FNQoFAWJTLAI__HBrcWjaeNiaUE8YJSZBflzhUOrQEe6TcKzU1a0ZaZ-m0Wl4Le9WILrSDe--fkMqZVPUXbxtCOiiMfs0EYkl_0H_aKsmJ5IaAPvbT3eqzOvjY",
    alt: "Rose silk fragrance collection box",
  },
];

function GiftBoxes({ onAddToCart }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="font-serif text-4xl font-bold mb-4">Gift Boxes</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-10">
        The perfect gift for every occasion. Beautifully curated luxury sets.
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {giftBoxItems.map((product) => (
          <div key={product.id} className="bg-white dark:bg-background-dark rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-primary/5">
            <div className="aspect-[3/4] overflow-hidden relative group">
              <img
                src={product.image}
                alt={product.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <button
                onClick={() => onAddToCart(product)}
                className="absolute bottom-4 right-4 bg-primary text-background-dark p-2 rounded-full shadow-lg transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all"
              >
                <span className="material-symbols-outlined">add_shopping_cart</span>
              </button>
            </div>
            <div className="p-4">
              <span className="text-[10px] uppercase font-bold text-primary tracking-widest">{product.category}</span>
              <h3 className="font-bold text-slate-800 dark:text-slate-100 mt-1 truncate">{product.name}</h3>
              <p className="text-primary font-bold mt-2">${product.price.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GiftBoxes;