import breakfastImage from "../../image/promo-breakfast-basket.webp";
import breadImage from "../../image/promo-bread-basket.webp";
import breakfastWideImage from "../../image/promo-breakfast-wide.webp";
import breadWideImage from "../../image/promo-bread-wide.webp";
import type { Home } from "../types";
import StoreLink from "./StoreLink";
import Icon from "./Icon";

const featuredPromos = new Map([
  ["#dairy", { image: breakfastImage, wideImage: breakfastWideImage, variant: "breakfast", action: "مشاهده محصولات" }],
  ["#bakery", { image: breadImage, wideImage: breadWideImage, variant: "bread", action: "مشاهده نان‌ها" }],
]);

type PromoBannersProps = {
  promos: Home["promos"];
  id?: string;
};

export default function PromoBanners({ promos, id }: PromoBannersProps) {
  if (promos.length === 0) return null;

  return (
    <article className="feature-container" id={id}>
      {promos.map((promo) => {
        const featured = featuredPromos.get(promo.href);

        return (
          <StoreLink
            className={featured ? `promo-card promo-featured promo-${featured.variant}` : "promo-card"}
            href={promo.href}
            key={`${promo.href}-${promo.text}-${promo.emoji}-${promo.color}`}
          >
            <span className="promo-content">
              <span className="promo-text">{promo.text}</span>
              <span className="promo-arrow">
                {featured?.action}
                <Icon name="left" size={featured ? 18 : 20} />
              </span>
            </span>
            <span className="promo-visual" style={featured ? undefined : { backgroundColor: promo.color }}>
              {featured && (
                <picture>
                  <source media="(min-width: 761px)" srcSet={featured.wideImage} />
                  <img className="promo-image" src={featured.image} alt="" loading="lazy" decoding="async"
                    onError={(event) => { event.currentTarget.hidden = true; }} />
                </picture>
              )}
              <span className="promo-emoji" aria-hidden="true">{promo.emoji}</span>
            </span>
          </StoreLink>
        );
      })}
    </article>
  );
}
