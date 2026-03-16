import React from "react";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import BestSellers from "../components/BestSellers";
import Catalogue from "../components/Catalogue";
import About from "../components/About";

function Home({ onAddToCart }) {
  return (
    <div>
      <Hero />
      <Categories />
      <BestSellers />
      <Catalogue onAddToCart={onAddToCart} />
      <About />
    </div>
  );
}

export default Home;