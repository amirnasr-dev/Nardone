import type { Category, ProductLoadState } from "../types";
import { stateForProducts } from "./product-state.ts";

const normalize = (value: string): string =>
  value
    .toLocaleLowerCase("fa-IR")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\u064b-\u065f\u0670\u200c]/g, "")
    .replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) % 16));

export function filterProductsByQuery(
  state: ProductLoadState,
  query: string,
  categories: Category[],
): ProductLoadState {
  const term = normalize(query.trim());
  if (state.status !== "success" || !term) return state;

  const matchingCategories = new Set(categories.filter(({ name }) => {
    const category = normalize(name);
    return category === term || category.split(/\s+و\s+/).includes(term);
  }).map(({ id }) => id));
  const products = state.data.filter(({ product }) => {
    const searchable = [
      product.name,
      product.unit ?? "",
      ...(product.tags ?? []),
    ];
    return matchingCategories.has(product.categoryId) || normalize(searchable.join(" ")).includes(term);
  });

  return stateForProducts(state, products);
}
