import { Fragment, type ReactNode } from "react";
import { CAROUSEL_PREVIEW_LIMIT, categoryProducts } from "../catalog/carousel-products";
import { stateForProducts } from "../catalog/product-state";
import type { Catalog, Category, ProductLoadState } from "../types";
import ProductShelf from "./ProductShelf";

type CategoryShelvesProps = {
  catalog: Catalog | null;
  categories: Category[];
  state: ProductLoadState;
  afterSection: (index: number) => ReactNode;
};

export default function CategoryShelves({ catalog, categories, state, afterSection }: CategoryShelvesProps) {
  const productViews = catalog?.products ?? [];

  return (
    <article id="category-shelves">
      {categories.map((category, index) => {
        const items = categoryProducts(productViews, category.id).slice(0, CAROUSEL_PREVIEW_LIMIT);
        return (
          <Fragment key={category.id}>
            <ProductShelf id={category.slug} title={category.name} carouselId={category.slug}
              state={stateForProducts(state, items)} />
            {afterSection(index)}
          </Fragment>
        );
      })}
    </article>
  );
}
