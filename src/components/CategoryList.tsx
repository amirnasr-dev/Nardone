import { Link } from "@tanstack/react-router";
import type { Category } from "../types";
import ProductArt from "./ProductArt";
import StoreLink from "./StoreLink";

const illustrations = new Map([
  ["fruits", 101], ["dairy", 201], ["bakery", 304], ["pantry", 401],
  ["drinks", 504], ["protein", 603], ["snacks", 701],
]);

export default function CategoryList({ categories }: { categories: Category[] }) {
  if (!categories.length) return null;
  return (
    <nav id="categories" aria-label="دسته‌بندی کالاها">
      {categories.map((category) => (
        <StoreLink className="category" key={category.id} href={`#${category.slug}`}>
          <ProductArt id={illustrations.get(category.slug)} fallback={category.emoji} />
          {category.name}
        </StoreLink>
      ))}
      <Link className="category" to="/plp/$carouselId" params={{ carouselId: "latest" }} search={{ sort: "default" }}>
        <ProductArt id="market" />
        همهٔ کالاها
      </Link>
    </nav>
  );
}
