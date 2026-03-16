import React from "react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center">
          <div className="flex-1 space-y-6">
            <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
              Exquisite Collection
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl font-bold leading-tight text-slate-900 dark:text-slate-50">
              Luxury Fragrance &amp; <br />
              <span className="text-primary italic">Fashion Essentials</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg">
              Discover premium perfumes and stylish accessories crafted for
              those who appreciate the finer things in life.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/fragrances")}
                className="bg-primary hover:bg-primary/90 text-background-dark font-bold px-8 py-4 rounded-lg transition-all transform hover:scale-[1.02]"
              >
                Browse Collection
              </button>
              <button
                onClick={() => navigate("/new-arrivals")}
                className="border border-primary/30 hover:bg-primary/5 text-primary font-bold px-8 py-4 rounded-lg transition-all"
              >
                New Arrivals
              </button>
            </div>
          </div>
          <div className="flex-1">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-primary/10">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGWMbPsSOjwlye9GOh6nmXfFk5vXQlZoPMerz-RHBfGj_0pInAwl0PPGnKGww3MxpPwKEgFY9AnIR1n7tdHlbwFo3A8ZAn5nh06FO0fXJMxy3TKF4yrfE5WSQr-ef8XH4iec-FotifdaSKQJZa7LrZsUgpOA3xThc83tdWPSrOSTWb20SwH5jd2L8UsAR5qgt9P2D7QxEe73qZb7cBtM53ujeOFGorZkvlqWbRkbGUFBq_mKFkPh3NpT8tay9g3h4ltxxA_FJ61VU"
                alt="Luxury perfume bottle on a marble surface"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark/60 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;