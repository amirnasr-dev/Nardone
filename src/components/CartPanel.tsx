import { Link } from "@tanstack/react-router";
import type { RefObject } from "react";
import CartSummary from "./CartSummary";
import Icon from "./Icon";

export default function CartPanel({ dialog }: { dialog: RefObject<HTMLDialogElement | null> }) {
  const close = () => dialog.current?.close();

  return (
    <dialog ref={dialog} id="cart-panel" aria-labelledby="cart-title"
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <div className="panel-body">
        <div className="section-header">
          <h2 id="cart-title">سبد خرید</h2>
          <button type="button" className="icon-button" aria-label="بستن سبد خرید" onClick={close}>
            <Icon name="close" size={24} />
          </button>
        </div>
        <CartSummary editable>
          <Link className="button" to="/checkout" onClick={close}>تسویه‌حساب <Icon name="left" /></Link>
        </CartSummary>
        <button className="text-link" type="button" onClick={close}>ادامهٔ خرید</button>
      </div>
    </dialog>
  );
}
