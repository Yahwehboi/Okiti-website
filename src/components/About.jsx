import React from "react";

function About() {
  return (
    <section className="py-20 bg-background-dark text-slate-100 overflow-hidden relative">

      {/* Decorative angled stripe in background */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-primary/5 skew-x-12 transform translate-x-20" />

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">

        {/* Icon */}
        <span className="material-symbols-outlined text-primary text-5xl mb-6">
          verified
        </span>

        {/* Heading */}
        <h2 className="font-serif text-4xl font-bold mb-6 italic">
          The Okiti Standard
        </h2>

        {/* Quote */}
        <p className="text-xl text-slate-400 leading-relaxed font-light italic">
          "We believe that elegance is not just about being noticed, but being
          remembered. Our curation of premium scents and timeless fashion pieces
          is designed to enhance your presence and tell your unique story
          through sophistication."
        </p>

        {/* Stats */}
        <div className="mt-10 flex justify-center gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">500+</div>
            <div className="text-xs uppercase tracking-widest text-slate-500">
              Premium Scents
            </div>
          </div>

          {/* Divider line */}
          <div className="h-10 w-px bg-primary/20" />

          <div className="text-center">
            <div className="text-3xl font-bold text-primary">10k+</div>
            <div className="text-xs uppercase tracking-widest text-slate-500">
              Happy Clients
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;