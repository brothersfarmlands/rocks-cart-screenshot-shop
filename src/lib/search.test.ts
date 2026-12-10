import { describe, expect, it } from "vitest";
import { categories, getProduct, productsByCategory, searchProducts } from "./data";

const top = (q: string) => searchProducts(q).map((p) => p.name);

describe("bilingual product search", () => {
  const cases: [string, string][] = [
    ["Ash Gourd", "Ash Gourd (Safed Petha)"],
    ["Safed Petha", "Ash Gourd (Safed Petha)"],
    ["Petha", "Ash Gourd (Safed Petha)"],
    ["Beetroot", "Beetroot (Chukanadar)"],
    ["Chukanadar", "Beetroot (Chukanadar)"],
    ["Pudina", "Mint Leaves (Pudina)"],
    ["Mint", "Mint Leaves (Pudina)"],
    ["Karela", "Bitter Gourd (Karela)"],
    ["Bitter Gourd", "Bitter Gourd (Karela)"],
    ["Dhaniya", "Coriander Bunch (Dhaniya Patta)"],
    ["Shimla Mirch", "Green Capsicum (Shimla Mirch)"],
    ["Adrak", "Ginger (Adrak)"],
  ];
  for (const [q, name] of cases) {
    it(`"${q}" finds ${name}`, () => expect(top(q)).toContain(name));
  }
  it("is case-insensitive and partial", () => {
    expect(top("kAmAl")).toContain("Lotus Stem Cut (Kamal Kakdi)");
    expect(top("chuka")).toContain("Beetroot (Chukanadar)");
  });
});

it("vegetables holds 75 products and Fruits holds 40", () => {
  expect(productsByCategory("vegetables")).toHaveLength(75);
  expect(productsByCategory("fruits")).toHaveLength(40);
  expect(productsByCategory("vegetables").every((p) => p.image)).toBe(true);
  expect(productsByCategory("fruits").every((p) => p.image)).toBe(true);
});

describe("four additional fresh vegetables", () => {
  const cases: [string, string, string][] = [
    ["freshturmeric", "Fresh Turmeric (Hari Haldi)", "Hari Haldi"],
    ["freshsoybeans", "Fresh Soybeans (Soyabean)", "Soyabean"],
    ["sproutedchickpeas", "Sprouted Chickpeas (Ankurit Chana)", "Ankurit Chana"],
    ["sproutedmoong", "Sprouted Moong (Ankurit Moong)", "Ankurit Moong"],
  ];
  for (const [id, name, localName] of cases) {
    it(`adds ${name} once to Vegetables with searchable names and a photo`, () => {
      const matches = productsByCategory("vegetables").filter((p) => p.id === id);
      expect(matches).toHaveLength(1);
      expect(matches[0]?.name).toBe(name);
      expect(matches[0]?.localName).toBe(localName);
      expect(matches[0]?.image).toBeTruthy();
      for (const slug of ["fruits", "pulses", "rice"] as const) {
        expect(productsByCategory(slug).some((p) => p.id === id)).toBe(false);
      }
      expect(top(name)).toContain(name);
      expect(top(localName)).toContain(name);
    });
  }
  it("provides four distinct vegetable photos", () => {
    expect(new Set(cases.map(([id]) => getProduct(id)?.image)).size).toBe(4);
  });
});

describe("eight additional fruits", () => {
  const cases: [string, string, string[]][] = [
    ["kinnow", "Kinnow (Indian Mandarin Orange)", ["Kinnow", "Indian Mandarin Orange", "kinnu"]],
    ["ber", "Ber (Indian Jujube)", ["Ber", "Indian Jujube"]],
    ["jamun", "Jamun (Java Plum)", ["Jamun", "Java Plum"]],
    ["blueberry", "Blueberry", ["Blueberry", "BLUEBERRIES"]],
    ["blackberry", "Blackberry", ["Blackberry", "blackberries"]],
    ["cranberry", "Cranberry", ["Cranberry", "cranberries"]],
    ["longan", "Logan Fruit (Longan / Dragon's Eye Fruit)", ["Logan", "Longan", "Dragon's Eye Fruit", "dragons eye"]],
    ["maltaorange", "Malta Orange (Malta Variety Orange)", ["Malta Orange", "Malta Variety Orange"]],
  ];
  for (const [id, name, queries] of cases) {
    it(`adds ${name} once, only in Fruits, searchable by alternate names`, () => {
      const matches = productsByCategory("fruits").filter((p) => p.id === id);
      expect(matches).toHaveLength(1);
      expect(matches[0]?.name).toBe(name);
      expect(matches[0]?.image).toBeTruthy();
      for (const slug of ["vegetables", "pulses", "rice"] as const) {
        expect(productsByCategory(slug).some((p) => p.id === id)).toBe(false);
      }
      for (const q of queries) expect(top(q)).toContain(name);
    });
  }
  it("provides eight separate fruit photos", () => {
    expect(new Set(cases.map(([id]) => getProduct(id)?.image)).size).toBe(8);
  });
});

describe("14 additional fresh vegetables", () => {
  const cases: [string, string, string[]][] = [
    ["freshtamarind", "Imli (Fresh Tamarind)", ["Imli", "Fresh Tamarind"]],
    ["bathua", "Bathua (Lamb's Quarters)", ["Bathua", "Lamb's Quarters"]],
    ["moringaleaves", "Moringa Leaves (Sehjan Ke Patte)", ["Moringa Leaves", "Sehjan Ke Patte", "Sahjan Ke Patte"]],
    ["radishleaves", "Radish Leaves (Muli Ke Patte)", ["Radish Leaves", "Muli Ke Patte", "Mooli Ke Patte"]],
    ["chanasaag", "Chana Saag (Chickpea Greens)", ["Chana Saag", "Chickpea Greens"]],
    ["pumpkin", "Pumpkin (Kaddu / Kashi Phal)", ["Pumpkin", "Kaddu", "Kashi Phal"]],
    ["kakdi", "Kakdi (Indian Cucumber)", ["Kakdi", "Indian Cucumber"]],
    ["turnip", "Turnip (Shalgam)", ["Turnip", "Shalgam"]],
    ["redcabbage", "Red Cabbage (Lal Gobhi)", ["Red Cabbage", "Lal Gobhi"]],
    ["kohlrabi", "Kohlrabi (Ganth Gobhi)", ["Kohlrabi", "Ganth Gobhi"]],
    ["freshredchilli", "Fresh Red Chilli (Lal Mirch)", ["Fresh Red Chilli", "Lal Mirch"]],
    ["ridgegourd", "Ridge Gourd (Torai)", ["Ridge Gourd", "Torai"]],
    ["radishpods", "Radish Pods (Segni / Mooli Ki Phali)", ["Radish Pods", "Segni", "Mooli Ki Phali"]],
    ["greenpeanuts", "Fresh Green Peanuts (Mong Phali)", ["Fresh Green Peanuts", "Mong Phali", "Moongphali"]],
  ];
  for (const [id, name, queries] of cases) {
    it(`adds ${name} once, only in Vegetables, searchable by both names`, () => {
      const matches = productsByCategory("vegetables").filter((p) => p.id === id);
      expect(matches).toHaveLength(1);
      expect(matches[0]?.name).toBe(name);
      expect(matches[0]?.image).toBeTruthy();
      for (const slug of ["fruits", "pulses", "rice"] as const) {
        expect(productsByCategory(slug).some((p) => p.id === id)).toBe(false);
      }
      for (const q of queries) expect(top(q)).toContain(name);
    });
  }
  it("gives every added vegetable a separate photo", () => {
    expect(new Set(cases.map(([id]) => getProduct(id)?.image)).size).toBe(14);
  });
});

describe("new pulses and the separate Rice category", () => {
  const cases: [string, string][] = [
    ["Masoor", "Masoor (Red Lentils)"],
    ["Red Lentils", "Masoor (Red Lentils)"],
    ["Arhar", "Arhar (Toor Dal)"],
    ["Toor Dal", "Arhar (Toor Dal)"],
    ["Moong Chilka", "Moong Chilka (Split Green Gram with Skin)"],
    ["Kala Chana", "Kala Chana (Black Chickpeas)"],
    ["Black Chickpeas", "Kala Chana (Black Chickpeas)"],
    ["Moong Sabut", "Moong Sabut (Whole Green Gram)"],
    ["Whole Green Gram", "Moong Sabut (Whole Green Gram)"],
    ["Everyday Basmati Rice", "Everyday Basmati Rice"],
    ["Super Basmati Rice", "Super Basmati Rice"],
    ["Premium Basmati Rice", "Premium Basmati Rice"],
  ];
  for (const [q, name] of cases) it(`"${q}" finds ${name}`, () => expect(top(q)).toContain(name));

  it("supports partial and case-insensitive names", () => {
    expect(top("everyday bas")).toContain("Everyday Basmati Rice");
    expect(top("kAlA cHa")).toContain("Kala Chana (Black Chickpeas)");
    expect(top("sabut")).toContain("Moong Sabut (Whole Green Gram)");
  });

  it("keeps 11 pulses plus 4 oils in Pulses & Oils and three rice products only in Rice", () => {
    expect(categories.map((c) => c.slug)).toContain("rice");
    expect(productsByCategory("pulses")).toHaveLength(15);
    expect(productsByCategory("pulses").filter((p) => !/oil/i.test(p.name))).toHaveLength(11);
    expect(productsByCategory("rice")).toHaveLength(3);
    expect(productsByCategory("pulses").every((p) => p.image)).toBe(true);
    expect(productsByCategory("rice").every((p) => p.image)).toBe(true);
    expect(productsByCategory("rice").map((p) => p.id)).toEqual([
      "everydaybasmati", "superbasmati", "premiumbasmati",
    ]);
  });

  it("uses the requested pulse and rice pack sizes", () => {
    for (const id of ["masoorredlentils", "arhartoordal", "moongchilka", "kalachana", "moongsabut"]) {
      expect(getProduct(id)?.variants.map((v) => v.label)).toEqual(["500 g", "1 kg"]);
    }
    for (const id of ["everydaybasmati", "superbasmati", "premiumbasmati"]) {
      expect(getProduct(id)?.variants.map((v) => v.label)).toEqual(["1 kg", "5 kg", "10 kg"]);
    }
  });
});

describe("Pulses & Oils category", () => {
  const oils: [string, string, string][] = [
    ["sesameoil", "Sesame Oil (Til Oil)", "Til Oil"],
    ["mustardoil", "Mustard Oil (Sarso Oil)", "Sarso Oil"],
    ["groundnutoil", "Groundnut Oil (Moongfali Oil)", "Moongfali Oil"],
    ["sunfloweroil", "Sunflower Oil (Surajmukhi Oil)", "Surajmukhi Oil"],
  ];
  it("renames the Pulses category to Pulses & Oils without changing its address", () => {
    const c = categories.find((x) => x.slug === "pulses");
    expect(c?.name).toBe("Pulses & Oils");
    expect(c?.tagline).toBe("Everyday Nutrition, Naturally Pure");
    expect(categories.map((x) => x.name)).toEqual(["Vegetables", "Fruits", "Pulses & Oils", "Rice"]);
  });
  for (const [id, name, localName] of oils) {
    it(`adds ${name} once, only in Pulses & Oils, searchable by both names`, () => {
      const matches = productsByCategory("pulses").filter((p) => p.id === id);
      expect(matches).toHaveLength(1);
      expect(matches[0]?.name).toBe(name);
      expect(matches[0]?.image).toBeTruthy();
      for (const slug of ["vegetables", "fruits", "rice"] as const) {
        expect(productsByCategory(slug).some((p) => p.id === id)).toBe(false);
      }
      expect(top(localName)).toContain(name);
      expect(top(name.split(" (")[0]!)).toContain(name);
    });
  }
  it("gives each oil its own photo", () => {
    expect(new Set(oils.map(([id]) => getProduct(id)?.image)).size).toBe(4);
  });
});

describe("new fruits in the Fruits category", () => {
  const cases: [string, string][] = [
    ["avocado", "Avocado"], ["Nariyal", "Tender Coconut (Nariyal)"], ["tender coconut", "Tender Coconut (Nariyal)"],
    ["Amrud", "Guava (Amrud)"], ["Singhara", "Water Chestnut (Singhara)"], ["Chikoo", "Sapota (Chikoo)"],
    ["Tarbooz", "Watermelon (Tarbooz)"], ["Mosambi", "Sweet Lime (Mosambi)"], ["Ananas", "Pineapple (Ananas)"],
    ["Sitaphal", "Custard Apple (Sitaphal)"], ["Kharbooja", "Muskmelon (Kharbooja)"], ["Kacha Aam", "Raw Mango (Kacha Aam)"],
    ["Anjeer", "Fig (Anjeer)"], ["STRAW", "Strawberry"],
  ];
  for (const [q, name] of cases) it(`"${q}" finds ${name}`, () => expect(top(q)).toContain(name));
  it("adds Persimmon and Brown Coconut only once, under Fruits", () => {
    const fruitList = productsByCategory("fruits").map((p) => p.name);
    expect(fruitList.filter((n) => n.startsWith("Persimmon"))).toHaveLength(1);
    expect(fruitList.filter((n) => n.startsWith("Brown Coconut"))).toHaveLength(1);
    const vegList = productsByCategory("vegetables").map((p) => p.name);
    expect(vegList.some((n) => n.startsWith("Persimmon"))).toBe(false);
    expect(vegList.some((n) => n.startsWith("Brown Coconut"))).toBe(false);
  });
});
