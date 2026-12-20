import { useEffect, useState } from "react";
import heroImage from "../../image/orchard.webp";
import smallImage from "../../image/orchard-small.webp";
import breadImage from "../../image/promo-bread-wide.webp";
import breakfastImage from "../../image/promo-breakfast-wide.webp";
import type { HomeBanner } from "../types";
import StoreLink from "./StoreLink";
import Icon from "./Icon";

const slides = [
  { image: heroImage, small: smallImage, accents: [breadImage, breakfastImage] },
  { image: breadImage, small: breadImage, accents: [breakfastImage, heroImage] },
  { image: breakfastImage, small: breakfastImage, accents: [heroImage, breadImage] },
];

export default function HeroBanner({ hero }: { hero?: HomeBanner }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!playing || motion.matches || !hero) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % slides.length), 6000);
    return () => window.clearTimeout(timer);
  }, [active, playing, hero]);

  function select(index: number) {
    setActive(index);
    setPlaying(false);
  }

  return (
    <section className="hero hero-gallery" aria-label="ویترین ناردونه">
      {slides.map((slide, index) => (
        <div key={slide.image} className={index === active ? "hero-scene is-active" : "hero-scene"} aria-hidden="true">
          <img className="hero-backdrop" src={slide.image}
            srcSet={index === 0 ? `${slide.small} 960w, ${slide.image} 1536w` : undefined}
            sizes="(max-width: 760px) 100vw, 95vw" alt="" fetchPriority={index === 0 ? "high" : "auto"} />
          <div className="hero-accents">
            {slide.accents.map((image) => <img key={image} src={image} alt="" />)}
          </div>
        </div>
      ))}
      {hero ? (
        <div className="hero-copy">
          <h1>{hero.title}</h1>
          <p>{hero.text}</p>
          <StoreLink href={hero.cta.href} className="button">{hero.cta.label}<Icon name="left" /></StoreLink>
        </div>
      ) : <div className="hero-copy"><h1>سوپرمارکت ناردونه</h1><p role="status">در حال دریافت کالاها…</p></div>}
      {hero && <div className="hero-pagination">
        {slides.map((slide, index) => (
          <button key={slide.image} type="button" aria-label={`تصویر ${index + 1}`}
            aria-pressed={active === index} onClick={() => select(index)} />
        ))}
        <button type="button" className="hero-play" onClick={() => setPlaying(!playing)}
          aria-label={playing ? "توقف پخش خودکار" : "پخش خودکار"}>{playing ? "Ⅱ" : "▶"}</button>
      </div>}
    </section>
  );
}
