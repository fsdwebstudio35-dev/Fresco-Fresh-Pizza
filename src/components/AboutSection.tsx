import React from 'react';
import { CUSTOMER_REVIEWS } from '../data/menuData';
import { Flame, Star, ShieldCheck, Heart, Award, Users } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-zinc-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* Left Image Collage */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden border border-zinc-800 shadow-xl h-64">
                  <img
                    src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
                    alt="Restaurant Ambiance"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden border border-zinc-800 shadow-xl h-48 bg-gradient-to-tr from-emerald-600 to-teal-600 p-6 flex flex-col justify-center text-white">
                  <Flame className="w-8 h-8 text-green-300 mb-2" />
                  <span className="text-3xl font-extrabold">100%</span>
                  <span className="text-sm font-medium text-emerald-100">Wood-Fired Authentic Flavor</span>
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <div className="rounded-3xl overflow-hidden border border-zinc-800 shadow-xl h-48 bg-zinc-950 p-6 flex flex-col justify-center text-white border-zinc-800">
                  <ShieldCheck className="w-8 h-8 text-emerald-400 mb-2" />
                  <span className="text-3xl font-extrabold">Fresh</span>
                  <span className="text-sm font-medium text-zinc-400">Dough & Mozzarella Daily</span>
                </div>
                <div className="rounded-3xl overflow-hidden border border-zinc-800 shadow-xl h-64">
                  <img
                    src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
                    alt="Pizza Baking"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Text Content */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5 rounded-full mb-4">
              <Heart className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-emerald-300 tracking-wider uppercase">
                Our Story & Passion
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
              Crafting <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Culinary Perfection</span> Every Single Day
            </h2>

            <p className="text-zinc-300 text-base sm:text-lg mb-6 leading-relaxed">
              Founded with a burning passion for authentic Italian pizza making combined with local flavors, <strong className="text-white">Fresco Fresh Pizza</strong> has become a household name for quality food lovers.
            </p>

            <p className="text-zinc-400 text-base mb-8 leading-relaxed">
              We never compromise on ingredients. Our dough is kneaded fresh every morning, allowed to rise slowly for optimum texture, topped with 100% pure mozzarella cheese, and baked to golden perfection.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-zinc-800">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base">Master Chefs</h4>
                  <p className="text-xs text-zinc-400">Years of culinary expertise in every slice.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base">Happy Customers</h4>
                  <p className="text-xs text-zinc-400">Over 50,000+ satisfied pizza lovers.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Customer Reviews Section */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              What Our Customers Say
            </h3>
            <p className="text-zinc-400 text-sm">
              Real reviews from real food lovers who order from Fresco Fresh Pizza.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CUSTOMER_REVIEWS.map(review => (
              <div
                key={review.id}
                className="bg-zinc-950 border border-zinc-800/80 p-8 rounded-3xl shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-zinc-300 text-sm italic mb-6 leading-relaxed">
                    "{review.comment}"
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-bold text-sm">{review.author}</h4>
                    <span className="text-xs text-emerald-400">{review.dish}</span>
                  </div>
                  <span className="text-xs text-zinc-500">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
