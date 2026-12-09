import React, { useState, useEffect } from 'react';
import { ShoppingBag, Phone, Menu as MenuIcon, X, Flame, Clock, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  openCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, cartCount, openCart }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Food Menu' },
    { id: 'deals', label: 'Special Deals' },
    { id: 'about', label: 'About Us' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'prayer', label: 'Prayer Timings' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-zinc-950/95 backdrop-blur-xl shadow-2xl border-b border-emerald-500/20 py-3'
            : 'bg-gradient-to-b from-zinc-950/95 via-zinc-950/70 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-emerald-600 via-teal-500 to-green-400 p-0.5 shadow-lg shadow-emerald-600/30 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                <div className="w-full h-full bg-zinc-950 rounded-full flex items-center justify-center">
                  <Flame className="w-6 h-6 text-emerald-500 fill-emerald-500 animate-pulse" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xl sm:text-2xl font-black tracking-wider text-white uppercase font-sans">
                    Fresco<span className="text-emerald-400">Fresh</span>
                  </span>
                </div>
                <p className="text-[10px] text-zinc-400 tracking-widest uppercase font-medium -mt-1">
                  Wood-Fired Pizza & More
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-zinc-900/60 border border-zinc-800 px-3 py-1.5 rounded-full shadow-inner">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    activeTab === link.id
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/30'
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-800/60'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Actions: Cart & WhatsApp & Mobile Menu */}
            <div className="flex items-center gap-3">
              {/* WhatsApp Quick CTA */}
              <a
                href="https://wa.me/923016337574?text=Hello%20Fresco%20Fresh%20Pizza!%20I%20would%20like%20to%20place%20an%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-2 rounded-full text-xs font-semibold shadow-lg shadow-emerald-900/20 transition-all duration-200 hover:scale-105"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+92 301 6337574</span>
              </a>

              {/* Cart Button */}
              <button
                onClick={openCart}
                className="relative bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-white p-2.5 rounded-full transition-all duration-200 hover:scale-105 shadow-md flex items-center justify-center"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5 text-emerald-400" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-zinc-950 animate-bounce">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white p-2.5 rounded-full transition-colors"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-zinc-950/98 border-b border-zinc-800 shadow-2xl backdrop-blur-xl px-6 py-6 transition-all animate-fadeIn">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-left px-4 py-3 rounded-xl text-base font-medium transition-all ${
                    activeTab === link.id
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                      : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              ))}

              <div className="pt-4 mt-2 border-t border-zinc-800/80 flex flex-col gap-3">
                <a
                  href="https://wa.me/923016337574?text=Hello%20Fresco%20Fresh%20Pizza!%20I%20would%20like%20to%20place%20an%20order."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-emerald-600 text-white py-3 rounded-xl font-semibold shadow-lg"
                >
                  <Phone className="w-4 h-4" />
                  <span>Order via WhatsApp (+92 301 6337574)</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
