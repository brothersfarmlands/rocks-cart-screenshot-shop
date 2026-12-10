import { categories, getProduct, productsByCategory, type CategorySlug, type Product } from "./data";

export interface Subcategory {
  id: string;
  name: string;
  category: CategorySlug;
  /** Product ids in display order; each product belongs to exactly one sub-category. */
  productIds: string[];
}

// Sub-categories shown in the category screen's side list. Regroup by moving ids between lists.
export const subcategories: Subcategory[] = [
  {
    id: "seasonal", name: "Seasonal Vegetables", category: "vegetables",
    productIds: ["greenpeas", "redcarrot", "orangecarrot", "mooli", "turnip", "cauliflower", "cabbage", "beetroot", "sweetpotato", "amla", "kohlrabi", "radishpods", "greenpeanuts", "freshturmeric", "freshtamarind", "rawpapaya", "jackfruit", "lotusstem", "sweetcorn"],
  },
  {
    id: "daily", name: "Daily Essentials", category: "vegetables",
    productIds: ["tomato", "potato", "onion", "hybridtomato", "ginger", "garlic", "lemon", "greenchilli", "cucumber", "coriander", "babypotato", "freshredchilli", "ladyfinger", "brinjalsmall", "brinjallong", "bhartabrinjal", "greencapsicum", "arvi", "rawbanana"],
  },
  {
    id: "leafy", name: "Leafy & Herbs", category: "vegetables",
    productIds: ["spinach", "mint", "lettuce", "sarsosaag", "methi", "curryleaves", "springonion", "bathua", "moringaleaves", "radishleaves", "chanasaag"],
  },
  {
    id: "gourds", name: "Gourds & Pumpkin", category: "vegetables",
    productIds: ["lauki", "karela", "parwal", "tinda", "kundru", "spongegourd", "gollauki", "ashgourd", "pumpkin", "ridgegourd", "kakdi"],
  },
  {
    id: "beans", name: "Beans & Sprouts", category: "vegetables",
    productIds: ["frenchbeans", "broadbeans", "gwarphali", "drumstick", "freshsoybeans", "sproutedchickpeas", "sproutedmoong"],
  },
  {
    id: "exotic", name: "Premium & Exotic", category: "vegetables",
    productIds: ["broccoli", "mushroom", "babycorn", "redbellpepper", "yellowbellpepper", "capsicummix", "redcabbage", "englishcucumber"],
  },
  {
    id: "seasonal", name: "Seasonal Fruits", category: "fruits",
    productIds: ["mango", "watermelon", "kharbooja", "litchi", "rawmango", "sitaphal", "chikoo", "singhara", "ber", "jamun", "plum", "sunmelon", "pineapple", "anjeer", "persimmon"],
  },
  {
    id: "daily", name: "Daily Fruits", category: "fruits",
    productIds: ["apple", "banana", "papaya", "dailyapple", "guava", "pomegranate", "papayafruit", "tendercoconut", "browncoconut", "pear"],
  },
  { id: "citrus", name: "Citrus", category: "fruits", productIds: ["orange", "mosambi", "kinnow", "maltaorange"] },
  {
    id: "berries", name: "Grapes & Berries", category: "fruits",
    productIds: ["grapes", "redgrapes", "strawberry", "blueberry", "blackberry", "cranberry", "cherry"],
  },
  { id: "exotic", name: "Premium & Exotic", category: "fruits", productIds: ["avocado", "dragonfruit", "kiwi", "longan"] },
  {
    id: "dals", name: "Dals", category: "pulses",
    productIds: ["toordal", "moongdal", "masoordal", "chanadal", "uraddal", "arhartoordal", "moongchilka"],
  },
  { id: "whole", name: "Whole Pulses", category: "pulses", productIds: ["rajma", "kalachana", "moongsabut", "masoorredlentils"] },
  { id: "oils", name: "Edible Oils", category: "pulses", productIds: ["sesameoil", "mustardoil", "groundnutoil", "sunfloweroil"] },
  { id: "basmati", name: "Basmati Rice", category: "rice", productIds: ["everydaybasmati", "superbasmati", "premiumbasmati"] },
];

export const subcategoriesOf = (category: CategorySlug) => subcategories.filter((s) => s.category === category);

export const getSubcategory = (category: CategorySlug, id: string | undefined) =>
  subcategories.find((s) => s.category === category && s.id === id);

/** Products of one sub-category, or the whole category when no (or an unknown) sub-category is given. */
export const productsBySubcategory = (category: CategorySlug, id?: string): Product[] => {
  const sub = getSubcategory(category, id);
  if (!sub) return productsByCategory(category);
  return sub.productIds.map((pid) => getProduct(pid)).filter((p): p is Product => Boolean(p));
};

/** Picture for a sub-category's side-list entry: its first product's photo. */
export const subcategoryImage = (sub: Subcategory) =>
  getProduct(sub.productIds[0] ?? "")?.image ?? categories.find((c) => c.slug === sub.category)?.image ?? "";
