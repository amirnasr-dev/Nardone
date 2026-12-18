import { Outlet, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { HomeCategoryContext } from "../hooks/home-category";
import { CatalogContext, useCatalog, useLoadCatalog } from "../hooks/useCatalog";
import { useThemeStore } from "../hooks/useThemeStore";
import Footer from "./Footer";
import BrandIntro from "./BrandIntro";
import Header from "./Header";
import MobileSearch from "./MobileSearch";
import { Notice } from "./Notice";

function StorefrontLayout() {
  const state = useCatalog();
  const theme = useThemeStore((state) => state.theme);
  const path = useLocation({ select: (location) => location.pathname });
  const previous = useRef(path);
  const main = useRef<HTMLElement>(null);
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const catalog = state.status === "success" || state.status === "empty" ? state.data : null;
  const categories = state.status === "success" ? state.data.categories : [];

  useEffect(() => {
    if (previous.current !== path) main.current?.focus({ preventScroll: true });
    previous.current = path;
  }, [path]);

  return (
    <div className="app" id="storefront-top" data-theme={theme}>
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
      <Footer shop={catalog?.shop ?? null} categories={categories} />
      <MobileSearch />
      <Notice />
    </div>
  );
}

export default function Layout() {
  const state = useLoadCatalog();

  return (
    <CatalogContext value={state}>
      <BrandIntro loading={state.status === "loading"} />
      <StorefrontLayout />
    </CatalogContext>
  );
}
