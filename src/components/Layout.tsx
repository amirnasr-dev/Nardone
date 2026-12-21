import { Outlet, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { HomeCategoryContext } from "../hooks/home-category";
import { CatalogContext, useCatalog, useLoadCatalog } from "../hooks/useCatalog";
import Footer from "./Footer";
import Header from "./Header";
import MobileSearch from "./MobileSearch";
import { Notice } from "./Notice";

function StorefrontLayout() {
  const state = useCatalog();
  const path = useLocation({ select: (location) => location.pathname });
  const previous = useRef(path);
  const main = useRef<HTMLElement>(null);
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const categories = state.status === "success" ? state.data.categories : [];

  useEffect(() => {
    if (previous.current !== path) main.current?.focus({ preventScroll: true });
    previous.current = path;
  }, [path]);

  return (
    <div className="app" id="storefront-top">
      <button className="skip" onClick={() => {
        main.current?.focus();
        main.current?.scrollIntoView();
      }}>پرش به محتوای اصلی</button>
      <Header activeCategoryId={categoryId} onCategoryPick={setCategoryId} />
      <main ref={main} tabIndex={-1} className="wrap">
        <HomeCategoryContext value={categoryId}>
          <Outlet />
        </HomeCategoryContext>
      </main>
      <Footer shop={state.shop} categories={categories} />
      <MobileSearch />
      <Notice />
    </div>
  );
}

export default function Layout() {
  const state = useLoadCatalog();

  useEffect(() => {
    const intro = document.getElementById("brand-intro");
    if (!intro) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      intro.remove();
      return;
    }

    // Count time already spent showing the logo while the application downloaded.
    const firstPaint = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? performance.now();
    const remaining = Math.max(0, firstPaint + 450 - performance.now());
    const fade = window.setTimeout(() => intro.classList.add("is-fading"), remaining);
    const finish = window.setTimeout(() => intro.remove(), remaining + 250);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(finish);
    };
  }, []);

  return (
    <CatalogContext value={state}>
      <StorefrontLayout />
    </CatalogContext>
  );
}
