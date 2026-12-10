import { describe, expect, it } from "vitest";
import { products } from "./data";
import { getDealProducts } from "./deals";

describe("My Deals", () => {
  it("includes every product marked as an offer", () => {
    const offerIds = products.filter((p) => p.tags.includes("offer")).map((p) => p.id);
    expect(offerIds.length).toBeGreaterThan(0);
    expect(getDealProducts().map((p) => p.id)).toEqual(expect.arrayContaining(offerIds));
  });
  it("includes discounted packs even without an offer tag", () => {
    const base = products[0];
    if (!base) throw new Error("Missing catalogue product");
    const sale = { ...base, tags: [], variants: [{ label: "1 kg", price: 80, mrp: 100 }] };
    expect(getDealProducts([sale])).toEqual([sale]);
  });
  it("excludes products with neither a discount nor an offer", () => {
    const base = products[0];
    if (!base) throw new Error("Missing catalogue product");
    const regular = { ...base, tags: [], variants: [{ label: "1 kg", price: 100, mrp: 100 }] };
    expect(getDealProducts([regular])).toEqual([]);
  });
});