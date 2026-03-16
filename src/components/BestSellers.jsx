import React from "react";
import { bestSellers } from "../data";

function BestSellerCard({ name, price, badge, image, alt }) {
  return (
    <div className="min-w-[280px] group">
      <div className="relative aspect-square rounded-xl overflow-hidden mb-4">
        <img
          src={image}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {badge && (
          <div className="absolute top-3 left-3 bg-background-dark text-primary text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
            {badge}
          </div>
        )}
      </div>
      <h3 className="font-bold text-lg">{name}</h3>
      <p className="text-primary font-bold">${price.toFixed(2)}</p>
    </div>
  );
}

function BestSellers() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="font-serif text-3xl font-bold">Best Sellers</h2>
            <p className="text-slate-500">Most loved by our community</p>
          </div>
          <a href="#" className="text-primary font-bold flex items-center gap-1 hover:underline">
            View All
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>
        <div className="flex gap-6 overflow-x-auto no-scrollbar pb-8">
          {bestSellers.map((item) => (
            <BestSellerCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BestSellers;