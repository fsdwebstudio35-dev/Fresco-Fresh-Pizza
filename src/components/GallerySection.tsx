import React, { useState } from 'react';
import { Sparkles, X, ZoomIn } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=80',
      title: 'Chicken Tikka Pizza',
      category: 'Signature Pizza'
    },
    {
      url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1000&q=80',
      title: 'Fajita Supreme',
      category: 'Wood-Fired'
    },
    {
      url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80',
      title: 'Crispy Zinger Burger',
      category: 'Burgers'
    },
    {
      url: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=1000&q=80',
      title: 'Loaded Cheese Fries',
      category: 'Sides'
    },
    {
      url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1000&q=80',
      title: 'Malai Boti Pizza',
      category: 'Specialty'
    },
    {
      url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
      title: 'Restaurant Ambiance',
      category: 'Dine-In'
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-emerald-300 tracking-wider uppercase">
              Visual Feast
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Our Photo <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Gallery</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Take a visual tour of our freshly baked pizzas, juicy burgers, golden sides, and welcoming restaurant atmosphere.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((img, index) => (
            <div
              key={index}
              onClick={() => setActiveImage(img.url)}
              className="relative group h-72 rounded-3xl overflow-hidden border border-zinc-800/80 cursor-pointer shadow-xl bg-zinc-900"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
                <div>
                  <span className="text-xs text-emerald-400 font-semibold uppercase tracking-wider block mb-1">
                    {img.category}
                  </span>
                  <h3 className="text-white font-bold text-xl">{img.title}</h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-zinc-900/80 border border-zinc-700 text-white flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
                  <ZoomIn className="w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          className="fixed inset-0 z-50 bg-zinc-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 z-10 bg-zinc-950/80 hover:bg-emerald-600 text-white p-3 rounded-full transition-colors border border-zinc-800 shadow-xl"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={activeImage}
              alt="Enlarged view"
              className="w-full h-[75vh] object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
};
