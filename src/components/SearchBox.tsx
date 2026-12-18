import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { useDismissOutside } from "../hooks/useDismissOutside";
import { filterProductsByQuery } from "../catalog/filter-products";
import { productPrice } from "../catalog/product-price";
import { stateForProducts } from "../catalog/product-state";
import { useCatalog } from "../hooks/useCatalog";
import { formatCount, formatPrice } from "../utils/format";
import AddToCartButton from "./AddToCartButton";
import { LoadError } from "./Feedback";
import Icon from "./Icon";
import ProductArt from "./ProductArt";

export default function SearchBox() {
  const state = useCatalog();
  const catalog = state.status === "success" || state.status === "empty" ? state.data : null;
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const root = useRef<HTMLElement>(null);
  const open = active && Boolean(query.trim());
  const results = open && filterProductsByQuery(
    stateForProducts(state, catalog?.products ?? []), query, catalog?.categories ?? [],
  );

  useDismissOutside(root, () => setActive(false));

  function reset() {
    setQuery("");
    input.current?.focus();
  }

  return (
    <search ref={root} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        event.preventDefault();
        input.current?.focus();
        setActive(false);
      }
      if (event.target === input.current && (event.key === "ArrowDown" || event.key === "Enter")) {
        event.preventDefault();
        setActive(true);
        root.current?.querySelector<HTMLAnchorElement>("li a")?.focus();
      }
    }}>
      <Icon name="search" size={22} />
      <span className="search-brand" aria-hidden="true">جست‌وجو در کالاهای <strong>ناردونه</strong></span>
      <input id="search-input" type="search" autoComplete="off" placeholder="جست‌وجو در کالاهای ناردونه"
        aria-label="جست‌وجوی کالاها" value={query} ref={input}
        aria-controls={open ? "search-suggestions" : undefined}
        onFocus={() => setActive(true)} onClick={() => setActive(true)}
        onChange={(event) => { setActive(true); setQuery(event.target.value); }} />
      {query && <button className="icon-button" aria-label="پاک کردن جست‌وجو" onClick={reset}><Icon name="close" /></button>}
      {results && (
        <div className="popup search-results" id="search-suggestions">
          {results.status === "loading" && <p role="status">در حال دریافت کالاها…</p>}
          {results.status === "empty" && <p role="status">کالایی برای «{query.trim()}» پیدا نشد. نام کوتاه‌تری را امتحان کنید.</p>}
          {results.status === "error" && <LoadError inline retry={state.retry} />}
          {results.status === "success" && (
            <>
              <p role="status">{formatCount(results.data.length)} کالا پیدا شد</p>
              <ul>
                {results.data.map((item) => (
                  <li key={item.product.id}>
                    <Link to="/product/$productId" params={{ productId: String(item.product.id) }}
                      onClick={() => setActive(false)}>
                      <ProductArt id={item.product.id} fallback={item.product.emoji} />
                      <span>
                        <strong>{item.product.name}</strong> <small>{item.product.unit}</small>
                        <span className="line-price">{formatPrice(productPrice(item))}</span>
                      </span>
                    </Link>
                    <AddToCartButton item={item} compact />
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </search>
  );
}
