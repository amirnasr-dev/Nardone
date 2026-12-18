import { useCartStore } from "../hooks/useCartStore";
import type { ProductView } from "../types";
import { formatCount } from "../utils/format";
import { notify } from "../utils/notify";
import Icon from "./Icon";

export default function AddToCartButton({ item, compact = false }: { item: ProductView; compact?: boolean }) {
  const add = useCartStore((state) => state.add);
  const { id, name } = item.product;
  const quantity = useCartStore((state) => state.lines.find((line) => line.productId === id)?.qty ?? 0);
  const full = item.stock !== undefined && quantity >= item.stock;
  const label = item.stock === 0 ? "ناموجود" : full ? "تمام موجودی در سبد" : "افزودن به سبد خرید";

  return (
    <button className={compact ? "button add-compact" : "button"} type="button" data-product-id={id}
      aria-label={`${label}، ${name}${quantity ? `، ${formatCount(quantity)} در سبد` : ""}`}
      title={label} disabled={full}
      onClick={() => {
        add(id);
        notify(`${name} به سبد اضافه شد`);
      }}>
      {compact && full ? (quantity ? <Icon name="check" /> : "ناموجود") : (
        <>
          {!full && <Icon name="plus" />}
          {!compact && label}
        </>
      )}
      {quantity > 0 && <span className="quantity">{formatCount(quantity)}</span>}
    </button>
  );
}
