import React from "react";

function ReturnCenter() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-serif text-4xl font-bold mb-4">Return Center</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-10">
        Last updated: January 2024
      </p>

      <div className="space-y-10 text-slate-600 dark:text-slate-400 leading-relaxed">

        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
            Our Return Policy
          </h2>
          <p>
            We want you to be completely satisfied with your purchase. If you
            are not happy with your order for any reason, we accept returns
            within 14 days of delivery. Items must be unused, unopened, and
            in their original packaging.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
            Items Eligible for Return
          </h2>
          <div className="bg-primary/5 border border-primary/10 rounded-xl p-6 space-y-3">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">check_circle</span>
              <span>Unopened perfume bottles and oils</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">check_circle</span>
              <span>Unworn jewelry in original packaging</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">check_circle</span>
              <span>Sealed gift boxes</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-red-500">cancel</span>
              <span>Opened or used fragrances</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-red-500">cancel</span>
              <span>Customized or personalized items</span>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
            How to Return
          </h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary text-background-dark flex items-center justify-center font-bold text-sm flex-shrink-0">1</div>
              <p>Contact us on WhatsApp or email within 14 days of receiving your order.</p>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary text-background-dark flex items-center justify-center font-bold text-sm flex-shrink-0">2</div>
              <p>We will provide you with a return address and instructions.</p>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary text-background-dark flex items-center justify-center font-bold text-sm flex-shrink-0">3</div>
              <p>Pack the item securely and ship it back to us.</p>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary text-background-dark flex items-center justify-center font-bold text-sm flex-shrink-0">4</div>
              <p>Once received and inspected, your refund will be processed within 5 business days.</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
            Refunds
          </h2>
          <p>
            Refunds are issued to the original payment method. Shipping costs
            are non-refundable unless the return is due to our error or a
            defective product.
          </p>
        </div>

      </div>
    </div>
  );
}

export default ReturnCenter;