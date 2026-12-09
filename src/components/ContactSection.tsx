import React, { useState } from 'react';
import { Phone, MapPin, Mail, Send, MessageCircle, Clock, CheckCircle2 } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5 rounded-full mb-4">
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-emerald-300 tracking-wider uppercase">
              Get in Touch
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Contact <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Fresco Fresh Pizza</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Have a question, catering inquiry, or want to order directly via WhatsApp? Reach out to us anytime!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details & Info */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-xl space-y-6">
              <h3 className="text-2xl font-bold text-white mb-4">Visit & Order</h3>

              {/* WhatsApp Item */}
              <a
                href="https://wa.me/923016337574?text=Hello%20Fresco%20Fresh%20Pizza!%20I%20have%20an%20inquiry."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-emerald-500/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-zinc-400 block uppercase tracking-wider font-semibold">WhatsApp Order & Support</span>
                  <span className="text-white font-bold text-lg group-hover:text-emerald-400 transition-colors">+92 301 6337574</span>
                  <p className="text-xs text-zinc-500 mt-0.5">Click to chat instantly on WhatsApp</p>
                </div>
              </a>

              {/* Phone Item */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-950 border border-zinc-800">
                <div className="w-12 h-12 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-zinc-400 block uppercase tracking-wider font-semibold">Phone Helpline</span>
                  <span className="text-white font-bold text-lg">+92 301 6337574</span>
                  <p className="text-xs text-zinc-500 mt-0.5">Available 12:00 PM - 02:00 AM</p>
                </div>
              </div>

              {/* Address Item */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-950 border border-zinc-800">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-zinc-400 block uppercase tracking-wider font-semibold">Restaurant Branch Address</span>
                  <span className="text-white font-bold text-base">Main Commercial Market, Block B, Demo City</span>
                  <p className="text-xs text-zinc-500 mt-0.5">Dine-in, Takeaway & Free Home Delivery</p>
                </div>
              </div>

              {/* Timings */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-950 border border-zinc-800">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 text-green-400 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-zinc-400 block uppercase tracking-wider font-semibold">Opening Hours</span>
                  <span className="text-white font-bold text-base">Monday – Sunday: 12:00 PM – 02:00 AM</span>
                  <p className="text-xs text-zinc-500 mt-0.5">Open 7 days a week</p>
                </div>
              </div>

            </div>

          </div>

          {/* Contact Form & Map Placeholder */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-bold text-white mb-2">Send Us a Message</h3>
              <p className="text-zinc-400 text-sm mb-6">
                Have special event catering needs or feedback? Fill out the form below.
              </p>

              {submitted ? (
                <div className="bg-emerald-950/40 border border-emerald-500/50 p-6 rounded-2xl text-center space-y-3 animate-fadeIn">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h4 className="text-white font-bold text-lg">Message Sent Successfully!</h4>
                  <p className="text-zinc-300 text-sm">Thank you for reaching out. Our manager will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ali Ahmed"
                      className="w-full bg-zinc-950 border border-zinc-800 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 0300 1234567"
                      className="w-full bg-zinc-950 border border-zinc-800 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block mb-2">
                      Your Message / Inquiry
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message or catering requirements here..."
                      className="w-full bg-zinc-950 border border-zinc-800 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-500 text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-4 rounded-xl font-bold shadow-lg shadow-emerald-950/30 flex items-center justify-center gap-2 transition-transform hover:scale-[1.01]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>

            {/* Map Placeholder */}
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-3xl overflow-hidden shadow-xl">
              <div className="h-48 rounded-2xl bg-zinc-950 relative overflow-hidden flex items-center justify-center border border-zinc-800">
                {/* Stylized map grid background */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="text-center z-10 p-4">
                  <MapPin className="w-10 h-10 text-emerald-500 mx-auto mb-2 animate-bounce" />
                  <h4 className="text-white font-bold text-base">Fresco Fresh Pizza Location</h4>
                  <p className="text-zinc-400 text-xs mt-1">Main Commercial Market, Block B, Demo City</p>
                  <span className="inline-block mt-3 bg-zinc-900 border border-zinc-700 text-emerald-400 text-xs px-3 py-1 rounded-full font-semibold">
                    Interactive Map Preview
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
