"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { QrCode, Plus, Minus, Check, ArrowRight, Wallet, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { restaurant, menuItems, diners, orderLines, orderTotals, MenuItem, Diner } from "@/lib/mock-data";
import imageManifest from "@/lib/image-manifest.json";

// Typed manifest helper
const manifest = imageManifest as Record<string, { path: string; alt: string; credit: string }>;

export function PhoneMockup() {
  const [currentScreen, setCurrentScreen] = useState<"menu" | "cart" | "split" | "success">("menu");
  const [isPlaying, setIsPlaying] = useState(true);
  const [cart, setCart] = useState<Array<{ item: MenuItem; qty: number }>>([
    { item: menuItems[0], qty: 1 },
    { item: menuItems[2], qty: 1 }
  ]);
  const [splitMode, setSplitMode] = useState<"equal" | "item">("equal");
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Screen sequencing
  const screens: Array<"menu" | "cart" | "split" | "success"> = ["menu", "cart", "split", "success"];

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setCurrentScreen((prev) => {
        const currentIndex = screens.indexOf(prev);
        const nextIndex = (currentIndex + 1) % screens.length;
        return screens[nextIndex];
      });
    }, 4500); // 4.5s for readability of each screen state

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  // Cart math
  const cartSubtotal = cart.reduce((sum, item) => sum + item.item.price * item.qty, 0);
  const cartService = Math.round(cartSubtotal * 0.1);
  const cartTax = Math.round(cartSubtotal * 0.05);
  const cartTotal = cartSubtotal + cartService + cartTax;

  const handleQtyChange = (itemId: string, change: number) => {
    setCart((prev) => {
      return prev
        .map((line) => {
          if (line.item.id === itemId) {
            return { ...line, qty: Math.max(0, line.qty + change) };
          }
          return line;
        })
        .filter((line) => line.qty > 0);
    });
  };

  return (
    <div
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
      className="relative aspect-[9/19.5] w-full max-w-[310px] rounded-[3rem] border-4 border-ink bg-ink p-3 shadow-glass-lg preserve-3d"
      style={{
        boxShadow: "0 25px 50px -12px rgba(14,20,44,0.5), inset 0 2px 4px rgba(255,255,255,0.1), 0 0 0 1px rgba(64,137,234,0.2)"
      }}
    >
      {/* Screen reflections / highlights */}
      <div className="absolute inset-0 pointer-events-none rounded-[2.8rem] bg-gradient-to-tr from-white/0 via-white/5 to-white/10 z-20" />
      
      {/* Speaker and Camera notch */}
      <div className="absolute left-1/2 top-4 z-30 h-5 w-28 -translate-x-1/2 rounded-full bg-black/80 flex items-center justify-center">
        <div className="w-10 h-1 rounded-full bg-neutral-800 mr-2" />
        <div className="w-2.5 h-2.5 rounded-full bg-neutral-900 border border-neutral-800" />
      </div>

      {/* Screen Frame */}
      <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] bg-gradient-to-b from-[#0F142C] to-[#050816] text-[#F0F6FF] flex flex-col font-body">
        
        {/* Dynamic Screen Contents */}
        <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar pt-10 pb-4">
          <AnimatePresence mode="wait">
            {currentScreen === "menu" && (
              <motion.div
                key="menu"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="flex-1 flex flex-col px-4"
              >
                {/* Header */}
                <div className="flex items-center justify-between py-2 border-b border-brand/10">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-brand-300 font-semibold">{restaurant.table}</p>
                    <p className="font-heading text-base text-fg font-bold tracking-tight">{restaurant.name}</p>
                  </div>
                  <div className="flex gap-1">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand/10 border border-brand/20 text-brand">
                      <QrCode size={14} />
                    </span>
                  </div>
                </div>

                {/* Categories */}
                <div className="flex gap-2 py-3 overflow-x-auto no-scrollbar text-xs font-medium">
                  <span className="bg-brand text-white px-3 py-1 rounded-full whitespace-nowrap cursor-pointer">Mains</span>
                  <span className="bg-white/5 text-fg/70 px-3 py-1 rounded-full whitespace-nowrap cursor-pointer">Starters</span>
                  <span className="bg-white/5 text-fg/70 px-3 py-1 rounded-full whitespace-nowrap cursor-pointer">Desserts</span>
                </div>

                {/* Main Menu List */}
                <div className="flex-1 space-y-3">
                  {menuItems.filter(item => item.category === "Mains").map((item) => {
                    const manifestKey = item.imageSlug as keyof typeof manifest;
                    const imagePath = manifest[manifestKey]?.path || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80";
                    const isAdded = cart.some((c) => c.item.id === item.id);
                    
                    return (
                      <div
                        key={item.id}
                        className="flex gap-3 rounded-xl border border-white/5 bg-white/5 p-2 items-center justify-between"
                      >
                        <div className="flex items-center gap-2.5 flex-1 min-w-0">
                          <div className="relative h-12 w-12 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-800" style={{ position: "relative", height: "3rem", width: "3rem" }}>
                            <Image
                              src={imagePath}
                              alt={item.name}
                              fill
                              sizes="48px"
                              className="object-cover"
                              unoptimized
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold truncate leading-snug">{item.name}</p>
                            <p className="text-[11px] text-brand-300 font-medium mt-0.5">AED {item.price}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            if (isAdded) {
                              handleQtyChange(item.id, 1);
                            } else {
                              setCart(prev => [...prev, { item, qty: 1 }]);
                            }
                          }}
                          className={`grid h-7 w-7 place-items-center rounded-lg transition-all ${
                            isAdded ? "bg-brand text-white" : "bg-white/10 hover:bg-white/20 text-fg/70"
                          }`}
                        >
                          {isAdded ? <Check size={14} strokeWidth={3} /> : <Plus size={14} strokeWidth={2.5} />}
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Floating Cart Pinned inside screen */}
                {cart.length > 0 && (
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="mt-auto pt-4"
                  >
                    <div
                      onClick={() => setCurrentScreen("cart")}
                      className="glass-blue p-3 flex items-center justify-between cursor-pointer hover:bg-brand/20 transition-all"
                    >
                      <div className="flex items-center gap-2">
                        <ShoppingBag size={14} className="text-brand-300 animate-pulse" />
                        <span className="text-xs font-semibold">{cart.length} item{cart.length > 1 ? "s" : ""} added</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-bold">AED {cartTotal}</span>
                        <ArrowRight size={14} />
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {currentScreen === "cart" && (
              <motion.div
                key="cart"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="flex-1 flex flex-col px-4"
              >
                {/* Header */}
                <div className="py-2 border-b border-brand/10 mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold text-fg">Your Order</span>
                  <span className="text-[10px] text-brand-300 bg-brand/15 px-2 py-0.5 rounded-full font-semibold">{restaurant.table}</span>
                </div>

                {/* Cart Items List */}
                <div className="flex-1 space-y-2.5 overflow-y-auto no-scrollbar max-h-[170px]">
                  {cart.map((line) => (
                    <div key={line.item.id} className="flex items-center justify-between bg-white/5 border border-white/5 rounded-xl p-2.5">
                      <div className="min-w-0 flex-1 pr-2">
                        <p className="text-xs font-semibold truncate">{line.item.name}</p>
                        <p className="text-[10px] text-fg/50 mt-0.5">AED {line.item.price} each</p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => handleQtyChange(line.item.id, -1)}
                          className="grid h-6 w-6 place-items-center rounded bg-white/10 text-fg hover:bg-white/15"
                        >
                          <Minus size={11} strokeWidth={3} />
                        </button>
                        <span className="text-xs font-bold w-4 text-center">{line.qty}</span>
                        <button
                          onClick={() => handleQtyChange(line.item.id, 1)}
                          className="grid h-6 w-6 place-items-center rounded bg-white/10 text-fg hover:bg-white/15"
                        >
                          <Plus size={11} strokeWidth={3} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Receipt Breakdown */}
                <div className="mt-auto border-t border-white/10 pt-3 space-y-1.5 text-xs text-fg/70">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold">AED {cartSubtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service (10%)</span>
                    <span>AED {cartService}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>VAT (5%)</span>
                    <span>AED {cartTax}</span>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-2 text-sm font-bold text-fg">
                    <span>Total</span>
                    <span className="text-brand">AED {cartTotal}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2 mt-4">
                  <button
                    onClick={() => setCurrentScreen("split")}
                    className="border border-brand/30 bg-brand/10 text-brand-300 font-semibold py-2 px-1.5 rounded-xl text-xs hover:bg-brand/20 transition-all flex items-center justify-center gap-1"
                  >
                    Split Bill
                  </button>
                  <button
                    onClick={() => setCurrentScreen("success")}
                    className="bg-brand text-white font-semibold py-2 px-1.5 rounded-xl text-xs hover:bg-brand/90 transition-all flex items-center justify-center gap-1 shadow-md shadow-brand/20"
                  >
                    <Wallet size={12} />
                    Pay AED {cartTotal}
                  </button>
                </div>
              </motion.div>
            )}

            {currentScreen === "split" && (
              <motion.div
                key="split"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="flex-1 flex flex-col px-4"
              >
                {/* Header */}
                <div className="py-2 border-b border-brand/10 mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold text-fg">Split Bill</span>
                  <span className="text-xs font-bold text-brand">AED {cartTotal}</span>
                </div>

                {/* Split Mode Toggle */}
                <div className="bg-white/5 border border-white/5 rounded-xl p-1 grid grid-cols-2 text-xs mb-3">
                  <button
                    onClick={() => setSplitMode("equal")}
                    className={`py-1 rounded-lg text-center font-medium transition-all ${
                      splitMode === "equal" ? "bg-brand text-white" : "text-fg/60"
                    }`}
                  >
                    Split Equally
                  </button>
                  <button
                    onClick={() => setSplitMode("item")}
                    className={`py-1 rounded-lg text-center font-medium transition-all ${
                      splitMode === "item" ? "bg-brand text-white" : "text-fg/60"
                    }`}
                  >
                    By Item
                  </button>
                </div>

                {/* Diners list with calculated shares */}
                <div className="flex-1 space-y-2 overflow-y-auto no-scrollbar max-h-[170px]">
                  {diners.map((d, index) => {
                    let share = Math.round(cartTotal / diners.length);
                    if (splitMode === "item") {
                      // Simulating item splitting (diner 1 pays more, diner 4 pays less)
                      const distributions = [0.4, 0.25, 0.2, 0.15];
                      share = Math.round(cartTotal * distributions[index]);
                    }
                    return (
                      <div key={d.id} className="flex items-center justify-between bg-white/5 rounded-xl p-2 border border-white/5">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-sm"
                            style={{ backgroundColor: d.avatarColor }}
                          >
                            {d.name.slice(0, 2).toUpperCase()}
                          </span>
                          <span className="text-xs font-semibold">{d.name} {d.name === "Aisha" && "(You)"}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-bold text-fg">AED {share}</p>
                          <p className="text-[9px] text-fg/50">{splitMode === "equal" ? "1/4 share" : "Selected items"}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Aisha's Checkout button */}
                <button
                  onClick={() => setCurrentScreen("success")}
                  className="mt-4 bg-brand text-white font-semibold py-2.5 px-4 rounded-xl text-xs hover:bg-brand/90 transition-all flex items-center justify-center gap-2 shadow-md shadow-brand/20"
                >
                  <Wallet size={13} />
                  Pay My Share (AED {splitMode === "equal" ? Math.round(cartTotal / diners.length) : Math.round(cartTotal * 0.4)})
                </button>
              </motion.div>
            )}

            {currentScreen === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="flex-1 flex flex-col items-center justify-center px-4 text-center py-4"
              >
                {/* Animated checkmark ring */}
                <div className="relative w-16 h-16 rounded-full border-4 border-brand-300 flex items-center justify-center mb-4 bg-brand/10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.2 }}
                  >
                    <Check size={32} className="text-brand font-bold" strokeWidth={3} />
                  </motion.div>
                </div>

                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="font-heading text-lg font-bold tracking-tight text-fg"
                >
                  Payment Received
                </motion.h3>
                <p className="text-xs text-fg/60 mt-1">Order sent to the kitchen.</p>

                {/* Receipt Card */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="glass border border-brand/25 bg-white/5 w-full mt-4 p-3 text-left space-y-1.5 text-[11px]"
                >
                  <div className="flex justify-between font-bold text-fg border-b border-white/10 pb-1.5 mb-1.5">
                    <span>{restaurant.name}</span>
                    <span>{restaurant.table}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-fg/60">Receipt Number</span>
                    <span className="font-semibold text-fg">#PAYON-0941</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-fg/60">Payment Method</span>
                    <span className="font-semibold text-fg">Apple Pay</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-fg/60">Split Method</span>
                    <span className="font-semibold text-fg">{splitMode === "equal" ? "Equal Split" : "Split by Item"}</span>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-1.5 font-bold text-xs text-brand">
                    <span>Amount Paid</span>
                    <span>AED {splitMode === "equal" ? Math.round(cartTotal / diners.length) : Math.round(cartTotal * 0.4)}</span>
                  </div>
                </motion.div>

                {/* Reset button */}
                <button
                  onClick={() => {
                    setCart([
                      { item: menuItems[0], qty: 1 },
                      { item: menuItems[2], qty: 1 }
                    ]);
                    setCurrentScreen("menu");
                  }}
                  className="mt-5 text-[11px] font-semibold text-brand-300 hover:text-brand transition-colors"
                >
                  Demo menu again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Home indicator bar (iOS Style) */}
        <div className="h-1 w-28 bg-neutral-800 rounded-full mx-auto mb-2" />
      </div>
    </div>
  );
}
