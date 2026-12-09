import React from 'react';
import { Flame, Phone, MapPin, Clock, Heart, Sparkles } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const handleNav = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Proposal Banner */}
        <div className="bg-gradient-to-r from-emerald-950/60 via-zinc-900 to-teal-950/60 border border-emerald-500/30 p-6 sm:p-8 rounded-3xl mb-16 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mx-auto md:mx-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider block">
                Professional Website Proposal Demo
              </span>
              <h3 className="text-white font-extrabold text-xl sm:text-2xl">
                Ready to take Fresco Fresh Pizza online?
              </h3>
              <p className="text-zinc-400 text-sm mt-1">
                This high-performance website is fully responsive, lightning fast, and includes WhatsApp ordering!
              </p>
            </div>
          </div>
          <a
            href="https://wa.me/923016337574?text=Hello!%20I%20reviewed%20the%20website%20demo%20for%20Fresco%20Fresh%20Pizza%20and%20want%20to%20discuss."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg transition-transform hover:scale-105 shrink-0 flex items-center gap-2 text-sm"
          >
            <Phone className="w-4 h-4" />
            <span>Contact Developer</span>
          </a>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-zinc-800/80">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-zinc-950 rounded-full flex items-center justify-center">
                  <Flame className="w-5 h-5 text-emerald-500 fill-emerald-500" />
                </div>
              </div>
              <span className="text-xl font-black tracking-wider text-white uppercase">
                Fresco<span className="text-emerald-400">Fresh</span>
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Authentic wood-fired pizzas, juicy crispy burgers, and delicious special deals delivered fresh to your doorstep in minutes.
            </p>
            <div className="flex items-center gap-2 text-zinc-300 text-xs font-semibold">
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp: +92 301 6337574</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => handleNav('home')} className="text-zinc-400 hover:text-emerald-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('menu')} className="text-zinc-400 hover:text-emerald-400 transition-colors">
                  Food Menu
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('deals')} className="text-zinc-400 hover:text-emerald-400 transition-colors">
                  Special Deals
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="text-zinc-400 hover:text-emerald-400 transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('gallery')} className="text-zinc-400 hover:text-emerald-400 transition-colors">
                  Gallery
                </button>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 uppercase tracking-wider">Opening Hours</h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-medium block">Mon – Sun: 12:00 PM – 02:00 AM</span>
                  <span className="text-xs text-zinc-500">Dine-in, Takeaway & Delivery</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Main Commercial Market, Block B, Demo City</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Prayer Note */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 uppercase tracking-wider">Prayer Observance</h4>
            <p className="text-zinc-400 text-sm leading-relaxed mb-4">
              We pause briefly during daily prayer times (Fajr, Zuhr, Asar, Maghrib, Isha) to serve our community with barakah.
            </p>
            <button
              onClick={() => handleNav('prayer')}
              className="text-xs bg-zinc-900 border border-zinc-800 hover:border-emerald-500 text-emerald-400 font-semibold px-4 py-2 rounded-xl transition-colors"
            >
              View Daily Prayer Timings &rarr;
            </button>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© {new Date().getFullYear()} Fresco Fresh Pizza. All rights reserved. Professional Demo Proposal.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
            <span>for restaurant growth</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
