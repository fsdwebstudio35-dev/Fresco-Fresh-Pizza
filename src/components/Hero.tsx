import React from 'react';
import { Sparkles, Flame, ArrowRight, ShieldCheck, Clock, Award } from 'lucide-react';

interface HeroProps {
  onExploreMenu: () => void;
  onExploreDeals: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onExploreDeals }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-zinc-950 via-zinc-900/90 to-zinc-950">
      {/* Background Glow & Ambient Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-emerald-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-teal-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 px-4 py-2 rounded-full mb-6 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
              <span className="text-xs sm:text-sm font-semibold text-emerald-300 tracking-wide uppercase">
                Authentic Wood-Fired Italian Taste
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
              Fresh Pizza, <br />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-green-300 bg-clip-text text-transparent">
                Fresh Happiness!
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-zinc-300 mb-8 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Experience the unmatched crunch of hand-tossed dough, 100% pure mozzarella cheese, rich aromatic herbs, and premium halal toppings crafted daily at Fresco Fresh Pizza.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <button
                onClick={onExploreMenu}
                className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-emerald-950/40 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 text-base"
              >
                <span>Explore Food Menu</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onExploreDeals}
                className="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 hover:text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 text-base shadow-lg"
              >
                <Flame className="w-5 h-5 text-emerald-400" />
                <span>View Special Deals</span>
              </button>
            </div>

            {/* Feature Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-zinc-800/80 max-w-lg mx-auto lg:mx-0">
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-lg">
                  <ShieldCheck className="w-5 h-5" />
                  <span>100%</span>
                </div>
                <span className="text-xs text-zinc-400 text-center lg:text-left">Pure Mozzarella</span>
              </div>

              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-lg">
                  <Clock className="w-5 h-5" />
                  <span>30 Min</span>
                </div>
                <span className="text-xs text-zinc-400 text-center lg:text-left">Super Fast Delivery</span>
              </div>

              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-lg">
                  <Award className="w-5 h-5" />
                  <span>4.9 / 5</span>
                </div>
                <span className="text-xs text-zinc-400 text-center lg:text-left">Customer Rating</span>
              </div>
            </div>

          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Glow Ring */}
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-600 to-teal-500 rounded-3xl blur-2xl opacity-20 animate-pulse" />
              
              <div className="relative rounded-3xl overflow-hidden border-2 border-zinc-800 shadow-2xl bg-zinc-900 group">
                <img
                  src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=80"
                  alt="Delicious Fresco Fresh Pizza"
                  className="w-full h-[420px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                
                {/* Floating Badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-zinc-950/80 backdrop-blur-md border border-zinc-800/80 p-4 rounded-2xl flex items-center justify-between shadow-xl">
                  <div>
                    <span className="text-xs text-emerald-400 font-semibold tracking-wider uppercase block">
                      Featured Masterpiece
                    </span>
                    <h3 className="text-white font-bold text-lg">Chicken Tikka Special</h3>
                  </div>
                  <div className="bg-emerald-600 text-white font-extrabold px-3 py-1.5 rounded-xl text-sm shadow-md">
                    From PKR 850
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
