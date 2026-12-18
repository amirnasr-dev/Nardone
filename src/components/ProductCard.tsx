import { Link } from "@tanstack/react-router";
import { memo } from "react";
import { productPrice } from "../catalog/product-price";
import type { ProductView } from "../types";
import { formatCount, formatPrice } from "../utils/format";
import AddToCartButton from "./AddToCartButton";
import ProductArt from "./ProductArt";

export function Price({ item }: { item: ProductView }) {
  return (
    <span className="prices">
      {item.offer && <del><span className="sr-only">قیمت قبلی </span>{formatPrice(item.product.price)}</del>}
      <strong>{formatPrice(productPrice(item))}</strong>
    </span>
  );
}

export function Discount({ item }: { item: ProductView }) {
  if (!item.offer || item.stock === 0) return null;
  return <span className="discount">{formatCount(item.offer.percent)}٪<span className="sr-only"> تخفیف</span></span>;
}

export default memo(function ProductCard({ item }: { item: ProductView }) {
  const { product } = item;
  return (
    <article className="product-card">
      <Discount item={item} />
      <Link to="/product/$productId" params={{ productId: String(product.id) }}>
        <ProductArt id={product.id} fallback={product.emoji} />
        <strong>{product.name}</strong>
        <small>{product.unit}</small>
      </Link>
      <div className="card-bottom">
        <Price item={item} />
        <AddToCartButton item={item} compact />
      </div>
    </article>
  );
});
