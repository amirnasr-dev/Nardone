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
};

export default function CategoryNav({ categories, activeCategoryId, onPick, menu }: CategoryNavProps) {
  const dropdown = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const categoryHrefs = new Set(categories.map(({ slug }) => `#${slug}`));

  function close() {
    if (dropdown.current) dropdown.current.open = false;
  }

  useDismissOutside(dropdown, close);

  return (
    <nav className="wrap nav-row" aria-label="فروشگاه">
      {categories.length > 0 && (
        <details ref={dropdown} onKeyDown={(event) => {
          if (event.key === "Escape") {
            close();
            trigger.current?.focus();
          }
        }}>
          <summary ref={trigger}><Icon name="grid" size={18} />دسته‌بندی‌ها<Icon name="down" size={16} /></summary>
          <ul className="dropdown-menu popup" onClick={close}>
            <li><Link to="/plp/$carouselId" params={{ carouselId: "latest" }} search={{ sort: "default" }}
              onClick={() => onPick(null)}>همهٔ کالاها</Link></li>
            {categories.map((category) => (
              <li key={category.id}>
                <StoreLink href={`#${category.slug}`} onClick={() => onPick(category.id)}>
                  {category.name}{activeCategoryId === category.id && <Icon name="check" />}
                </StoreLink>
              </li>
            ))}
          </ul>
        </details>
      )}
      {menu.map(({ href, label }) => (
        <StoreLink key={href + label} href={href}
          className={categoryHrefs.has(href) ? "shortcut" : href === "#contact" ? "contact" : undefined}>
          {href === "#offers" && <Icon name="tag" size={18} />}
          {href === "#contact" && <Icon name="phone" size={17} />}
          {label}
        </StoreLink>
      ))}
    </nav>
  );
}
