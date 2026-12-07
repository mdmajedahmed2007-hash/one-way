export const SITE = {
  name: "One Way",
  tagline: "ট্রেন্ডি | সিম্পল ও ক্লাসি",
  banglaName: "ওয়ান ওয়ে",
  facebook: "https://www.facebook.com/Onewaybdshop/",
  website: "https://www.onewaybd.com",
  phoneDisplay: "০১৭৫৫-৯৩৯২১৯",
  phoneHref: "tel:+8801755939219",
  address: "শপ #৪০, ফুলবাড়িয়া, ঢাকা",
  followers: "৬৫ হাজার",
  demoNote: "ডেমো মূল্য",
};

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
/** Latin digits -> Bangla digits, e.g. bn(40) = "৪০" */
export const bn = (n: number | string): string => String(n).replace(/\d/g, (d) => BN_DIGITS[+d]);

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
  { slug: "coffee-brown", name: "কফি ব্রাউন", colour: "কফি ব্রাউন", colourHex: "#5C4033", price: 1650, image: "/products/p01-coffee.jpg" },
  { slug: "olive", name: "অলিভ", colour: "অলিভ", colourHex: "#6B6B3A", price: 1650, image: "/products/p02-olive.jpg" },
  { slug: "cream", name: "ক্রিম", colour: "ক্রিম", colourHex: "#EFE6D0", price: 1550, image: "/products/p03-cream.jpg" },
  { slug: "navy-blue", name: "নেভি ব্লু", colour: "নেভি ব্লু", colourHex: "#1E3A5F", price: 1750, image: "/products/p04-navy.jpg" },
  { slug: "sky-blue", name: "স্কাই ব্লু", colour: "স্কাই ব্লু", colourHex: "#A8C8D8", price: 1550, image: "/products/p05-sky.jpg" },
  { slug: "sage-green", name: "সেজ গ্রিন", colour: "সেজ গ্রিন", colourHex: "#8A9A6B", price: 1650, image: "/products/p06-sage.jpg" },
  { slug: "dusty-mauve", name: "ডাস্টি মভ", colour: "ডাস্টি মভ", colourHex: "#9B7B8C", price: 1750, image: "/products/p07-mauve.jpg" },
  { slug: "steel-grey", name: "স্টিল গ্রে", colour: "স্টিল গ্রে", colourHex: "#7A8288", price: 1650, image: "/products/p08-steel.jpg" },
  { slug: "light-ash", name: "লাইট অ্যাশ", colour: "লাইট অ্যাশ", colourHex: "#C9C9C9", price: 1450, image: "/products/p09-ash.jpg" },
  { slug: "blush-pink", name: "ব্লাশ পিংক", colour: "ব্লাশ পিংক", colourHex: "#E8C4C8", price: 1550, image: "/products/p10-blush.jpg" },
  { slug: "deep-plum", name: "ডিপ প্লাম", colour: "ডিপ প্লাম", colourHex: "#7B4B6E", price: 1850, image: "/products/p11-plum.jpg", featured: true },
];

export const SIZES = ["38", "40", "42", "44", "46"]; // demo sizes — only size 40 was seen on a label
export const COLLECTION_NAME = "প্রিমিয়াম পাঞ্জাবি — এলিগ্যান্ট কালেকশন";

/** Price in Bangla digits, e.g. fmt(1550) = "৳১,৫৫০" */
export const fmt = (n: number) => `৳${n.toLocaleString("bn-BD")}`;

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
const INQUIRY_KEY = "oneway-inquiries";
const MESSAGE_KEY = "oneway-messages";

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

export type WholesaleInquiry = {
  id: string;
  shop: string;
  owner: string;
  phone: string;
  district: string;
  items: string;
  note: string;
  date: string;
};
export function saveInquiry(q: WholesaleInquiry) {
  try {
    const all: WholesaleInquiry[] = JSON.parse(localStorage.getItem(INQUIRY_KEY) || "[]");
    all.unshift(q);
    localStorage.setItem(INQUIRY_KEY, JSON.stringify(all.slice(0, 20)));
  } catch { /* ignore */ }
}
export function newInquiryId(): string {
  return `WS-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
}

export type ContactMessage = { id: string; name: string; phone: string; message: string; date: string };
export function saveMessage(m: ContactMessage) {
  try {
    const all: ContactMessage[] = JSON.parse(localStorage.getItem(MESSAGE_KEY) || "[]");
    all.unshift(m);
    localStorage.setItem(MESSAGE_KEY, JSON.stringify(all.slice(0, 20)));
  } catch { /* ignore */ }
}
export function newMessageId(): string {
  return `MSG-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
}

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
