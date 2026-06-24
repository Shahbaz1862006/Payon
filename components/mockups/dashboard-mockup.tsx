"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TrendingUp, Users, Clock, ShoppingBag } from "lucide-react";
import { dashboardStats, floorPlan, liveOrders } from "@/lib/mock-data";

export function DashboardMockup() {
  const [feed, setFeed] = useState(liveOrders);

  // Live order simulation: occasionally prepend a new order
  useEffect(() => {
    const tables = ["Table 02", "Table 05", "Table 09", "Table 11"];
    const details = ["3 Starters · Card", "1 Main, 1 Dessert · Apple Pay", "2 Mains · Cash", "Full Split · Telr"];
    const amounts = [116, 132, 192, 250];

    const interval = setInterval(() => {
      const randomIdx = Math.floor(Math.random() * tables.length);
      const newOrder = {
        table: tables[randomIdx],
        detail: details[randomIdx],
        amount: amounts[randomIdx]
      };
      
      setFeed((prev) => {
        // keep only last 4
        const updated = [newOrder, ...prev];
        if (updated.length > 4) {
          updated.pop();
        }
        return updated;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="glass border border-brand/20 p-5 w-full max-w-[460px] text-fg font-body flex flex-col gap-4 text-left"
      style={{
        boxShadow: "0 20px 40px -10px rgba(14,20,44,0.3), 0 0 0 1px rgba(64,137,234,0.15)"
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-brand/10">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-brand-300 font-semibold">Live Floor Control</p>
          <h4 className="font-heading text-lg font-bold text-fg tracking-tight">Lumen Kitchen</h4>
        </div>
        <span className="rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-brand flex items-center gap-1.5 animate-pulse">
          <span className="w-2 h-2 rounded-full bg-brand" />
          Active
        </span>
      </div>

      {/* Grid of stats */}
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { Icon: TrendingUp, label: "Revenue", value: `AED ${dashboardStats.revenueToday.toLocaleString()}` },
          { Icon: ShoppingBag, label: "Orders", value: dashboardStats.ordersToday.toString() },
          { Icon: Clock, label: "Avg Check", value: `AED ${dashboardStats.avgCheck}` },
        ].map(({ Icon, label, value }) => (
          <div key={label} className="rounded-xl border border-brand/15 bg-brand/5 p-3 flex flex-col justify-between">
            <Icon size={16} strokeWidth={2.5} className="text-brand" />
            <div className="mt-3">
              <p className="text-[9px] uppercase tracking-wider text-fg/50 font-medium">{label}</p>
              <p className="text-sm font-bold text-fg mt-0.5">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Middle row: SVG Bar Chart + Table Grid */}
      <div className="grid grid-cols-2 gap-4">
        
        {/* Hourly revenue bar chart */}
        <div className="rounded-xl border border-white/5 bg-white/5 p-3 flex flex-col justify-between">
          <p className="text-[9px] uppercase tracking-wider text-fg/50 font-semibold mb-2">Hourly Revenue</p>
          <div className="flex items-end gap-1 h-[80px] pt-2">
            {dashboardStats.hourlyRevenue.map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 1, ease: "easeOut", delay: i * 0.05 }}
                className="flex-1 rounded-t bg-gradient-to-t from-brand/40 to-brand"
                style={{ minWidth: "3px" }}
                title={`Hour ${i + 11}: ${h}%`}
              />
            ))}
          </div>
        </div>

        {/* Floor plan grid */}
        <div className="rounded-xl border border-white/5 bg-white/5 p-3">
          <p className="text-[9px] uppercase tracking-wider text-fg/50 font-semibold mb-2">Table Floorplan</p>
          <div className="grid grid-cols-4 gap-1.5">
            {floorPlan.map((table) => {
              const bgClass =
                table.status === "occupied"
                  ? "bg-brand/85 text-white"
                  : table.status === "awaiting"
                  ? "bg-brand/20 border border-brand/50 text-brand font-bold"
                  : "bg-white/5 border border-white/10 text-fg/30";
              return (
                <div
                  key={table.id}
                  className={`aspect-square rounded-lg flex items-center justify-center text-[10px] font-semibold transition-all ${bgClass}`}
                  title={`${table.id}: ${table.status}`}
                >
                  {table.id}
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Live Order Feed */}
      <div className="flex-1 flex flex-col">
        <p className="text-[9px] uppercase tracking-wider text-fg/50 font-semibold mb-2">Live Order Feed</p>
        <div className="space-y-2 max-h-[140px] overflow-hidden">
          <AnimatePresence initial={false}>
            {feed.map((order, i) => (
              <motion.div
                key={`${order.table}-${i}-${order.amount}`}
                initial={{ opacity: 0, y: -20, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: 20, height: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="flex items-center justify-between p-2.5 rounded-xl border border-brand/10 bg-white/5 text-xs overflow-hidden"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand" />
                  <div>
                    <p className="font-bold text-fg">{order.table}</p>
                    <p className="text-[10px] text-fg/50 mt-0.5">{order.detail}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-brand">AED {order.amount}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
