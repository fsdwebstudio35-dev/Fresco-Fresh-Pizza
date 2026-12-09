import React, { useState } from 'react';
import { DealItem } from '../types';
import { SPECIAL_DEALS } from '../data/menuData';
import { Flame, Sparkles, Check, ShoppingBag, Tag } from 'lucide-react';

interface DealsSectionProps {
  onAddDealToCart: (deal: DealItem) => void;
}

export const DealsSection: React.FC<DealsSectionProps> = ({ onAddDealToCart }) => {
  const [addedDealId, setAddedDealId] = useState<string | null>(null);

  const handleAddDeal = (deal: DealItem) => {
    onAddDealToCart(deal);
    setAddedDealId(deal.id);
    setTimeout(() => {
      setAddedDealId(null);
    }, 1000);
  };

  return (
    <section id="deals" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5 rounded-full mb-4">
            <Tag className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-emerald-300 tracking-wider uppercase">
              Super Savings
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Special <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-green-300 bg-clip-text text-transparent">Combo Deals</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Enjoy massive savings with our specially crafted student, family, and party bundles loaded with your favorites!
          </p>
        </div>

        {/* Deals Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SPECIAL_DEALS.map(deal => {
            const isAdded = addedDealId === deal.id;
            const savings = deal.originalPrice ? deal.originalPrice - deal.price : 0;

            return (
              <div
                key={deal.id}
                className="bg-zinc-900 border-2 border-zinc-800 hover:border-emerald-500/60 rounded-3xl overflow-hidden shadow-2xl flex flex-col transition-all duration-300 group hover:-translate-y-1"
              >
                {/* Image Header */}
                <div className="relative h-60 overflow-hidden bg-zinc-950">
                  <img
                    src={deal.image}
                    alt={deal.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/30 to-transparent" />
                  
                  {savings > 0 && (
                    <div className="absolute top-4 left-4 bg-emerald-600 text-white font-extrabold px-3.5 py-1.5 rounded-full text-xs shadow-lg uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Save PKR {savings}</span>
                    </div>
                  )}

                  <div className="absolute bottom-4 right-4 bg-zinc-950/90 backdrop-blur-md px-4 py-2 rounded-xl border border-zinc-800 shadow-xl flex items-baseline gap-2">
                    {deal.originalPrice && (
                      <span className="text-xs text-zinc-500 line-through font-semibold">
                        PKR {deal.originalPrice}
                      </span>
                    )}
                    <span className="text-emerald-400 font-extrabold text-xl">
                      PKR {deal.price}
                    </span>
                  </div>
                </div>

                {/* Deal Details */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                      {deal.name}
                    </h3>
                    <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                      {deal.description}
                    </p>

                    <div className="mb-8">
                      <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">
                        What's Included:
                      </h4>
                      <ul className="space-y-2.5">
                        {deal.itemsIncluded.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-zinc-300 text-sm">
                            <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3 h-3" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Add Deal Button */}
                  <button
                    onClick={() => handleAddDeal(deal)}
                    className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all duration-200 ${
                      isAdded
                        ? 'bg-emerald-700 text-white scale-95'
                        : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-950/30 hover:scale-[1.02]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4 animate-bounce" />
                        <span>Deal Added to Cart!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Order Deal (PKR {deal.price})</span>
                      </>
                    )}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
