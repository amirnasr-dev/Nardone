import { Link, useParams, useSearch } from "@tanstack/react-router";
import { carouselProducts, findCarousel } from "../../catalog/carousel-products";
import { sortProducts } from "../../catalog/product-price";
import { stateForProducts } from "../../catalog/product-state";
import { useCatalog } from "../../hooks/useCatalog";
import { formatCount } from "../../utils/format";
import { HomeLink, LoadError, Missing } from "../Feedback";
import ProductGrid from "../ProductGrid";

export default function PlpPage() {
  const { carouselId } = useParams({ from: "/plp/$carouselId" });
  const { sort } = useSearch({ from: "/plp/$carouselId" });
  const state = useCatalog();

  if (state.status === "loading") return <ProductGrid state={state} />;
  if (state.status === "error") return <LoadError retry={state.retry} />;
  const carousel = findCarousel(state.data, carouselId);
  const products = carouselProducts(state.data, carouselId);
  if (!carousel || !products) return <Missing title="این فهرست پیدا نشد" />;

  return (
    <section className="catalog-page">
      <HomeLink />
      <div className="section-header">
        <div className="catalog-heading">
          <h1>{carousel.title}</h1>
          <span>{formatCount(products.length)} کالا</span>
        </div>
        <nav className="catalog-sort" aria-label="مرتب‌سازی کالاها">
          {(["default", "price"] as const).map((value) => (
            <Link key={value} to="/plp/$carouselId" params={{ carouselId }} search={{ sort: value }}
              aria-current={sort === value ? "page" : undefined} activeOptions={{ exact: true }}
              resetScroll={false}>
              {value === "price" ? "ارزان‌ترین" : "پیش‌فرض"}
            </Link>
          ))}
        </nav>
      </div>
      <ProductGrid state={stateForProducts(state, sortProducts(products, sort))} />
    </section>
  );
}
