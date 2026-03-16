import React from "react";

const newArrivalItems = [
  {
    id: 201,
    name: "Noir Velvet Parfum",
    price: 135.0,
    category: "Perfume Spray",
    badge: "New",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBbP4ZgqhJIXohju0Vi29B6S0Tii-YMvhE24Sx_JlzG9CltovUZOlkf6VFl3L3lTKY1PZLwgzRGLTLyjyKKagm_yNn90K7tw7NU0iMXN3JgTCXVbxlTLejIK-UQbToMCeq_rVvcxLrKGo2rYMjgP2SiXGVMTNHGxDYgELCc4ykMKLi43ABirfQfJpv5toQ40yNgCzIpM3Lr7iBKNXk6b3FOlLtIPoUUMsIp4utxnLIpA7CKVedanGiDM87_2Q-jq0VgAkkNLJ7njRY",
    alt: "Noir velvet perfume bottle",
  },
  {
    id: 202,
    name: "Sapphire Chain Bracelet",
    price: 210.0,
    category: "Accessories",
    badge: "New",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAl0riZtzFYACDfqSFn-LLuTFMq5dsHqGTmbF6D9RJ1FYS2EJX5UhrvyEvebn05_HVqHn7svQfJvhQlYTDVlYfdQZxwggAATsYdL-3mSiGrIRAKzjKyUEoW08wMm63z-1ePLSWO2T_CxN8_qlRQg9PgO6k67fZQrQxUBJRwvpCUz6ivIIeGghTFqTnEbP8vrB-6g1Nd6wU6hCzv8uJ6i_p-ojwz4oaB44TcPwRq3zkWs5Ou-t7ibqHdyaJUmYaxweJjStgNGYk18aU",
    alt: "Sapphire chain bracelet jewelry",
  },
  {
    id: 203,
    name: "Amber Dusk Oil",
    price: 65.0,
    category: "Perfume Oil",
    badge: "New",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCixb6qEVsqzxOXO1KKmGpJ9DSUH-wc_6j3mj_csGbr2oCjSLT1qmfW-FC4YHYTMK7skaNO-fV52xbq_1og-JkCzLSbK0ea-pQaAtoq1Ijr4QPsMGKHU64ncMvV9FFBNqV73ourhn5Zcet3sKQ9iMz5vVvsznEmAtXalcYNY_IsZ6x3_m8QicMB42U-rwC1TyfSAtCoNibl3X4tWhl8md_d_dWVeKyudzjfrKSeQkXNva1L8rlXTed_kB21TWWdOkqs8GrVVfGmGqU",
    alt: "Amber dusk perfume oil bottle",
  },
  {
    id: 204,
    name: "Pearl Drop Earrings",
    price: 95.0,
    category: "Accessories",
    badge: "New",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9NolouVRXfesb-32vJZFmXWe48swnsCCMPbrj5MpcdCxwupzTRBSlabFUzJRfDev9PQHgzf_-h0N7h1UgrCEbLIpB200Z1xT27av7SVFN6Kg4ZZkQT7lQ6u0_sX9U2FFNmXoSV8Q4EA0FhGvBB4q0ED2TlfUP3HwSJCwa2kA1t7YW0WdWAYVfSiGOzuGOoz4Pw8mVEc8tVo1OZnfDXdwHdwEf185dnlUIUwQGqI-FgOlbokvb-0_hbpP3bSkdCLKuxfBdcyt-nCg",
    alt: "Pearl drop earrings jewelry",
  },
];

function NewArrivals({ onAddToCart }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="font-serif text-4xl font-bold mb-4">New Arrivals</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-10">
        Fresh drops just landed. Be the first to own them.
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {newArrivalItems.map((product) => (
          <div key={product.id} className="bg-white dark:bg-background-dark rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-primary/5">
            <div className="aspect-[3/4] overflow-hidden relative group">
              <img
                src={product.image}
                alt={product.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-primary text-background-dark text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                {product.badge}
              </div>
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

export default NewArrivals;