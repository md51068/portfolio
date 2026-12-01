"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, CheckCircle2 } from "lucide-react";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    totalCount,
  } = useCart();

  const [checkoutComplete, setCheckoutComplete] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = () => {
    setCheckoutComplete(true);
    setTimeout(() => {
      clearCart();
      setCheckoutComplete(false);
      setIsOpen(false);
    }, 3500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        className="absolute inset-0 bg-oxblood/40 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-cream text-oxblood shadow-2xl flex flex-col justify-between border-l border-oxblood/15">
          {/* Header */}
          <div className="p-6 border-b border-oxblood/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-crimson" />
              <h2 className="font-serif text-2xl text-crimson font-medium">
                Your House Bag
              </h2>
              <span className="text-xs bg-pink-soft text-oxblood px-2.5 py-0.5 rounded-full font-bold ml-1">
                {totalCount}
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 text-oxblood/70 hover:text-crimson transition-colors rounded-full"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {checkoutComplete ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12 animate-fadeIn">
                <CheckCircle2 className="w-16 h-16 text-emerald-700 animate-bounce" />
                <h3 className="font-serif text-3xl text-crimson font-medium">
                  Order Received With Gratitude
                </h3>
                <p className="font-sans text-sm text-oxblood/80 font-light max-w-xs">
                  Your goods are being wrapped in tissue and lavender at the house
                  kitchen. A note has been dispatched to your email.
                </p>
              </div>
            ) : items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-16 h-16 rounded-full bg-pink-soft/50 flex items-center justify-center text-crimson mb-2">
                  <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="font-serif text-2xl text-crimson font-medium">
                  Your bag is empty
                </h3>
                <p className="font-sans text-xs uppercase tracking-wider text-oxblood/60 font-medium max-w-xs">
                  Explore The Soft Edit for washed silk pyjamas, beeswax candles,
                  and herbal bath salts.
                </p>
                <button
                  onClick={() => setIsOpen(false)}
                  className="btn-pill-outline text-xs mt-4"
                >
                  Return to shop
                </button>
              </div>
            ) : (
              <div className="divide-y divide-oxblood/10">
                {items.map((item) => (
                  <div key={item.id} className="py-4 first:pt-0 flex gap-4">
                    <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-linen flex-shrink-0 border border-oxblood/10">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-oxblood/50 font-medium">
                            {item.category}
                          </span>
                          <h4 className="font-serif text-lg font-medium text-crimson leading-tight">
                            {item.title}
                          </h4>
                        </div>
                        <span className="font-serif text-base font-bold text-oxblood">
                          £{item.price * item.quantity}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center border border-oxblood/20 rounded-full bg-white/60">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="p-1 hover:text-crimson transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-mono font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="p-1 hover:text-crimson transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-oxblood/40 hover:text-crimson transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Checkout */}
          {items.length > 0 && !checkoutComplete && (
            <div className="p-6 border-t border-oxblood/15 bg-white/40 space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-oxblood/70">
                  <span>House Delivery (London & Worldwide)</span>
                  <span className="text-emerald-700 font-medium">
                    Complimentary
                  </span>
                </div>
                <div className="flex justify-between text-oxblood/70">
                  <span>Gift Wrapping (Linen & Ribbon)</span>
                  <span className="text-emerald-700 font-medium">Included</span>
                </div>
                <div className="flex justify-between text-base font-serif font-bold text-oxblood pt-2 border-t border-oxblood/10">
                  <span>Subtotal</span>
                  <span>£{subtotal}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full btn-pill-primary py-4 text-center justify-center flex items-center gap-2"
              >
                <span>Proceed to checkout (£{subtotal})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
