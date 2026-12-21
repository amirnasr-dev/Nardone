import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useRef } from "react";
import logo from "../../image/pomegranate-logo-02.svg";
import { countCartItems } from "../cart/cart";
import { useCartStore } from "../hooks/useCartStore";
import { useCatalog } from "../hooks/useCatalog";
import { SHOP_PROFILE } from "../shop-profile";
import { formatCount } from "../utils/format";
import { useNotice } from "../utils/notify";
import CartPanel from "./CartPanel";
import CategoryNav from "./CategoryNav";
import Icon from "./Icon";
import SearchBox from "./SearchBox";
import ThemeToggle from "./ThemeToggle";

type HeaderProps = {
  activeCategoryId: number | null;
  onCategoryPick: (categoryId: number | null) => void;
};

export default function Header({ activeCategoryId, onCategoryPick }: HeaderProps) {
  const state = useCatalog();
  const catalog = state.status === "success" || state.status === "empty" ? state.data : null;
  const { shop, retryShop } = state;
  const empty = state.status === "empty";
  const cartCount = useCartStore((state) => countCartItems(state.lines));
  const headerRef = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const path = useLocation({ select: (location) => location.pathname });

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    const updateHeight = () => root.style.setProperty("--header-height", `${header.offsetHeight}px`);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--header-height");
    };
  }, []);

  useEffect(() => {
    const title = path === "/" ? "" : document.querySelector("main h1")?.textContent;
    document.title = [title, SHOP_PROFILE.name, `سبد خرید (${formatCount(cartCount)})`].filter(Boolean).join(" | ");
  }, [cartCount, path, catalog]);

  useEffect(() => { dialog.current?.close(); }, [path]);

  return (
    <>
      {state.status !== "error" && <div className="announcement" role="region" aria-label="اطلاعیهٔ فروشگاه">
        {shop?.notice && <><Icon name="truck" />{shop.notice.replace(/^🚚\s*/u, "")}</>}
        {retryShop && <button type="button" onClick={retryShop}>دریافت دوبارهٔ اطلاعات فروشگاه</button>}
      </div>}
      <header className="site-header" ref={headerRef}>
        <div className="wrap masthead">
          {state.status !== "error" && !empty &&
            <CategoryNav mobile categories={catalog?.categories ?? []} activeCategoryId={activeCategoryId}
              onPick={onCategoryPick} menu={shop?.menu ?? []} />}
          <Link className="brand" to="/" onClick={() => onCategoryPick(null)}>
            <img width="48" height="48" src={logo} alt="" />
            <span className="brand-word"><span className="sr-only">سوپرمارکت </span>ناردونه<small>{shop?.slogan ?? "تازه، نزدیک، به‌صرفه"}</small></span>
          </Link>
          <SearchBox />
          <div className="actions">
            <ThemeToggle />
            <button id="shopping-cart-button" className="button" type="button" aria-haspopup="dialog"
              aria-controls="cart-panel" aria-label={`سبد خرید، ${formatCount(cartCount)} کالا`}
              onClick={(event) => {
                useNotice.setState({ message: "" });
                event.currentTarget.focus();
                dialog.current?.showModal();
              }}>
              <span className="cart-label">سبد خرید</span>
              <span className="cart-icon">
                <Icon name="cart" size={24} />
                {cartCount > 0 && <span className="cart-count" aria-hidden="true">{formatCount(cartCount)}</span>}
              </span>
            </button>
          </div>
        </div>
        {state.status !== "error" && !empty &&
          <CategoryNav categories={catalog?.categories ?? []} activeCategoryId={activeCategoryId}
            onPick={onCategoryPick} menu={shop?.menu ?? []} />}
        <CartPanel dialog={dialog} />
      </header>
    </>
  );
}
