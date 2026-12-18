import type { Ref } from "react";
import type { ProductLoadState } from "../types";
import ProductCard from "./ProductCard";

export default function ProductGrid({ state, listRef }: {
  state: ProductLoadState;
  listRef?: Ref<HTMLDivElement>;
}) {
  if (state.status === "loading") {
    return (
      <div className="products skeleton" role="status">
        <span className="sr-only">در حال بارگذاری کالاها…</span>
        {[1, 2, 3, 4, 5].map((id) => <span key={id} />)}
      </div>
    );
  }
  if (state.status !== "success") return <p className="feedback" role="status">فعلاً کالایی در این فهرست نیست.</p>;

  return (
    <div ref={listRef} className="products">
      {state.data.map((item) => <ProductCard key={item.product.id} item={item} />)}
    </div>
  );
}
