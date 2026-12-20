import { useRef } from "react";
import { useCartStore } from "../hooks/useCartStore";
import type { ProductView } from "../types";
import { formatCount } from "../utils/format";
import { notify } from "../utils/notify";
import Icon from "./Icon";

export default function AddToCartButton({ item, compact = false }: { item: ProductView; compact?: boolean }) {
  const add = useCartStore((state) => state.add);
  const decrease = useCartStore((state) => state.decrease);
  const increaseButton = useRef<HTMLButtonElement>(null);
  const { id, name } = item.product;
  const quantity = useCartStore((state) => state.lines.find((line) => line.productId === id)?.qty ?? 0);
  const full = item.stock !== undefined && quantity >= item.stock;
  const label = full ? "تمام موجودی در سبد" : quantity ? "افزایش تعداد" : "افزودن به سبد خرید";
  if (item.stock === 0) return <span className="sold-out">ناموجود</span>;

  return (
    <div className={quantity ? "purchase-control has-items" : "purchase-control"}>
      <button ref={increaseButton} className={quantity ? "icon-button" : "button"}
        type="button" data-product-id={id}
        aria-label={`${label}، ${name}${quantity ? `، ${formatCount(quantity)} در سبد` : ""}`}
        title={label} aria-disabled={full}
        onClick={() => {
          if (full) return;
          add(id);
          notify(`${name} به سبد اضافه شد`);
        }}>
        <Icon name={full ? "check" : "plus"} />
        {!quantity && (compact ? <span className="add-label">افزودن</span> : label)}
      </button>
      {quantity > 0 && <>
        <span aria-live="polite" aria-atomic="true">{formatCount(quantity)}<span className="sr-only"> در سبد</span></span>
        <button className="icon-button" type="button"
          aria-label={quantity === 1 ? `حذف ${name} از سبد خرید` : `کاهش تعداد ${name}`}
          onClick={() => {
            if (quantity === 1) {
              increaseButton.current?.focus({ preventScroll: true });
              notify(`${name} از سبد حذف شد`);
            }
            decrease(id);
          }}>
          <Icon name={quantity === 1 ? "remove" : "minus"} size={19} />
        </button>
      </>}
    </div>
  );
}
