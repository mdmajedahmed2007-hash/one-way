export const SITE = {
  name: "One Way",
  tagline: "Trendy | Simple & Classy",
  banglaName: "ওয়ান ওয়ে",
  facebook: "https://www.facebook.com/Onewaybdshop/",
  website: "https://www.onewaybd.com",
  phoneDisplay: "01755-939219",
  phoneIntl: "8801755939219",
  whatsapp: "https://wa.me/8801755939219",
  address: "Shop #40, Fulbaria, Dhaka",
  followers: "65K",
  demoNote: "ডেমো মূল্য",
};

export const WA_NUMBER = "8801755939219";
export const waLink = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export type Product = {
  slug: string;
  name: string;
  colour: string;
  colourHex: string;
  price: number; // demo price in BDT — must be confirmed by the owner
  image: string;
  featured?: boolean;
};

export const PRODUCTS: Product[] = [
  { slug: "coffee-brown", name: "Coffee Brown", colour: "Coffee Brown", colourHex: "#5C4033", price: 1650, image: "/products/p01-coffee.jpg" },
  { slug: "olive", name: "Olive", colour: "Olive", colourHex: "#6B6B3A", price: 1650, image: "/products/p02-olive.jpg" },
  { slug: "cream", name: "Cream", colour: "Cream", colourHex: "#EFE6D0", price: 1550, image: "/products/p03-cream.jpg" },
  { slug: "navy-blue", name: "Navy Blue", colour: "Navy Blue", colourHex: "#1E3A5F", price: 1750, image: "/products/p04-navy.jpg" },
  { slug: "sky-blue", name: "Sky Blue", colour: "Sky Blue", colourHex: "#A8C8D8", price: 1550, image: "/products/p05-sky.jpg" },
  { slug: "sage-green", name: "Sage Green", colour: "Sage Green", colourHex: "#8A9A6B", price: 1650, image: "/products/p06-sage.jpg" },
  { slug: "dusty-mauve", name: "Dusty Mauve", colour: "Dusty Mauve", colourHex: "#9B7B8C", price: 1750, image: "/products/p07-mauve.jpg" },
  { slug: "steel-grey", name: "Steel Grey", colour: "Steel Grey", colourHex: "#7A8288", price: 1650, image: "/products/p08-steel.jpg" },
  { slug: "light-ash", name: "Light Ash", colour: "Light Ash", colourHex: "#C9C9C9", price: 1450, image: "/products/p09-ash.jpg" },
  { slug: "blush-pink", name: "Blush Pink", colour: "Blush Pink", colourHex: "#E8C4C8", price: 1550, image: "/products/p10-blush.jpg" },
  { slug: "deep-plum", name: "Deep Plum", colour: "Deep Plum", colourHex: "#7B4B6E", price: 1850, image: "/products/p11-plum.jpg", featured: true },
];

export const SIZES = ["38", "40", "42", "44", "46"]; // demo sizes — only size 40 was seen on a label
export const COLLECTION_NAME = "Premium Panjabi — Elegant Collection";

export const fmt = (n: number) => `৳${n.toLocaleString("en-IN")}`;

export type CartItem = { slug: string; size: string; qty: number };
export type Order = {
  id: string;
  items: { slug: string; name: string; colour: string; size: string; qty: number; price: number; image: string }[];
  total: number;
  customer: { name: string; phone: string; address: string; district: string; note: string };
  date: string;
};

const CART_KEY = "oneway-cart";
const ORDERS_KEY = "oneway-orders";

export function loadCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch { return []; }
}
export function saveCart(items: CartItem[]) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch { /* ignore */ }
}
export function loadOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]"); } catch { return []; }
}
export function saveOrder(order: Order) {
  const all = loadOrders();
  all.unshift(order);
  try { localStorage.setItem(ORDERS_KEY, JSON.stringify(all.slice(0, 20))); } catch { /* ignore */ }
}
export function newOrderId(): string {
  return `OW-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
}

export function orderWhatsAppText(order: Order): string {
  const lines = order.items.map(
    (it, i) => `${i + 1}. ${it.name} (${it.colour}) — Size ${it.size} × ${it.qty} = ৳${it.price * it.qty}`
  );
  return [
    `আসসালামু আলাইকুম, One Way থেকে অর্ডার করতে চাই।`,
    ``,
    `অর্ডার আইডি: ${order.id}`,
    ...lines,
    `মোট: ৳${order.total} (ডেমো মূল্য — আসল মূল্য কনফার্ম করবেন)`,
    ``,
    `নাম: ${order.customer.name}`,
    `ফোন: ${order.customer.phone}`,
    `ঠিকানা: ${order.customer.address}, ${order.customer.district}`,
    order.customer.note ? `নোট: ${order.customer.note}` : ``,
  ].filter(Boolean).join("\n");
}

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
