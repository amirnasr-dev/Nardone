import { Link, useParams } from "@tanstack/react-router";
import { categoryProducts, CAROUSEL_PREVIEW_LIMIT } from "../../catalog/carousel-products";
import { useCatalog } from "../../hooks/useCatalog";
import { formatCount } from "../../utils/format";
import AddToCartButton from "../AddToCartButton";
import { HomeLink, LoadError, Missing } from "../Feedback";
import ProductArt from "../ProductArt";
import { Discount, Price } from "../ProductCard";
import ProductShelf from "../ProductShelf";

export default function ProductPage() {
  const { productId } = useParams({ from: "/product/$productId" });
  const state = useCatalog();
  if (state.status === "loading") return <p className="feedback" role="status">در حال دریافت کالا…</p>;
  if (state.status === "error") return <LoadError retry={state.retry} />;

  const item = state.data.products.find(({ product }) => product.id === Number(productId));
  if (!item) return <Missing title="کالا پیدا نشد" />;

  const { product, stock } = item;
  const category = state.data.categories.find(({ id }) => id === product.categoryId);
  const related = categoryProducts(state.data.products, product.categoryId)
    .filter((other) => other.product.id !== product.id).slice(0, CAROUSEL_PREVIEW_LIMIT);

  return (
    <section className="catalog-page">
      <HomeLink />
      <article className="product-detail">
        <ProductArt id={product.id} fallback={product.emoji} eager />
        <div>
          {category && (
            <Link className="text-link" to="/plp/$carouselId" params={{ carouselId: category.slug }}
              search={{ sort: "default" }}>{category.name}</Link>
          )}
          <h1>{product.name}</h1>
          <p>{product.unit || "واحد نامشخص"}</p>
          {stock !== undefined && <p className={stock ? "in-stock" : "error"}>
            {stock ? `موجود در فروشگاه · ${formatCount(stock)} عدد` : "این کالا فعلاً موجود نیست."}
          </p>}
          <div className="detail-price"><Price item={item} /><Discount item={item} /></div>
          <AddToCartButton item={item} />
        </div>
      </article>
      {category && related.length > 0 && (
        <ProductShelf key={product.id} id="related" title={`کالاهای دیگر ${category.name}`}
          carouselId={category.slug} state={{ status: "success", data: related }} />
      )}
    </section>
  );
}
