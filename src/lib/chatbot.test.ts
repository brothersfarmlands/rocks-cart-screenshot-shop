import { describe, expect, it } from "vitest";
import { botReply } from "./chatbot";
import type { Order } from "./store";

const order = (id: string, status: Order["status"]): Order => ({
  id, status, date: "2026-12-10T09:00:00.000Z", items: [], subtotal: 329, delivery: 0, discount: 0, total: 329,
  address: "Home", payment: "UPI",
});

describe("chat assistant ready-made answers", () => {
  it("gives the status of the order on its way, with a track link", () => {
    const r = botReply("Where is my order?", { orders: [order("RC2", "delivered"), order("RC1", "out_for_delivery")] });
    expect(r.text).toContain("RC1");
    expect(r.text).toContain("Out for delivery");
    expect(r.links[0]).toEqual({ label: "Track order", to: "/track/$id", id: "RC1" });
  });

  it("says so when there are no orders", () => {
    expect(botReply("track my order", { orders: [] }).text).toContain("no orders yet");
  });

  it("quotes the app's delivery fee and free-delivery limit", () => {
    const r = botReply("Delivery charges", { orders: [] });
    expect(r.text).toContain("₹199");
    expect(r.text).toContain("₹25");
  });

  it("lists every running coupon code", () => {
    const r = botReply("any offers?", { orders: [] });
    for (const code of ["FRESH50", "ROCKS10", "FIRST100"]) expect(r.text).toContain(code);
  });

  it("finds a product from a sentence, in English or Hindi", () => {
    expect(botReply("do you have tomato", { orders: [] }).products.map((p) => p.id)).toContain("tomato");
    expect(botReply("pyaz ka price", { orders: [] }).products.map((p) => p.id)).toContain("onion");
  });

  it("explains refunds and falls back to support for anything else", () => {
    expect(botReply("my vegetables were rotten", { orders: [] }).text).toContain("refund or replace");
    expect(botReply("xyzzy qwerty", { orders: [] }).links).toEqual([{ label: "Help & Support", to: "/help" }]);
  });
});
