import { describe, expect, it } from "vitest";
import { categories, products } from "./data";
import { productsBySubcategory, subcategories, subcategoriesOf } from "./subcategories";

describe("sub-categories", () => {
  it("offers Seasonal Vegetables under Vegetables", () => {
    expect(subcategoriesOf("vegetables").map((s) => s.name)).toContain("Seasonal Vegetables");
  });

  it("gives every category at least one sub-category", () => {
    for (const c of categories) expect(subcategoriesOf(c.slug).length).toBeGreaterThan(0);
  });

  it("places every product in exactly one sub-category of its own category", () => {
    for (const p of products) {
      const homes = subcategories.filter((s) => s.productIds.includes(p.id));
      expect(homes.map((s) => s.category), p.id).toEqual([p.category]);
    }
    const listed = subcategories.flatMap((s) => s.productIds);
    expect(listed.length).toBe(products.length);
  });

  it("shows only that sub-category's products, and the whole category for All", () => {
    const seasonal = productsBySubcategory("vegetables", "seasonal");
    expect(seasonal.map((p) => p.id)).toContain("greenpeas");
    expect(seasonal.map((p) => p.id)).not.toContain("potato");
    expect(productsBySubcategory("vegetables").length).toBe(products.filter((p) => p.category === "vegetables").length);
  });
});
