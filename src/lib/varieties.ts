import { getProduct, type Product } from "./data";

// Products that are different types of the same item, shown together on the product page.
// A product may sit in one group only; add an id here when a new type joins the catalogue.
export const varietyGroups: { name: string; productIds: string[] }[] = [
  { name: "Tomato", productIds: ["tomato", "hybridtomato"] },
  { name: "Potato", productIds: ["potato", "babypotato", "sweetpotato"] },
  { name: "Onion", productIds: ["onion", "springonion"] },
  { name: "Carrot", productIds: ["orangecarrot", "redcarrot"] },
  { name: "Brinjal", productIds: ["brinjalsmall", "brinjallong", "bhartabrinjal"] },
  { name: "Capsicum", productIds: ["greencapsicum", "redbellpepper", "yellowbellpepper", "capsicummix"] },
  { name: "Chilli", productIds: ["greenchilli", "freshredchilli"] },
  { name: "Cucumber", productIds: ["cucumber", "englishcucumber", "kakdi"] },
  { name: "Bottle Gourd", productIds: ["lauki", "gollauki"] },
  { name: "Cabbage", productIds: ["cabbage", "redcabbage"] },
  { name: "Radish", productIds: ["mooli", "radishleaves", "radishpods"] },
  { name: "Sprouts", productIds: ["sproutedchickpeas", "sproutedmoong"] },
  { name: "Saag", productIds: ["sarsosaag", "chanasaag", "bathua", "spinach", "methi"] },
  { name: "Apple", productIds: ["apple", "dailyapple"] },
  { name: "Mango", productIds: ["mango", "rawmango"] },
  { name: "Papaya", productIds: ["papaya", "papayafruit"] },
  { name: "Grapes", productIds: ["grapes", "redgrapes"] },
  { name: "Orange", productIds: ["orange", "kinnow", "maltaorange", "mosambi"] },
  { name: "Coconut", productIds: ["tendercoconut", "browncoconut"] },
  { name: "Melon", productIds: ["watermelon", "kharbooja", "sunmelon"] },
  { name: "Berries", productIds: ["strawberry", "blueberry", "blackberry", "cranberry"] },
  { name: "Toor Dal", productIds: ["toordal", "arhartoordal"] },
  { name: "Moong", productIds: ["moongdal", "moongchilka", "moongsabut"] },
  { name: "Masoor", productIds: ["masoordal", "masoorredlentils"] },
  { name: "Cooking Oil", productIds: ["sesameoil", "mustardoil", "groundnutoil", "sunfloweroil"] },
  { name: "Basmati Rice", productIds: ["everydaybasmati", "superbasmati", "premiumbasmati"] },
];

/** The other types of the same item, with the item's name; empty when the product has no other types. */
export function getVarieties(productId: string): { name: string; products: Product[] } {
  const group = varietyGroups.find((g) => g.productIds.includes(productId));
  if (!group) return { name: "", products: [] };
  const products = group.productIds
    .filter((id) => id !== productId)
    .map((id) => getProduct(id))
    .filter((p): p is Product => Boolean(p));
  return { name: group.name, products };
}
