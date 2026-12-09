import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { DealsSection } from './components/DealsSection';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { PrayerTimingsSection } from './components/PrayerTimingsSection';
import { ContactSection } from './components/ContactSection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { MenuItem, DealItem, CartItem } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (item: MenuItem, size: 'small' | 'medium' | 'large' | 'regular') => {
    const cartId = `${item.id}-${size}`;
    const price = item.prices[size] || item.prices.regular || 0;

    setCartItems(prev => {
      const existingIndex = prev.findIndex(ci => ci.cartId === cartId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      } else {
        return [
          ...prev,
          {
            cartId,
            productId: item.id,
            name: item.name,
            price,
            size,
            quantity: 1,
            image: item.image,
            category: item.category,
          }
        ];
      }
    });

    setIsCartOpen(true);
  };

  const handleAddDealToCart = (deal: DealItem) => {
    const cartId = `deal-${deal.id}`;

    setCartItems(prev => {
      const existingIndex = prev.findIndex(ci => ci.cartId === cartId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      } else {
        return [
          ...prev,
          {
            cartId,
            productId: deal.id,
            name: deal.name,
            price: deal.price,
            quantity: 1,
            image: deal.image,
            category: 'deal',
          }
        ];
      }
    });

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.cartId === cartId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (cartId: string) => {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const scrollToSection = (sectionId: string) => {
    setActiveTab(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-orange-500 selection:text-white">
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={totalCartCount}
        openCart={() => setIsCartOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          onExploreMenu={() => scrollToSection('menu')}
          onExploreDeals={() => scrollToSection('deals')}
        />

        <MenuSection onAddToCart={handleAddToCart} />

        <DealsSection onAddDealToCart={handleAddDealToCart} />

        <AboutSection />

        <GallerySection />

        <PrayerTimingsSection />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
