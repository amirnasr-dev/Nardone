import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import breadImage from "../../image/hero-bread.webp";
import breadMobile from "../../image/hero-bread-mobile.webp";
import fruitImage from "../../image/hero-fruit.webp";
import fruitMobile from "../../image/hero-fruit-mobile.webp";
import dairyImage from "../../image/hero-dairy.webp";
import dairyMobile from "../../image/hero-dairy-mobile.webp";
import pantryImage from "../../image/hero-pantry.webp";
import pantryMobile from "../../image/hero-pantry-mobile.webp";
import { configuredCategoryCarousel } from "../catalog/carousel-products";
import type { Catalog } from "../types";
import Icon from "./Icon";
import { formatCount } from "../utils/format";
import "./HeroBanner.css";

const slides = [
  {
    title: "صبح را تازه شروع کن",
    text: "نان تازه با عطر دل‌انگیز صبح",
    cta: "مشاهده نان‌ها",
    category: "bakery",
    image: breadImage,
    mobile: breadMobile,
    tone: "#502d19",
    position: "42% 52%",
    time: "۰۷:۳۰",
  },
  {
    title: "طعم تازهٔ بازار",
    text: "میوه‌های تازه برای هر روز",
    cta: "مشاهده محصولات",
    category: "fruits",
    image: fruitImage,
    mobile: fruitMobile,
    tone: "#46151f",
    position: "40% 50%",
    time: "۱۲:۰۰",
  },
  {
    title: "لحظه‌های خوشمزه",
    text: "لبنیات تازه برای عصرانه",
    cta: "مشاهده لبنیات",
    category: "dairy",
    image: dairyImage,
    mobile: dairyMobile,
    tone: "#3d4024",
    position: "38% 60%",
    time: "۱۶:۳۰",
  },
  {
    title: "خانه‌ای همیشه آماده",
    text: "ضروریات روزمرهٔ آشپزخانه",
    cta: "مشاهده کالاها",
    category: "pantry",
    image: pantryImage,
    mobile: pantryMobile,
    tone: "#293b28",
    position: "38% 50%",
    time: "۲۰:۰۰",
  },
];

const slideInterval = 6000;

export default function HeroBanner({ catalog }: { catalog?: Catalog }) {
  const [active, setActive] = useState(0);
  const [firstSettled, setFirstSettled] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hovering, setHovering] = useState(false);
  const [keyboardFocused, setKeyboardFocused] = useState(false);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const lastInteraction = useRef(0);
  const pointerDown = useRef(false);
  const visibleSlides = catalog ? slides : slides.slice(0, 1);
  const slideCount = visibleSlides.length;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      setReducedMotion(motion.matches);
    }
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!firstSettled || slideCount < 2 || reducedMotion || hovering || keyboardFocused) return;
    let timer: number;

    function advance() {
      const element = track.current;
      if (!element) return;
      const remaining = slideInterval - (Date.now() - lastInteraction.current);
      if (pointerDown.current || drag.current || document.hidden || remaining > 0) {
        timer = window.setTimeout(advance, Math.max(remaining, 250));
        return;
      }
      const next = (active + 1) % slideCount;
      const photo = element.children[next]?.querySelector("img");
      if (photo && !photo.complete) {
        timer = window.setTimeout(advance, 250);
        return;
      }
      element.scrollTo({ left: -next * element.clientWidth, behavior: "smooth" });
    }

    timer = window.setTimeout(advance, slideInterval);
    return () => window.clearTimeout(timer);
  }, [active, slideCount, firstSettled, reducedMotion, hovering, keyboardFocused]);

  function currentIndex(element: HTMLDivElement) {
    return Math.max(0, Math.min(visibleSlides.length - 1,
      Math.round(Math.abs(element.scrollLeft) / element.clientWidth)));
  }

  function select(index: number) {
    const element = track.current;
    if (!element) return;
    lastInteraction.current = Date.now();
    element.scrollTo({ left: -index * element.clientWidth, behavior: reducedMotion ? "instant" : "smooth" });
  }

  function finishDrag() {
    pointerDown.current = false;
    lastInteraction.current = Date.now();
    const element = track.current;
    if (!element || !drag.current) return;
    suppressClick.current = drag.current.moved;
    drag.current = null;
    element.classList.remove("is-dragging");
    if (suppressClick.current) select(currentIndex(element));
  }

  return (
    <section className="daily-hero-carousel" aria-label="ویترین ناردونه"
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovering(true); }}
      onPointerLeave={() => setHovering(false)}
      onFocus={event => {
        if (event.target.matches(":focus-visible")) setKeyboardFocused(true);
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocused(false);
      }}>
      <h1 className="sr-only">سوپرمارکت ناردونه</h1>
      <div className="daily-hero-viewport">
      <div className="daily-hero-track" ref={track} dir="rtl"
        tabIndex={catalog ? 0 : -1} role="group" aria-label="تصاویر ویترین، جابه‌جایی با کلیدهای چپ و راست"
        onKeyDown={event => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          setKeyboardFocused(true);
          select((active + (event.key === "ArrowLeft" ? 1 : -1) + slideCount) % slideCount);
        }}
        onScroll={event => {
          lastInteraction.current = Date.now();
          setActive(currentIndex(event.currentTarget));
        }}
        onPointerDown={event => {
          lastInteraction.current = Date.now();
          pointerDown.current = true;
          suppressClick.current = false;
          if (!catalog || event.pointerType !== "mouse" || event.button !== 0) return;
          drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft, moved: false };
        }}
        onPointerMove={event => {
          const start = drag.current;
          if (!start) return;
          const distance = event.clientX - start.x;
          if (!start.moved && Math.abs(distance) < 6) return;
          start.moved = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          event.currentTarget.classList.add("is-dragging");
          event.currentTarget.scrollLeft = start.left - distance;
        }}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onPointerLeave={() => {
          if (!drag.current?.moved) {
            drag.current = null;
            pointerDown.current = false;
          }
        }}
        onDragStart={event => event.preventDefault()}
        onClickCapture={event => {
          if (!suppressClick.current) return;
          suppressClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}>
        {visibleSlides.map((slide, index) => (
            <div className="hero daily-hero" key={slide.category} style={{ backgroundColor: slide.tone }}
              aria-hidden="true">
              {(index === 0 || firstSettled || active === index) && (
                <picture>
                  <source media="(max-width: 520px)" srcSet={slide.mobile} />
                  <img className="daily-hero-photo" src={slide.image} alt=""
                    style={{ objectPosition: slide.position }} draggable={false}
                    fetchPriority={index === 0 ? "high" : "low"}
                    decoding="async"
                    onLoad={() => { if (index === 0) setFirstSettled(true); }}
                    onError={event => {
                      event.currentTarget.hidden = true;
                      if (index === 0) setFirstSettled(true);
                    }} />
                </picture>
              )}
            </div>
        ))}
      </div>
      <div className="hero daily-hero daily-hero-overlay">
        <div className="daily-hero-shade" style={{ backgroundColor: visibleSlides[active]?.tone ?? slides[0].tone }} />
        {visibleSlides.map((slide, index) => {
          const category = catalog?.categories.find(({ slug }) => slug === slide.category);
          const carouselId = category && catalog
            ? configuredCategoryCarousel(catalog, category.id)?.id ?? category.slug
            : "latest";
          return (
            <div className={`daily-hero-content-layer${index === active ? " is-active" : ""}`}
              key={slide.category} role="group" aria-label={`تصویر ${formatCount(index + 1)} از ${formatCount(visibleSlides.length)}`}
              aria-hidden={index !== active}>
              <div className="hero-copy daily-hero-copy">
                <div className="daily-hero-time"><span>{slide.time}</span><span className="daily-hero-rule" /><span>هر روز با ناردونه</span></div>
                <h2>{slide.title}</h2>
                <p>{slide.text}</p>
                {catalog ? (
                  <Link className="button" to="/plp/$carouselId" params={{ carouselId }} search={{ sort: "default" }}
                    tabIndex={index === active ? 0 : -1}>
                    {slide.cta}<Icon name="left" size={20} />
                  </Link>
                ) : <span className="daily-hero-loading" role="status">در حال دریافت کالاها…</span>}
              </div>
            </div>
          );
        })}
      </div>
      </div>
      {catalog && <nav className="daily-hero-dots" aria-label="انتخاب تصویر">
        {slides.map((slide, index) => (
          <button key={slide.category} type="button" aria-label={`تصویر ${formatCount(index + 1)}: ${slide.title}`}
            aria-current={index === active ? "true" : undefined} onClick={() => select(index)} />
        ))}
      </nav>}
    </section>
  );
}
