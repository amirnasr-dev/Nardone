import { useNavigate } from "@tanstack/react-router";
import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import { checkoutErrors, checkoutFields, type CheckoutValues } from "../../cart/checkout";
import { useCartStore } from "../../hooks/useCartStore";
import { summarizeCart } from "../../cart/cart";
import { useCatalog } from "../../hooks/useCatalog";
import { notify } from "../../utils/notify";
import CartSummary from "../CartSummary";
import { HomeLink } from "../Feedback";
import Icon from "../Icon";

export default function CheckoutPage() {
  const [values, setValues] = useState<CheckoutValues>({ name: "", mobile: "", address: "" });
  const [submitted, setSubmitted] = useState(false);
  const clear = useCartStore((state) => state.clear);
  const catalog = useCatalog();
  const hasItems = useCartStore((state) => state.lines.length > 0);
  const navigate = useNavigate();
  const errors = checkoutErrors(values);

  function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (catalog.status !== "success" ||
        !summarizeCart(useCartStore.getState().lines, catalog.data.products).canCheckout) return;
    setSubmitted(true);
    const firstInvalid = checkoutFields.find(({ key }) => errors[key]);
    if (firstInvalid) {
      event.currentTarget.querySelector<HTMLElement>(`#checkout-${firstInvalid.key}`)?.focus();
      return;
    }

    clear();
    notify("تسویه‌حساب آزمایشی انجام شد.");
    void navigate({ to: "/", replace: true });
  }

  return (
    <section className="catalog-page">
      <HomeLink />
      <h1>تسویه‌حساب</h1>
      {hasItems ? (
        <form className="checkout-form" noValidate onSubmit={submit}>
          <div className="checkout-fields">
            <h2>اطلاعات گیرنده</h2>
            <p className="demo-note">این فرم آزمایشی است. با ثبت آن سبد خالی می‌شود و سفارش یا پرداخت واقعی انجام نمی‌شود.</p>
            {checkoutFields.map(({ key, label, type, autoComplete }) => {
              const id = `checkout-${key}`;
              const error = submitted ? errors[key] : "";
              const control = {
                id, name: key, autoComplete, required: true, value: values[key],
                onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                  setValues({ ...values, [key]: event.currentTarget.value }),
                "aria-invalid": Boolean(error),
                "aria-describedby": error ? `${id}-error` : undefined,
              };
              return (
                <div className="checkout-field" key={key}>
                  <label htmlFor={id}>{label}</label>
                  {key === "address"
                    ? <textarea {...control} rows={3} dir="auto" />
                    : <input {...control} type={type} dir={type === "tel" ? "ltr" : "auto"}
                        placeholder={type === "tel" ? "09•• ••• ••••" : undefined} />}
                  {error && <p className="error" role="alert" id={`${id}-error`}>{error}</p>}
                </div>
              );
            })}
          </div>
          <section className="order-summary">
            <h2>خلاصهٔ خرید</h2>
            <CartSummary editable>
              <button className="button" type="submit">ثبت سفارش آزمایشی <Icon name="left" /></button>
            </CartSummary>
          </section>
        </form>
      ) : <CartSummary />}
    </section>
  );
}
