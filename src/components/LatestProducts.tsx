import { LATEST_CAROUSEL, latestProducts } from "../catalog/carousel-products";
import { stateForProducts } from "../catalog/product-state";
import { useCatalog } from "../hooks/useCatalog";
import type { ProductLoadState } from "../types";
import ProductShelf from "./ProductShelf";

export default function LatestProducts({ state, categoryId }: {
  state: ProductLoadState;
  categoryId: number | null;
}) {
  const catalog = useCatalog();
  const category = catalog.status === "success" && catalog.data.categories.find(({ id }) => id === categoryId);
  const latest = state.status === "success" ? latestProducts(state.data, category ? category.id : null) : [];
  return (
    <ProductShelf id="latest-products" key={categoryId} carouselId={category ? category.slug : LATEST_CAROUSEL.id}
      title={category ? `تازه‌ترین‌های ${category.name}` : LATEST_CAROUSEL.title}
      state={stateForProducts(state, latest)} />
  );
}
