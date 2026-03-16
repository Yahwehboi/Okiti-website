import React from "react";
import { catalogueProducts } from "../data";

function Fragrances({ onAddToCart }) {
  const fragrances = catalogueProducts.filter(
    (p) => p.category === "Perfume Oil" || p.category === "Perfume Spray"
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="font-serif text-4xl font-bold mb-4">Fragrances</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-10">
        Explore our premium collection of perfumes and oils.
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {fragrances.map((product) => (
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

export default Fragrances;