import heroImage from "../../image/orchard.webp";
import smallImage from "../../image/orchard-small.webp";
import type { HomeBanner } from "../types";
import StoreLink from "./StoreLink";
import Icon from "./Icon";

export default function HeroBanner({ hero }: { hero?: HomeBanner }) {
  return (
    <section className="hero">
      <img src={heroImage} srcSet={`${smallImage} 960w, ${heroImage} 1920w`}
        sizes="(max-width: 600px) 600px, (max-width: 1400px) 95vw, 1320px" alt="" fetchPriority="high"
        onError={(event) => { event.currentTarget.hidden = true; }} />
      {hero ? (
        <div className="hero-copy">
          <h1>{hero.title}</h1>
          <p>{hero.text}</p>
          <StoreLink href={hero.cta.href} className="button">
            {hero.cta.label}
            <Icon name="left" />
          </StoreLink>
        </div>
      ) : <div className="hero-copy"><h1>سوپرمارکت ناردونه</h1><p role="status">در حال دریافت کالاها…</p></div>}
    </section>
  );
}
