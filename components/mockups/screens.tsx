"use client";

import { motion } from "motion/react";
import { QrCode, Plus, Minus, Check, Users, Split as SplitIcon } from "lucide-react";
import {
  restaurant,
  menuItems,
  orderLines,
  orderTotals,
  diners,
  currency,
} from "@/lib/mock-data";

/**
 * The four product screens shown inside <PhoneMockup> (§15.3). Each is self-contained
 * and fills the device screen. The device screen is its own dark "app" environment, so
 * these use fixed product colors (not the site theme tokens) — per §15.6 they still
 * follow the PayOn token set: Poppins, #4089EA actions, rounded in-screen cards, Lucide.
 */

const SCREEN = "flex h-full flex-col bg-gradient-to-b from-[#11193a] to-[#0b1126] text-[#F0F6FF]";

function Header({ subtitle }: { subtitle: string }) {
  return (
    <div className="flex items-center justify-between px-4 pb-3 pt-7">
      <div>
        <p className="text-[10px] uppercase tracking-widest text-brand-300">{subtitle}</p>
        <p className="font-heading text-sm">{restaurant.name}</p>
      </div>
      <span className="grid h-8 w-8 place-items-center rounded-chip bg-brand/20 text-brand-300">
        <QrCode size={15} strokeWidth={2} />
      </span>
    </div>
  );
}

export function MenuScreen() {
  return (
    <div className={SCREEN}>
      <Header subtitle={restaurant.table} />
      <div className="flex gap-2 px-4 pb-3">
        {["Starters", "Mains", "Desserts"].map((c, i) => (
          <span
            key={c}
            className={
              "rounded-chip px-2.5 py-1 text-[10px] font-medium " +
              (i === 0 ? "bg-brand text-white" : "bg-white/10 text-[#F0F6FF]/70")
            }
          >
            {c}
          </span>
        ))}
      </div>
      <div className="flex-1 space-y-2 overflow-hidden px-4">
        {menuItems.slice(0, 4).map((item, i) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-chip border border-white/10 bg-white/5 p-2"
          >
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-chip bg-brand/15 text-base">
                {item.emoji}
              </span>
              <div>
                <p className="text-[11px] font-medium leading-tight">{item.name}</p>
                <p className="text-[10px] text-[#F0F6FF]/50">
                  {currency} {item.price}
                </p>
              </div>
            </div>
            <span
              className={
                "grid h-6 w-6 place-items-center rounded-full text-white " +
                (i === 0 ? "bg-brand" : "bg-white/10")
              }
            >
              {i === 0 ? <Check size={12} strokeWidth={3} /> : <Plus size={12} strokeWidth={2.5} />}
            </span>
          </div>
        ))}
      </div>
      <div className="m-4 flex items-center justify-between rounded-chip bg-brand px-4 py-3">
        <span className="text-[11px] text-white/80">2 items</span>
        <span className="text-sm font-semibold text-white">
          View cart · {currency} {orderLines[0].item.price + orderLines[2].item.price}
        </span>
      </div>
    </div>
  );
}

export function CartScreen() {
  return (
    <div className={SCREEN}>
      <Header subtitle="Your order" />
      <div className="flex-1 space-y-2 overflow-hidden px-4">
        {orderLines.map((line) => (
          <div
            key={line.item.id}
            className="flex items-center justify-between rounded-chip border border-white/10 bg-white/5 p-2"
          >
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-chip bg-brand/15 text-base">
                {line.item.emoji}
              </span>
              <div>
                <p className="text-[11px] font-medium leading-tight">{line.item.name}</p>
                <p className="text-[10px] text-[#F0F6FF]/50">
                  {currency} {line.item.price}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-white/10">
                <Minus size={11} strokeWidth={2.5} />
              </span>
              <span className="w-3 text-center text-[11px]">{line.qty}</span>
              <span className="grid h-5 w-5 place-items-center rounded-full bg-brand">
                <Plus size={11} strokeWidth={2.5} />
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mx-4 space-y-1 border-t border-white/10 py-3 text-[11px] text-[#F0F6FF]/70">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{currency} {orderTotals.subtotal}</span>
        </div>
        <div className="flex justify-between">
          <span>Service + tax</span>
          <span>{currency} {orderTotals.service + orderTotals.tax}</span>
        </div>
        <div className="flex justify-between font-semibold text-[#F0F6FF]">
          <span>Total</span>
          <span>{currency} {orderTotals.total}</span>
        </div>
      </div>
      <div className="m-4 mt-0 flex gap-2">
        <span className="flex flex-1 items-center justify-center gap-1.5 rounded-chip border border-brand/40 py-2.5 text-[11px] font-medium text-brand-300">
          <SplitIcon size={13} strokeWidth={2} /> Split
        </span>
        <span className="flex flex-[1.4] items-center justify-center rounded-chip bg-brand py-2.5 text-[11px] font-semibold text-white">
          Pay {currency} {orderTotals.total}
        </span>
      </div>
    </div>
  );
}

export function SplitScreen() {
  const share = Math.round(orderTotals.total / diners.length);
  return (
    <div className={SCREEN}>
      <Header subtitle="Split the bill" />
      <div className="flex gap-2 px-4 pb-3">
        <span className="flex items-center gap-1 rounded-chip bg-brand px-2.5 py-1 text-[10px] font-medium text-white">
          <Users size={11} strokeWidth={2} /> Split equally
        </span>
        <span className="rounded-chip bg-white/10 px-2.5 py-1 text-[10px] font-medium text-[#F0F6FF]/70">
          By item
        </span>
      </div>
      <div className="flex-1 space-y-2 px-4">
        {diners.map((d) => (
          <div
            key={d.id}
            className="flex items-center justify-between rounded-chip border border-white/10 bg-white/5 p-2"
          >
            <div className="flex items-center gap-2.5">
              <span
                className="grid h-8 w-8 place-items-center rounded-full text-[11px] font-semibold text-white"
                style={{ backgroundColor: d.avatarColor }}
              >
                {d.name[0]}
              </span>
              <p className="text-[11px] font-medium">{d.name}</p>
            </div>
            <p className="text-[11px] font-semibold">
              {currency} {share}
            </p>
          </div>
        ))}
      </div>
      <div className="m-4 rounded-chip bg-brand py-3 text-center text-[11px] font-semibold text-white">
        Pay my share · {currency} {share}
      </div>
    </div>
  );
}

export function SuccessScreen() {
  return (
    <div className={`${SCREEN} items-center justify-center px-6 text-center`}>
      <motion.span
        className="grid h-16 w-16 place-items-center rounded-full bg-brand text-white"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 16 }}
      >
        <motion.span
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <Check size={32} strokeWidth={3} />
        </motion.span>
      </motion.span>
      <p className="mt-5 font-heading text-lg">Payment Received</p>
      <p className="mt-1 text-[11px] text-[#F0F6FF]/55">
        {currency} {orderTotals.total} · Apple Pay
      </p>
      <div className="mt-5 w-full space-y-1.5 rounded-chip border border-white/10 bg-white/5 p-3 text-left text-[10px] text-[#F0F6FF]/60">
        <div className="flex justify-between">
          <span>{restaurant.name}</span>
          <span>{restaurant.table}</span>
        </div>
        <div className="flex justify-between">
          <span>3 items</span>
          <span>{currency} {orderTotals.subtotal}</span>
        </div>
        <div className="flex justify-between font-semibold text-[#F0F6FF]">
          <span>Paid</span>
          <span>{currency} {orderTotals.total}</span>
        </div>
      </div>
    </div>
  );
}

export const PHONE_SCREENS = [
  { key: "menu", label: "Menu", Screen: MenuScreen },
  { key: "cart", label: "Order", Screen: CartScreen },
  { key: "split", label: "Split", Screen: SplitScreen },
  { key: "success", label: "Paid", Screen: SuccessScreen },
] as const;

export type ScreenKey = (typeof PHONE_SCREENS)[number]["key"];
