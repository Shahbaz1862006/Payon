/**
 * One fictional dataset (§15.1), reused by every product mockup so the phone screens,
 * cart, split view and dashboard all show the same restaurant, dishes and diners.
 */

export const restaurant = {
  name: "Lumen Kitchen",
  table: "Table 7",
  city: "Dubai Marina",
} as const;

export type MenuItem = {
  id: string;
  name: string;
  category: "Starters" | "Mains" | "Desserts";
  price: number;
  /** Emoji stand-in for a dish photo thumbnail. */
  emoji: string;
  /** Matches a key in the image manifest for dish photos inside the mockup. */
  imageSlug: string;
};

export const menuItems: MenuItem[] = [
  { id: "m1", name: "Truffle Burrata", category: "Starters", price: 58, emoji: "🧀", imageSlug: "dish-burrata" },
  { id: "m2", name: "Smoked Aubergine Dip", category: "Starters", price: 42, emoji: "🍆", imageSlug: "dish-burrata" },
  { id: "m3", name: "Saffron Lamb Kofta", category: "Mains", price: 96, emoji: "🍖", imageSlug: "dish-lamb-kofta" },
  { id: "m4", name: "Harissa Sea Bass", category: "Mains", price: 110, emoji: "🐟", imageSlug: "dish-lamb-kofta" },
  { id: "m5", name: "Wild Mushroom Risotto", category: "Mains", price: 78, emoji: "🍚", imageSlug: "dish-burrata" },
  { id: "m6", name: "Pistachio Basbousa", category: "Desserts", price: 36, emoji: "🍰", imageSlug: "dish-burrata" },
];

export type Diner = { id: string; name: string; avatarColor: string };

export const diners: Diner[] = [
  { id: "d1", name: "Aisha", avatarColor: "#4089EA" },
  { id: "d2", name: "Omar", avatarColor: "#6FA8F0" },
  { id: "d3", name: "Priya", avatarColor: "#88B9F5" },
  { id: "d4", name: "Kemal", avatarColor: "#A9CDF8" },
];

export const currency = "AED";

/** Items in the current order, used by the cart, split and success screens. */
export const orderLines = [
  { item: menuItems[0], qty: 1 },
  { item: menuItems[2], qty: 2 },
  { item: menuItems[5], qty: 1 },
];

export const orderTotals = (() => {
  const subtotal = orderLines.reduce((sum, l) => sum + l.item.price * l.qty, 0);
  const service = Math.round(subtotal * 0.1);
  const tax = Math.round(subtotal * 0.05);
  return { subtotal, service, tax, total: subtotal + service + tax };
})();

export const dashboardStats = {
  revenueToday: 14250,
  ordersToday: 187,
  avgCheck: 76,
  topDish: "Saffron Lamb Kofta",
  // 11am–11pm hourly revenue (13 values), normalized 0–100 for the bar chart.
  hourlyRevenue: [22, 30, 28, 45, 62, 58, 40, 52, 78, 95, 88, 70, 48],
} as const;

export const liveOrders = [
  { table: "Table 12", detail: "2 Mains · Card", amount: 218 },
  { table: "Table 04", detail: "Split 4 ways · Apple Pay", amount: 96 },
  { table: "Table 18", detail: "1 Starter · Google Pay", amount: 58 },
  { table: "Table 23", detail: "Dessert · Card", amount: 36 },
];

/** Table floor-plan statuses for the dashboard grid. */
export const floorPlan: { id: string; status: "occupied" | "awaiting" | "free" }[] = [
  { id: "01", status: "occupied" },
  { id: "02", status: "free" },
  { id: "03", status: "awaiting" },
  { id: "04", status: "occupied" },
  { id: "05", status: "free" },
  { id: "06", status: "occupied" },
  { id: "07", status: "occupied" },
  { id: "08", status: "awaiting" },
  { id: "09", status: "free" },
  { id: "10", status: "occupied" },
  { id: "11", status: "free" },
  { id: "12", status: "occupied" },
];
