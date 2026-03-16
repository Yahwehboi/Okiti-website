import React, { useState } from "react";

const faqs = [
  {
    id: 1,
    question: "How do I place an order?",
    answer:
      "You can place an order by browsing our collection, adding items to your bag, and clicking the 'Place Order on WhatsApp' button. Our team will confirm your order and arrange delivery.",
  },
  {
    id: 2,
    question: "What payment methods do you accept?",
    answer:
      "We accept bank transfers, mobile money, and cash on delivery for local orders. All payments are confirmed before dispatch.",
  },
  {
    id: 3,
    question: "How long does delivery take?",
    answer:
      "Standard delivery takes 5-7 business days. Express delivery takes 2-3 business days. International orders may take longer depending on location.",
  },
  {
    id: 4,
    question: "Are your fragrances original?",
    answer:
      "Yes! All our fragrances are 100% authentic and sourced directly from verified luxury suppliers. We guarantee the quality of every product we sell.",
  },
  {
    id: 5,
    question: "Can I return or exchange a product?",
    answer:
      "Yes, we accept returns within 14 days of delivery for unopened and unused items. Please visit our Return Center page for full details on how to process a return.",
  },
  {
    id: 6,
    question: "Do you ship internationally?",
    answer:
      "Yes, we ship to over 30 countries worldwide. International shipping rates and delivery times vary by location. Contact us on WhatsApp for a shipping quote to your country.",
  },
  {
    id: 7,
    question: "How can I track my order?",
    answer:
      "Once your order is shipped, we will send you a tracking number via WhatsApp and email so you can monitor your delivery in real time.",
  },
  {
    id: 8,
    question: "Do you offer gift wrapping?",
    answer:
      "Yes! All our gift box sets come beautifully packaged. You can also request gift wrapping for any individual item at checkout for a small additional fee.",
  },
];

function FaqItem({ faq }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-primary/10 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center p-6 text-left hover:bg-primary/5 transition-colors"
      >
        <span className="font-bold pr-4">{faq.question}</span>
        <span className="material-symbols-outlined text-primary flex-shrink-0">
          {open ? "remove" : "add"}
        </span>
      </button>
      {open && (
        <div className="px-6 pb-6 text-slate-500 dark:text-slate-400 leading-relaxed">
          {faq.answer}
        </div>
      )}
    </div>
  );
}

function Faqs() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-serif text-4xl font-bold mb-4">
        Frequently Asked Questions
      </h1>
      <p className="text-slate-500 dark:text-slate-400 mb-10">
        Everything you need to know about Okiti. Can't find your answer?
        Contact us on WhatsApp.
      </p>
      <div className="space-y-4">
        {faqs.map((faq) => (
          <FaqItem key={faq.id} faq={faq} />
        ))}
      </div>
    </div>
  );
}

export default Faqs;