import React from "react";
import { useNavigate } from "react-router-dom";
import { categories } from "../data";

function CategoryItem({ name, image, alt, onClick }) {
  return (
    <div
      onClick={onClick}
      className="flex flex-col items-center gap-3 min-w-[100px] group cursor-pointer"
    >
      <div className="w-20 h-20 rounded-full bg-white dark:bg-slate-800 p-4 shadow-lg ring-1 ring-primary/20 group-hover:ring-primary transition-all">
        <img src={image} alt={alt} className="w-full h-full object-contain" />
      </div>
      <span className="text-sm font-medium">{name}</span>
    </div>
  );
}

function Categories() {
  const navigate = useNavigate();

  const handleCategoryClick = (name) => {
    if (name === "Spray" || name === "Oils" || name === "Boxed") {
      navigate("/fragrances");
    } else if (name === "Jewelry") {
      navigate("/jewelry");
    } else if (name === "Lifestyle") {
      navigate("/new-arrivals");
    }
  };

  return (
    <section className="py-12 bg-primary/5">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-serif text-2xl font-bold mb-8 text-center">
          Shop by Category
        </h2>
        <div className="flex justify-between items-start gap-4 overflow-x-auto no-scrollbar pb-4">
          {categories.map((cat) => (
            <CategoryItem
              key={cat.id}
              name={cat.name}
              image={cat.image}
              alt={cat.alt}
              onClick={() => handleCategoryClick(cat.name)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;