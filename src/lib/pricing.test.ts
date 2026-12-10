import { describe, expect, it } from "vitest";
import { addItemsMsLeft, canAddItems, computeBill, couponDiscount, deliveryFee, findCoupon } from "./pricing";

describe("RocksCart pricing", () => {
  it("charges ₹25 delivery below ₹199 and free delivery from ₹199", () => {
    expect(deliveryFee(198)).toBe(25);
    expect(deliveryFee(199)).toBe(0);
  });

  it("applies FRESH50 only on orders of ₹299 or more", () => {
    const c = findCoupon("fresh50");
    expect(couponDiscount(c, 298)).toBe(0);
    expect(couponDiscount(c, 299)).toBe(50);
  });

  it("caps ROCKS10 at ₹75", () => {
    expect(couponDiscount(findCoupon("ROCKS10"), 2000)).toBe(75);
  });

  it("totals subtotal + delivery − coupon", () => {
    const bill = computeBill([{ price: 160, mrp: 200, qty: 1 }], findCoupon("ROCKS10"));
    expect(bill.total).toBe(160 + 25 - 16);
    expect(bill.productSavings).toBe(40);
  });
});

describe("adding forgotten items after ordering", () => {
  const placed = "2026-12-10T10:00:00.000Z";
  const at = (minutes: number) => new Date(placed).getTime() + minutes * 60_000;

  it("keeps the window open for half an hour after the order", () => {
    expect(canAddItems({ date: placed, status: "placed" }, at(29))).toBe(true);
    expect(canAddItems({ date: placed, status: "placed" }, at(30))).toBe(false);
    expect(addItemsMsLeft(placed, at(10))).toBe(20 * 60_000);
  });

  it("closes the window once the order is delivered or cancelled", () => {
    expect(canAddItems({ date: placed, status: "delivered" }, at(5))).toBe(false);
    expect(canAddItems({ date: placed, status: "cancelled" }, at(5))).toBe(false);
  });

  it("charges no delivery fee on added items, even below the free-delivery limit", () => {
    const bill = computeBill([{ price: 40, mrp: 50, qty: 1 }], undefined, { freeDelivery: true });
    expect(bill.delivery).toBe(0);
    expect(bill.total).toBe(40);
  });
});
