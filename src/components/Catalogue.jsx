import React from "react";
import { catalogueProducts } from "../data";

function ProductCard({ name, price, category, image, alt, onAdd }) {
  return (
    <div className="bg-white dark:bg-background-dark rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-primary/5">

      {/* Image area */}
      <div className="aspect-[3/4] overflow-hidden relative group">
        <img
          src={image}
          alt={alt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Add to cart button - hidden until hover */}
        <button
          onClick={onAdd}
          className="absolute bottom-4 right-4 bg-primary text-background-dark p-2 rounded-full shadow-lg transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all"
        >
          <span className="material-symbols-outlined">add_shopping_cart</span>
        </button>
      </div>

      {/* Product info */}
      <div className="p-4">
        <span className="text-[10px] uppercase font-bold text-primary tracking-widest">
          {category}
        </span>
        <h3 className="font-bold text-slate-800 dark:text-slate-100 mt-1 truncate">
          {name}
        </h3>
        <p className="text-primary font-bold mt-2">${price.toFixed(2)}</p>
      </div>

    </div>
  );
}

function Catalogue({ onAddToCart }) {
  return (
    <section className="py-16 bg-background-light dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4">

        <h2 className="font-serif text-3xl font-bold mb-10 text-center">
          Exclusive Catalogue
        </h2>

        {/* 2 columns on mobile, 4 columns on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {catalogueProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onAdd={() => onAddToCart(product)}
            />
          ))}
        </div>

        {/* Load more button */}
        <div className="mt-12 text-center">
          <button className="bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 font-bold px-10 py-3 rounded-full transition-all">
            Load More Items
          </button>
        </div>

      </div>
    </section>
  );
}

export default Catalogue;