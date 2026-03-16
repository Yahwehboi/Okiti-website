import React, { useState } from "react";

function ContactUs() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (name && email && message) {
      const text = "Hello Okiti! My name is " + name + " (" + email + "). " + message;
      const url = "https://wa.me/yournumber?text=" + encodeURIComponent(text);
      window.open(url, "_blank");
      setSent(true);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-serif text-4xl font-bold mb-4">Contact Us</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-10">
        We would love to hear from you. Send us a message and we will respond as soon as possible.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">

        <div className="space-y-6">

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-primary">location_on</span>
            </div>
            <div>
              <h3 className="font-bold mb-1">Our Location</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                123 Luxury Lane, Fashion District, Lagos, Nigeria
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-primary">chat</span>
            </div>
            <div>
              <h3 className="font-bold mb-1">WhatsApp</h3>
              <p className="text-primary text-sm cursor-pointer hover:underline"
                onClick={() => window.open("https://wa.me/yournumber", "_blank")}>
                Chat with us on WhatsApp
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-primary">mail</span>
            </div>
            <div>
              <h3 className="font-bold mb-1">Email</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                hello@okiti.com
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-primary">schedule</span>
            </div>
            <div>
              <h3 className="font-bold mb-1">Business Hours</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Monday - Saturday: 9am - 6pm
              </p>
            </div>
          </div>

        </div>

        <div className="space-y-4">
          {sent ? (
            <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 text-center">
              <span className="material-symbols-outlined text-primary text-4xl mb-3">check_circle</span>
              <h3 className="font-bold text-lg mb-2">Message Sent!</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                We have opened WhatsApp with your message. We will get back to you shortly!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold block mb-2">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full bg-white dark:bg-slate-800 border border-primary/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-sm font-bold block mb-2">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full bg-white dark:bg-slate-800 border border-primary/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-sm font-bold block mb-2">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you?"
                  rows={4}
                  className="w-full bg-white dark:bg-slate-800 border border-primary/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary resize-none"
                />
              </div>
              <button
                onClick={handleSubmit}
                className="w-full bg-primary text-background-dark font-bold py-4 rounded-lg hover:bg-primary/90 transition-all"
              >
                Send Message via WhatsApp
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default ContactUs;