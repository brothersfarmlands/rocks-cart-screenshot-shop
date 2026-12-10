import { products, type Product } from "./data";

/** Include explicit offers and any product with a discounted pack. */
export function getDealProducts(catalogue: Product[] = products) {
  return catalogue.filter((product) => product.tags.includes("offer") || product.variants.some((variant) => variant.price < variant.mrp));
}