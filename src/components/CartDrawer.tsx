import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, Plus, Minus, ShoppingBag, Send, Phone, CheckCircle2 } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? 150 : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    // Format WhatsApp message
    let message = `🍕 *NEW ORDER - FRESCO FRESH PIZZA* 🍕\n\n`;
    message += `👤 *Customer Name:* ${customerName}\n`;
    message += `📞 *Phone Number:* ${customerPhone}\n`;
    message += `📍 *Delivery Address:* ${deliveryAddress}\n`;
    if (orderNotes) {
      message += `📝 *Instructions:* ${orderNotes}\n`;
    }
    message += `\n------------------------------------\n`;
    message += `🛒 *ORDER ITEMS:*\n`;

    cartItems.forEach((item, index) => {
      message += `${index + 1}. *${item.name}* ${item.size ? `(${item.size.toUpperCase()})` : ''}\n`;
      message += `   Qty: ${item.quantity} x PKR ${item.price} = *PKR ${item.quantity * item.price}*\n`;
    });

    message += `------------------------------------\n`;
    message += `🛍️ *Subtotal:* PKR ${subtotal}\n`;
    message += `🛵 *Delivery Fee:* PKR ${deliveryFee}\n`;
    message += `💰 *Grand Total:* *PKR ${grandTotal}*\n\n`;
    message += `_Thank you for ordering from Fresco Fresh Pizza!_`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/923016337574?text=${encodedMessage}`;

    setOrderPlaced(true);
    window.open(whatsappUrl, '_blank');

    setTimeout(() => {
      setOrderPlaced(false);
      onClearCart();
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-zinc-950/80 backdrop-blur-md animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-zinc-950 border-l border-zinc-800 shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-white font-bold text-lg">Your Food Cart</h2>
                <p className="text-xs text-zinc-400">{cartItems.length} items selected</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {orderPlaced ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 animate-bounce" />
                <h3 className="text-2xl font-bold text-white">Order Sent to WhatsApp!</h3>
                <p className="text-zinc-300 text-sm">
                  Your WhatsApp has opened with the order details. We are preparing your delicious food right now!
                </p>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-16">
                <div className="w-20 h-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-600 mb-2">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-white font-bold text-lg">Your cart is empty</h3>
                <p className="text-zinc-500 text-sm max-w-xs">
                  Explore our food menu or special deals and add delicious items to your cart!
                </p>
              </div>
            ) : (
              <>
                {/* Items List */}
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.cartId}
                      className="bg-zinc-900/80 border border-zinc-800 p-4 rounded-2xl flex items-center gap-4 shadow-md"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0 border border-zinc-700"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-white font-bold text-sm truncate">{item.name}</h4>
                        {item.size && (
                          <span className="text-[11px] text-orange-400 uppercase font-semibold block">
                            Size: {item.size}
                          </span>
                        )}
                        <span className="text-zinc-400 text-xs font-semibold">
                          PKR {item.price} each
                        </span>

                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-lg overflow-hidden">
                            <button
                              onClick={() => onUpdateQuantity(item.cartId, -1)}
                              className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-white text-xs font-bold">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.cartId, 1)}
                              className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            onClick={() => onRemoveItem(item.cartId)}
                            className="text-red-400 hover:text-red-300 p-1.5 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-white font-extrabold text-sm">
                          PKR {item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Customer Checkout Form */}
                <form onSubmit={handleWhatsAppCheckout} className="space-y-4 pt-4 border-t border-zinc-800">
                  <h3 className="text-white font-bold text-sm uppercase tracking-wider">
                    Delivery Information
                  </h3>

                  <div>
                    <label className="text-xs text-zinc-400 font-medium block mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Muhammad Ali"
                      className="w-full bg-zinc-900 border border-zinc-800 text-white px-3.5 py-2.5 rounded-xl text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 font-medium block mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="e.g. 0300 1234567"
                      className="w-full bg-zinc-900 border border-zinc-800 text-white px-3.5 py-2.5 rounded-xl text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 font-medium block mb-1">Delivery Address *</label>
                    <textarea
                      rows={2}
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="House/Flat No, Street, Area, City"
                      className="w-full bg-zinc-900 border border-zinc-800 text-white px-3.5 py-2.5 rounded-xl text-sm focus:outline-none focus:border-orange-500 resize-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 font-medium block mb-1">Special Instructions (Optional)</label>
                    <input
                      type="text"
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      placeholder="e.g. Extra spicy, extra ketchup"
                      className="w-full bg-zinc-900 border border-zinc-800 text-white px-3.5 py-2.5 rounded-xl text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </form>
              </>
            )}
          </div>

          {/* Footer & Checkout Total */}
          {cartItems.length > 0 && !orderPlaced && (
            <div className="p-6 border-t border-zinc-800 bg-zinc-900/50 space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal</span>
                  <span className="text-white font-medium">PKR {subtotal}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Delivery Charges</span>
                  <span className="text-white font-medium">PKR {deliveryFee}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-white pt-2 border-t border-zinc-800">
                  <span>Grand Total</span>
                  <span className="text-orange-400">PKR {grandTotal}</span>
                </div>
              </div>

              <button
                onClick={handleWhatsAppCheckout}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-emerald-900/30 transition-transform hover:scale-[1.02]"
              >
                <Phone className="w-5 h-5" />
                <span>Order via WhatsApp (+92 301 6337574)</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
