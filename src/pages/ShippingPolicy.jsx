import React from "react";

function ShippingPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-serif text-4xl font-bold mb-4">Shipping Policy</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-10">
        Last updated: January 2024
      </p>

      <div className="space-y-10 text-slate-600 dark:text-slate-400 leading-relaxed">

        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
            Processing Time
          </h2>
          <p>
            All orders are processed within 1-2 business days. Orders are not
            processed or shipped on weekends or public holidays. You will
            receive a confirmation email once your order has been dispatched.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
            Shipping Rates
          </h2>
          <div className="bg-primary/5 border border-primary/10 rounded-xl p-6 space-y-3">
            <div className="flex justify-between">
              <span>Standard Delivery (5-7 days)</span>
              <span className="text-primary font-bold">$5.00</span>
            </div>
            <div className="flex justify-between">
              <span>Express Delivery (2-3 days)</span>
              <span className="text-primary font-bold">$12.00</span>
            </div>
            <div className="flex justify-between">
              <span>Free Shipping on orders over</span>
              <span className="text-primary font-bold">$150.00</span>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
            International Shipping
          </h2>
          <p>
            We currently ship to over 30 countries worldwide. International
            shipping rates and delivery times vary by location. Customs fees
            and import duties are the responsibility of the customer.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
            Order Tracking
          </h2>
          <p>
            Once your order is shipped, you will receive a tracking number via
            WhatsApp and email. You can use this to monitor your delivery in
            real time.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
            Lost or Damaged Orders
          </h2>
          <p>
            If your order arrives damaged or is lost in transit, please contact
            us within 48 hours of the expected delivery date. We will work with
            you to resolve the issue as quickly as possible.
          </p>
        </div>

      </div>
    </div>
  );
}

export default ShippingPolicy;