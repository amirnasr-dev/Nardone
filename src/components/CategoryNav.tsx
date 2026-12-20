import { useRef } from "react";
import { useDismissOutside } from "../hooks/useDismissOutside";
import { Link } from "@tanstack/react-router";
import type { Category, ShopLink } from "../types";
import Icon from "./Icon";
import StoreLink from "./StoreLink";

type CategoryNavProps = {
  categories: Category[];
  activeCategoryId: number | null;
  onPick: (categoryId: number | null) => void;
  menu: ShopLink[];
  mobile?: boolean;
};

export default function CategoryNav({ categories, activeCategoryId, onPick, menu, mobile = false }: CategoryNavProps) {
  const dropdown = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const categoryHrefs = new Set(categories.map(({ slug }) => `#${slug}`));
  const mobileLinks = menu.filter(({ href }) => href === "#offers" || href === "#contact");

  function close() {
    if (dropdown.current) dropdown.current.open = false;
  }

  useDismissOutside(dropdown, close);

  const allProducts = (
    <li><Link to="/plp/$carouselId" params={{ carouselId: "latest" }} search={{ sort: "default" }}
      onClick={() => onPick(null)}>
      {mobile && <Icon name="grid" size={20} />}همهٔ کالاها
    </Link></li>
  );
  const categoryItems = categories.map((category) => (
    <li key={category.id}>
      <StoreLink href={`#${category.slug}`} onClick={() => onPick(category.id)}>
        {category.name}{activeCategoryId === category.id && <Icon name="check" />}
      </StoreLink>
    </li>
  ));

  return (
    <nav className={mobile ? "mobile-nav" : "wrap nav-row"} aria-label="فروشگاه">
      {(categories.length > 0 || (mobile && mobileLinks.length > 0)) && (
        <details ref={dropdown} onKeyDown={(event) => {
          if (event.key === "Escape") {
            close();
            trigger.current?.focus();
          }
        }}>
          <summary ref={trigger} aria-label={mobile ? "منوی فروشگاه" : undefined}>
            <Icon name={mobile ? "menu" : "grid"} size={mobile ? 22 : 18} />
            {!mobile && <>دسته‌بندی‌ها<Icon name="down" size={16} /></>}
          </summary>
          {mobile ? (
            <div className="dropdown-menu popup mobile-menu-columns" onClick={close}>
              <ul className="mobile-menu-shortcuts" aria-label="دسترسی سریع">
                {allProducts}
                {mobileLinks.map(({ href, label }) => (
                  <li key={href + label}>
                    <StoreLink href={href}>
                      <Icon name={href === "#contact" ? "phone" : "tag"} size={20} />{label}
                    </StoreLink>
                  </li>
                ))}
              </ul>
              <ul className="mobile-menu-categories" aria-label="دسته‌بندی کالاها">
                {categoryItems}
              </ul>
            </div>
          ) : (
            <ul className="dropdown-menu popup" onClick={close}>
              {allProducts}
              {categoryItems}
            </ul>
          )}
        </details>
      )}
      {!mobile && menu.map(({ href, label }) => (
        <StoreLink key={href + label} href={href}
          className={categoryHrefs.has(href) ? "shortcut" : href === "#contact" ? "contact" : undefined}>
          {href === "#offers" && <Icon name="tag" size={18} />}
          {label}
          {href === "#contact" && <Icon name="phone" size={24} />}
        </StoreLink>
      ))}
    </nav>
  );
}
