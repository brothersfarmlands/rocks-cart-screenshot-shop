import { describe, expect, it } from "vitest";
import { getProduct } from "./data";
import { getVarieties, varietyGroups } from "./varieties";

describe("other types of the same item", () => {
  it("shows the other tomato on a tomato's page, both ways round", () => {
    expect(getVarieties("tomato")).toMatchObject({ name: "Tomato" });
    expect(getVarieties("tomato").products.map((p) => p.id)).toEqual(["hybridtomato"]);
    expect(getVarieties("hybridtomato").products.map((p) => p.id)).toEqual(["tomato"]);
  });

  it("never lists the product itself and shows nothing for a one-of-a-kind item", () => {
    expect(getVarieties("superbasmati").products.map((p) => p.id)).toEqual(["everydaybasmati", "premiumbasmati"]);
    expect(getVarieties("ginger").products).toEqual([]);
  });

  it("uses real products, each in one group only", () => {
    const ids = varietyGroups.flatMap((g) => g.productIds);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(getProduct(id), id).toBeDefined();
  });
});
