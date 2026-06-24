"use client";

import { motion } from "motion/react";
import { QrCode, Bell, Heart } from "lucide-react";
import type { Feature } from "@/lib/constants";

/** Compact animated illustration for each core feature card (§6.4). */
export function FeatureVisual({ type }: { type: Feature["visual"] }) {
  switch (type) {
    case "scan":
      return (
        <div className="relative grid h-28 place-items-center overflow-hidden rounded-chip bg-brand/10">
          <QrCode size={56} strokeWidth={1.5} className="text-brand-400" />
          <motion.div
            className="absolute inset-x-6 h-0.5 bg-brand shadow-[0_0_12px_rgba(64,137,234,0.9)]"
            animate={{ top: ["18%", "82%", "18%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      );

    case "split":
      return (
        <div className="flex h-28 items-center justify-center gap-1.5 rounded-chip bg-brand/10 px-4">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-md bg-brand/70"
              initial={{ height: 8 }}
              whileInView={{ height: [8, 56, 40] }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            />
          ))}
        </div>
      );

    case "bell":
      return (
        <div className="relative grid h-28 place-items-center rounded-chip bg-brand/10">
          <motion.div
            animate={{ rotate: [0, 12, -12, 8, -8, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.2 }}
          >
            <Bell size={48} strokeWidth={1.5} className="text-brand-400" />
          </motion.div>
          <motion.span
            className="absolute right-10 top-7 h-3 w-3 rounded-full bg-brand"
            animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.2 }}
          />
        </div>
      );

    case "currency":
      return (
        <div className="relative grid h-28 place-items-center overflow-hidden rounded-chip bg-brand/10">
          {["$", "€", "₹", "£", "₺", "د.إ"].map((sym, i) => (
            <motion.span
              key={sym}
              className="absolute font-heading text-lg text-brand-400"
              style={{ left: `${12 + i * 14}%` }}
              animate={{ y: [18, -18, 18], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.25, ease: "easeInOut" }}
            >
              {sym}
            </motion.span>
          ))}
        </div>
      );

    case "chart":
      return (
        <div className="flex h-28 items-end justify-center gap-2 rounded-chip bg-brand/10 p-4">
          {[40, 65, 50, 80, 60, 95].map((h, i) => (
            <motion.div
              key={i}
              className="w-3 rounded-t bg-gradient-to-t from-brand/40 to-brand"
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
            />
          ))}
        </div>
      );

    case "loyalty":
      return (
        <div className="relative grid h-28 place-items-center rounded-chip bg-brand/10">
          <motion.div
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Heart size={48} strokeWidth={1.5} className="fill-brand/20 text-brand-400" />
          </motion.div>
          <span className="absolute bottom-4 font-heading text-xs text-brand-400">+250 pts</span>
        </div>
      );

    default:
      return null;
  }
}
