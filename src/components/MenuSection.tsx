import React, { useState } from 'react';
import { MenuItem, CategoryType } from '../types';
import { MENU_ITEMS } from '../data/menuData';
import { ShoppingBag, Flame, Sparkles, Check } from 'lucide-react';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem, size: 'small' | 'medium' | 'large' | 'regular') => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [selectedSizes, setSelectedSizes] = useState<{ [key: string]: 'small' | 'medium' | 'large' | 'regular' }>({});
  const [addedAnimationId, setAddedAnimationId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'pizza', label: 'Pizzas' },
    { id: 'burger', label: 'Burgers' },
    { id: 'sides', label: 'Sides & Fries' },
    { id: 'beverage', label: 'Beverages' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === selectedCategory);

  const handleSizeChange = (itemId: string, size: 'small' | 'medium' | 'large' | 'regular') => {
    setSelectedSizes(prev => ({ ...prev, [itemId]: size }));
  };

  const handleAdd = (item: MenuItem) => {
    const defaultSize = item.prices.small ? 'small' : item.prices.medium ? 'medium' : 'regular';
    const chosenSize = selectedSizes[item.id] || defaultSize;
    
    onAddToCart(item, chosenSize);
    
    setAddedAnimationId(item.id);
    setTimeout(() => {
      setAddedAnimationId(null);
    }, 1000);
  };

  const getActivePrice = (item: MenuItem) => {
    const defaultSize = item.prices.small ? 'small' : item.prices.medium ? 'medium' : 'regular';
    const chosenSize = selectedSizes[item.id] || defaultSize;
    return item.prices[chosenSize] || item.prices.regular || 0;
  };

  return (
    <section id="menu" className="py-24 bg-gradient-to-b from-zinc-950 via-zinc-900/60 to-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5 rounded-full mb-4">
            <Flame className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-emerald-300 tracking-wider uppercase">
              Delicious & Fresh
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Our Signature <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Food Menu</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Prepared with hand-tossed dough, farm-fresh vegetables, secret spices, and premium halal meats. Choose your favorite item and size below!
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as CategoryType)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-600/30 scale-105'
                  : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white border border-zinc-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => {
            const currentPrice = getActivePrice(item);
            const isAdded = addedAnimationId === item.id;
            
            return (
              <div
                key={item.id}
                className="bg-zinc-950 border border-zinc-800/80 rounded-3xl overflow-hidden shadow-xl hover:border-emerald-500/50 transition-all duration-300 flex flex-col group"
              >
                {/* Image & Tags */}
                <div className="relative h-56 overflow-hidden bg-zinc-900">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
                  
                  {item.tags && item.tags.length > 0 && (
                    <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                      {item.tags.map(tag => (
                        <span
                          key={tag}
                          className="bg-zinc-950/80 backdrop-blur-md text-emerald-400 border border-emerald-500/30 text-[11px] font-bold px-3 py-1 rounded-full shadow"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="absolute bottom-4 right-4 bg-zinc-950/95 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-zinc-800 shadow-xl">
                    <span className="text-xs text-zinc-400">Price: </span>
                    <span className="text-white font-extrabold text-base">PKR {currentPrice}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-zinc-400 text-sm mb-6 line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div>
                    {/* Size Selector for Pizzas / Items with sizes */}
                    {item.prices.small && (
                      <div className="mb-4">
                        <label className="text-xs text-zinc-400 font-medium block mb-1.5 uppercase tracking-wider">
                          Select Size:
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {(['small', 'medium', 'large'] as const).map(size => {
                            if (!item.prices[size]) return null;
                            const defaultSize = item.prices.small ? 'small' : 'medium';
                            const activeSize = selectedSizes[item.id] || defaultSize;
                            const isSelected = activeSize === size;

                            return (
                              <button
                                key={size}
                                onClick={() => handleSizeChange(item.id, size)}
                                className={`py-1.5 px-2 rounded-xl text-xs font-bold capitalize transition-all border ${
                                  isSelected
                                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-600/30'
                                    : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-white'
                                }`}
                              >
                                {size}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Add to Cart Button */}
                    <button
                      onClick={() => handleAdd(item)}
                      className={`w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all duration-200 ${
                        isAdded
                          ? 'bg-emerald-700 text-white scale-95'
                          : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-950/30 hover:scale-[1.02]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4 animate-bounce" />
                          <span>Added to Cart!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>Add to Cart (PKR {currentPrice})</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
