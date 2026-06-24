"use client";

import React from "react";
import { QrCode as QrIcon } from "lucide-react";
import { motion } from "motion/react";

export function QrCodeComponent() {
  return (
    <div className="relative glass border border-brand/25 p-6 w-full max-w-[240px] aspect-square flex flex-col items-center justify-center text-center shadow-glass-lg overflow-hidden group">
      
      {/* Laser Scanning Line Animation */}
      <motion.div
        animate={{
          top: ["10%", "90%", "10%"]
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute left-[10%] right-[10%] h-[3px] bg-gradient-to-r from-transparent via-brand to-transparent shadow-[0_0_8px_rgba(64,137,234,0.8)] z-10 pointer-events-none"
      />

      {/* Styled QR container */}
      <div className="relative p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center transition-all group-hover:scale-105 duration-300">
        <QrIcon
          size={110}
          strokeWidth={1.5}
          className="text-brand transition-colors duration-300"
        />
        
        {/* Decorative corner markers */}
        <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-brand" />
        <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-brand" />
        <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-brand" />
        <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-brand" />
      </div>

      {/* Micro-text */}
      <div className="mt-3.5">
        <p className="text-[10px] uppercase tracking-widest text-brand-300 font-bold">Lumen Kitchen</p>
        <p className="text-[11px] text-fg/60 mt-0.5 font-semibold">Table 07 · Scan to Order</p>
      </div>

    </div>
  );
}
