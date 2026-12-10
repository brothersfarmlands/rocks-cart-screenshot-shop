// Ready-made answers for the in-app chat assistant. No live service: every
// reply is built from the same mock data and price rules the screens use.
import { statusMeta, isActiveOrder } from "@/components/rc/OrderStatusBadge";
import { searchProducts, type Product } from "./data";
import { coupons, DELIVERY_FEE, FREE_DELIVERY_MIN, formatINR } from "./pricing";
import type { Order } from "./store";

export type BotLink =
  | { label: string; to: "/orders" | "/deals" | "/help" | "/addresses" | "/categories" | "/payments" | "/notifications" }
  | { label: string; to: "/track/$id"; id: string };

export interface BotReply {
  text: string;
  links: BotLink[];
  products: Product[];
}

export interface BotContext {
  orders: Order[];
}

export const BOT_NAME = "RocksCart Assistant";

export const quickReplies = ["Where is my order?", "Delivery charges", "Offers & coupons", "Refund or replace", "Payment options", "Talk to support"];

export const welcomeMessage =
  "Namaste! I'm the RocksCart Assistant. Ask me about your order, delivery, offers, payments or any product.";

const reply = (text: string, links: BotLink[] = [], products: Product[] = []): BotReply => ({ text, links, products });

const has = (text: string, words: string[]) => words.some((w) => new RegExp(`\\b${w}`).test(text));

// Words that say nothing about which product the customer means.
const filler = new Set([
  "the", "and", "for", "you", "have", "has", "got", "any", "sell", "selling", "price", "prices", "rate", "cost", "much",
  "how", "what", "whats", "is", "are", "of", "do", "does", "can", "get", "buy", "want", "need", "some", "available",
  "stock", "show", "find", "me", "please", "fresh", "today", "with", "your", "there", "kya", "hai", "chahiye",
]);

const findProducts = (text: string): Product[] => {
  const words = text.split(" ").filter((w) => w.length > 2 && !filler.has(w));
  if (words.length === 0) return [];
  const whole = searchProducts(words.join(" "));
  if (whole.length > 0) return whole.slice(0, 3);
  for (const w of words) {
    const hits = searchProducts(w);
    if (hits.length > 0) return hits.slice(0, 3);
  }
  return [];
};

export const botReply = (message: string, ctx: BotContext): BotReply => {
  const text = message.toLowerCase().replace(/[^a-z0-9₹\s]/g, " ").replace(/\s+/g, " ").trim();
  if (!text) return reply("Please type your question and I'll help right away.");

  if (has(text, ["agent", "human", "support", "call", "executive", "person", "complain"])) {
    return reply("Our support team is available 7 am – 11 pm. You can call or email them from Help & Support.", [
      { label: "Help & Support", to: "/help" },
    ]);
  }

  if (has(text, ["refund", "return", "replace", "damage", "rotten", "spoil", "stale", "bad", "missing", "wrong"])) {
    return reply(
      "Sorry about that! Report the item within 24 hours from My Orders and we'll refund or replace it – no questions asked.",
      [{ label: "My Orders", to: "/orders" }],
    );
  }

  if (has(text, ["cancel"])) {
    return reply("You can cancel an order before it is packed. Open the order from My Orders, or contact support right away.", [
      { label: "My Orders", to: "/orders" },
      { label: "Help & Support", to: "/help" },
    ]);
  }

  if (has(text, ["order", "track", "status", "where", "arriv", "reach"])) {
    const latest = ctx.orders.find((o) => isActiveOrder(o.status)) ?? ctx.orders[0];
    if (!latest) return reply("You have no orders yet. Once you place one, you can track it live here.", [{ label: "Start shopping", to: "/categories" }]);
    const status = statusMeta[latest.status].label;
    if (isActiveOrder(latest.status)) {
      return reply(`Your order ${latest.id} (${formatINR(latest.total)}) is: ${status}. Most orders arrive within 15 minutes.`, [
        { label: "Track order", to: "/track/$id", id: latest.id },
        { label: "My Orders", to: "/orders" },
      ]);
    }
    return reply(`Your latest order ${latest.id} (${formatINR(latest.total)}) is: ${status}.`, [{ label: "My Orders", to: "/orders" }]);
  }

  if (has(text, ["coupon", "offer", "discount", "deal", "promo", "code", "cashback", "sale"])) {
    const lines = coupons.map((c) => `• ${c.code} – ${c.title} (${c.description.toLowerCase()})`).join("\n");
    return reply(`Offers running right now:\n${lines}\nApply a code in your cart.`, [{ label: "My Deals", to: "/deals" }]);
  }

  if (has(text, ["deliver", "shipping", "charge", "fee", "minimum", "fast", "time", "late", "slot"])) {
    return reply(
      `Most orders arrive within 15 minutes. Delivery is FREE on orders above ${formatINR(FREE_DELIVERY_MIN)}; below that a ${formatINR(DELIVERY_FEE)} fee applies. There is no minimum order.`,
      [{ label: "My Deals", to: "/deals" }],
    );
  }

  if (has(text, ["pay", "upi", "card", "cod", "cash", "wallet"])) {
    return reply("We accept UPI, debit/credit cards and Cash on Delivery. You can save your payment methods for faster checkout.", [
      { label: "Payment Settings", to: "/payments" },
    ]);
  }

  if (has(text, ["address", "location", "pincode", "area"])) {
    return reply("You can add or change your delivery address any time. To change it after ordering, contact support before the order is packed.", [
      { label: "Saved Addresses", to: "/addresses" },
    ]);
  }

  if (has(text, ["whatsapp", "notification", "alert", "sms"])) {
    return reply("You can choose order updates and offers on WhatsApp, and other alerts, in Notification Preferences.", [
      { label: "Notification Preferences", to: "/notifications" },
    ]);
  }

  const found = findProducts(text);
  if (found.length > 0) {
    const lines = found
      .map((p) => {
        const v = p.variants[0];
        return v ? `• ${p.name} – ${formatINR(v.price)} for ${v.label}${p.inStock ? "" : " (out of stock)"}` : `• ${p.name}`;
      })
      .join("\n");
    return reply(`Here's what I found:\n${lines}`, [], found);
  }

  if (has(text, ["hi", "hello", "hey", "namaste", "hii", "good"])) {
    return reply("Hello! How can I help you today? You can ask about your order, delivery, offers or a product.");
  }

  if (has(text, ["thank", "thanks", "ok", "okay", "great", "bye"])) {
    return reply("Happy to help! Enjoy your fresh groceries. 🥬");
  }

  return reply(
    "Sorry, I didn't get that. I can help with orders, delivery, offers, refunds, payments and products – or connect you to our support team.",
    [{ label: "Help & Support", to: "/help" }],
  );
};
