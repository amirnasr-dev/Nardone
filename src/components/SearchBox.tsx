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

type SearchBoxProps = {
  mobile?: boolean;
  onSelect?: () => void;
};

export default function SearchBox({ mobile = false, onSelect }: SearchBoxProps) {
  const state = useCatalog();
  const catalog = state.status === "success" || state.status === "empty" ? state.data : null;
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const root = useRef<HTMLElement>(null);
  const resultsId = mobile ? "mobile-search-suggestions" : "search-suggestions";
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
    <search className={mobile ? "mobile-search-box" : "desktop-search-box"} ref={root} onKeyDown={(event) => {
      if (!mobile && event.key === "Escape" && open) {
        event.preventDefault();
        input.current?.focus();
        setActive(false);
      }
      if (event.nativeEvent.isComposing) return;
      if (event.target === input.current && (event.key === "ArrowDown" || event.key === "Enter")) {
        event.preventDefault();
        setActive(true);
        if (open) root.current?.querySelector<HTMLAnchorElement>("li a")?.focus();
      } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        const row = event.target instanceof Element ? event.target.closest("li") : null;
        if (!row) return;
        event.preventDefault();
        const next = event.key === "ArrowDown" ? row.nextElementSibling : row.previousElementSibling;
        if (next) next.querySelector<HTMLAnchorElement>("a")?.focus();
        else if (event.key === "ArrowUp") input.current?.focus();
      }
    }}>
      <div className="search-field">
        <Icon name="search" size={22} />
        <input id={mobile ? "mobile-search-input" : "search-input"} type="search" autoComplete="off" placeholder="جست‌وجو در کالاهای ناردونه"
          aria-label="جست‌وجوی کالاها" value={query} ref={input}
          aria-controls={open ? resultsId : undefined}
          onFocus={() => setActive(true)} onClick={() => setActive(true)}
          onChange={(event) => {
            setActive(true);
            setQuery(event.target.value);
            root.current?.querySelector(".search-results")?.scrollTo(0, 0);
          }} />
        {query && <button className="icon-button" aria-label="پاک کردن جست‌وجو" onClick={reset}><Icon name="close" /></button>}
      </div>
      {results && (
        <div className="popup search-results" id={resultsId} aria-label="نتایج جست‌وجو" role="region">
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
                      onClick={() => { setActive(false); onSelect?.(); }}>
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
