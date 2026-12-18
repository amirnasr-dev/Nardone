import { useContext } from "react";
import { stateForProducts } from "../../catalog/product-state";
import { HomeCategoryContext } from "../../hooks/home-category";
import { useCatalog } from "../../hooks/useCatalog";
import CategoryList from "../CategoryList";
import HeroBanner from "../HeroBanner";
import { LoadError } from "../Feedback";
import ProductGrid from "../ProductGrid";
import ProductCollections from "../ProductCollections";

export default function HomePage() {
  const state = useCatalog();
  const categoryId = useContext(HomeCategoryContext);

  if (state.status === "error") return <LoadError retry={state.retry} />;
  if (state.status === "empty") return (
    <div className="feedback">
      <h1>فعلاً کالایی در فروشگاه نیست</h1>
      <p>کمی بعد دوباره فهرست را بررسی کنید.</p>
      <button type="button" className="button" onClick={state.retry}>بررسی دوباره</button>
    </div>
  );
  if (state.status === "loading") return (
    <>
      <HeroBanner />
      <div className="category-placeholder" aria-hidden="true" />
      <ProductGrid state={state} />
    </>
  );
  return (
    <>
      <HeroBanner hero={state.data.home.hero} />
      <CategoryList categories={state.data.categories} />
      <ProductCollections
        catalog={state.data}
        state={stateForProducts(state, state.data.products)}
        categoryId={categoryId}
      />
    </>
  );
}
