import React from "react";

function CartItem({ item, onIncrease, onDecrease }) {
  return (
    <div className="flex gap-4">
      <img src={item.image} alt={item.alt} className="w-20 h-20 rounded-lg object-cover" />
      <div className="flex-1">
        <h4 className="font-bold text-sm">{item.name}</h4>
        <p className="text-xs text-slate-500">{item.subtitle}</p>
        <div className="flex justify-between items-center mt-2">
          <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-800 rounded-lg px-2 py-1">
            <button onClick={() => onDecrease(item.id)} className="text-primary font-bold">-</button>
            <span className="text-sm font-bold">{item.qty}</span>
            <button onClick={() => onIncrease(item.id)} className="text-primary font-bold">+</button>
          </div>
          <span className="font-bold text-primary">${(item.price * item.qty).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

function WhatsAppButton({ total }) {
  return (
    <a href="https://wa.me/yournumber" target="_blank" rel="noreferrer" className="w-full bg-[#25D366] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform">
      <span className="material-symbols-outlined">chat</span>
      Place Order on WhatsApp
    </a>
  );
}

function Cart({ isOpen, onClose, items, onIncrease, onDecrease }) {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
  const sheetClass = isOpen ? "translate-y-0" : "translate-y-full";

  return (
    <div>
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose}></div>
      )}
      <div className={"fixed inset-x-0 bottom-0 z-50 transition-transform duration-500 bg-white dark:bg-slate-900 rounded-t-3xl shadow-xl " + sheetClass}>
        <div className="p-6">
          <div className="w-12 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mb-6"></div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">Your Bag ({itemCount})</h3>
            <button onClick={onClose} className="text-slate-400">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <div className="space-y-6 mb-8 max-h-64 overflow-y-auto no-scrollbar">
            {items.length === 0 ? (
              <p className="text-center text-slate-400 py-8">Your bag is empty.</p>
            ) : (
              items.map((item) => (
                <CartItem key={item.id} item={item} onIncrease={onIncrease} onDecrease={onDecrease} />
              ))
            )}
          </div>
          <div className="border-t border-primary/10 pt-6 space-y-4">
            <div className="flex justify-between items-center text-lg font-bold">
              <span>Total Amount</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
            <WhatsAppButton total={total} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;