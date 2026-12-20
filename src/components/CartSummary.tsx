import type { ReactNode } from "react";
import { countCartItems, summarizeCart } from "../cart/cart";
import { useCartStore } from "../hooks/useCartStore";
import { useCatalog } from "../hooks/useCatalog";
import { formatCount, formatPrice } from "../utils/format";
import { LoadError } from "./Feedback";
import Icon from "./Icon";
import { Link } from "@tanstack/react-router";
import ProductArt from "./ProductArt";

export default function CartSummary({ editable = false, children }: { editable?: boolean; children?: ReactNode }) {
  const lines = useCartStore((state) => state.lines);
  const add = useCartStore((state) => state.add);
  const decrease = useCartStore((state) => state.decrease);
  const remove = useCartStore((state) => state.remove);
  const catalog = useCatalog();

  if (!lines.length) return (
    <div className="feedback">
      <Icon name="cart" size={40} />
      <strong>سبد خریدتان خالی است</strong>
      <p>برای شروع، کنار کالای دلخواهتان روی «افزودن» بزنید.</p>
      <Link to="/plp/$carouselId" params={{ carouselId: "latest" }} search={{ sort: "default" }} className="button"
        onClick={event => event.currentTarget.closest("dialog")?.close()}>
        دیدن همهٔ کالاها <Icon name="left" />
      </Link>
    </div>
  );
  if (catalog.status === "loading") return <p role="status">در حال دریافت قیمت‌ها…</p>;
  if (catalog.status === "error") return <LoadError inline retry={catalog.retry} />;

  const { items, total, canCheckout } = summarizeCart(lines, catalog.data.products);

  return (
    <>
      <ul className="cart-lines">
        {items.map(({ productId, qty, item, subtotal }) => {
          const name = item?.product.name ?? `کالای ${formatCount(productId)}`;
          return (
            <li key={productId}>
              <ProductArt id={productId} fallback={item?.product.emoji} />
              <div>
                <strong>{name}</strong>
                {item && <small>{item.product.unit}</small>}
                {!item || item.stock === 0 ? <p className="error">ناموجود</p>
                  : item.stock !== undefined && qty > item.stock &&
                    <p className="error">موجودی {formatCount(item.stock)} عدد</p>}
                {editable ? (
                  <div className="stepper">
                    <button className="icon-button" type="button" onClick={() => add(productId)}
                      disabled={!item || (item.stock !== undefined && qty >= item.stock)}
                      aria-label={`افزایش تعداد ${name}`}><Icon name="plus" size={17} /></button>
                    <span>{formatCount(qty)}</span>
                    <button className="icon-button" type="button" onClick={() => decrease(productId)}
                      disabled={qty === 1} aria-label={`کاهش تعداد ${name}`}><Icon name="minus" size={17} /></button>
                  </div>
                ) : <p>{formatCount(qty)} عدد</p>}
              </div>
              <div className="line-total">
                {editable && <button className="icon-button" type="button" onClick={(event) => {
                  const row = event.currentTarget.closest("li");
                  const sibling = row?.nextElementSibling ?? row?.previousElementSibling;
                  const next = sibling?.querySelector<HTMLButtonElement>(".line-total button")
                    ?? row?.closest("dialog")?.querySelector<HTMLButtonElement>(".text-link")
                    ?? row?.closest("main");
                  next?.focus();
                  remove(productId);
                }}
                  aria-label={`حذف ${name} از سبد خرید`}><Icon name="remove" size={18} /></button>}
                {item && formatPrice(subtotal)}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="summary-total" role="status">
        <span>جمع {formatCount(countCartItems(lines))} کالا</span>
        <strong>{formatPrice(total)}</strong>
      </div>
      {canCheckout ? children
        : <p role="alert" className="error">قبل از ادامه، کالاهای ناموجود یا تعداد آن‌ها را در سبد خرید اصلاح کنید.</p>}
    </>
  );
}
