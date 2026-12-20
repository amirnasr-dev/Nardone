import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import breadImage from "../../image/hero-bread.jpg";
import fruitImage from "../../image/hero-fruit.jpg";
import dairyImage from "../../image/hero-dairy.jpg";
import pantryImage from "../../image/hero-pantry.jpg";
import { configuredCategoryCarousel } from "../catalog/carousel-products";
import type { Catalog } from "../types";
import Icon from "./Icon";
import { formatCount } from "../utils/format";
import "./HeroBanner.css";

const slides = [
  {
    title: "صبح را تازه شروع کن",
    text: "نان تازه، عطر صبح و طعم اصیل سفره ایرانی.",
    cta: "مشاهده نان‌ها",
    category: "bakery",
    image: breadImage,
    tone: "#502d19",
    position: "42% 52%",
    time: "۰۷:۳۰",
  },
  {
    title: "طعم تازهٔ بازار",
    text: "میوه‌های رنگارنگ و محصولات تازه برای هر روز.",
    cta: "مشاهده محصولات",
    category: "fruits",
    image: fruitImage,
    tone: "#46151f",
    position: "40% 50%",
    time: "۱۲:۰۰",
  },
  {
    title: "لحظه‌های خوشمزه",
    text: "پنیر، لبنیات و انتخاب‌های ساده برای عصرانه‌ات.",
    cta: "مشاهده لبنیات",
    category: "dairy",
    image: dairyImage,
    tone: "#3d4024",
    position: "38% 60%",
    time: "۱۶:۳۰",
  },
  {
    title: "خانه‌ای همیشه آماده",
    text: "ضروریات آشپزخانه، یک سبد کامل برای زندگی روزمره.",
    cta: "مشاهده کالاها",
    category: "pantry",
    image: pantryImage,
    tone: "#293b28",
    position: "38% 50%",
    time: "۲۰:۰۰",
  },
];

const slideInterval = 6000;

export default function HeroBanner({ catalog }: { catalog?: Catalog }) {
  const [active, setActive] = useState(0);
  const [fadeContent, setFadeContent] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hovering, setHovering] = useState(false);
  const programmaticIndex = useRef<number | null>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const lastInteraction = useRef(0);
  const pointerDown = useRef(false);
  const visibleSlides = catalog ? slides : slides.slice(0, 1);
  const slideCount = visibleSlides.length;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      if (motion.matches) setPaused(true);
    }
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (slideCount < 2 || paused || hovering) return;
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
      programmaticIndex.current = next;
      setFadeContent(false);
      element.scrollTo({ left: -next * element.clientWidth, behavior: "instant" });
      setActive(next);
    }

    timer = window.setTimeout(advance, slideInterval);
    return () => window.clearTimeout(timer);
  }, [active, slideCount, paused, hovering]);

  function currentIndex(element: HTMLDivElement) {
    return Math.max(0, Math.min(visibleSlides.length - 1,
      Math.round(Math.abs(element.scrollLeft) / element.clientWidth)));
  }

  function select(index: number) {
    const element = track.current;
    if (!element) return;
    lastInteraction.current = Date.now();
    programmaticIndex.current = index;
    setFadeContent(true);
    element.scrollTo({ left: -index * element.clientWidth, behavior: "instant" });
    setActive(index);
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
        if (event.target.matches(":focus-visible") && !event.target.closest(".hero-rotation")) setPaused(true);
      }}>
      <h1 className="sr-only">سوپرمارکت ناردونه</h1>
      <div className="daily-hero-viewport">
      {catalog && <button type="button" className="hero-rotation"
        aria-label={paused ? "شروع نمایش خودکار تصاویر" : "توقف نمایش خودکار تصاویر"}
        onClick={() => setPaused(!paused)}>
        <Icon name={paused ? "play" : "pause"} size={19} />
      </button>}
      <div className="daily-hero-track" ref={track} dir="rtl"
        tabIndex={catalog ? 0 : -1} role="group" aria-label="تصاویر ویترین، جابه‌جایی با کلیدهای چپ و راست"
        onKeyDown={event => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          setPaused(true);
          select((active + (event.key === "ArrowLeft" ? 1 : -1) + slideCount) % slideCount);
        }}
        onScroll={event => {
          lastInteraction.current = Date.now();
          const index = currentIndex(event.currentTarget);
          if (programmaticIndex.current === index) {
            programmaticIndex.current = null;
          } else if (index !== active) {
            programmaticIndex.current = null;
            setFadeContent(true);
          }
          setActive(index);
        }}
        onPointerDown={event => {
          programmaticIndex.current = null;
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
              <img className="daily-hero-photo" src={slide.image} alt=""
                style={{ objectPosition: slide.position }} draggable={false}
                fetchPriority={index === 0 ? "high" : "low"}
                onError={event => { event.currentTarget.hidden = true; }} />
            </div>
        ))}
      </div>
      <div className={`hero daily-hero daily-hero-overlay${fadeContent ? " is-fading" : ""}`}>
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
                {catalog ? <>
                  <div className="daily-hero-time"><span>{slide.time}</span><span className="daily-hero-rule" /><span>هر روز با ناردونه</span></div>
                  <h2>{slide.title}</h2>
                  <p>{slide.text}</p>
                  <Link className="button" to="/plp/$carouselId" params={{ carouselId }} search={{ sort: "default" }}
                    tabIndex={index === active ? 0 : -1}>
                    {slide.cta}<Icon name="left" size={20} />
                  </Link>
                </> : <>
                  <h2>سوپرمارکت ناردونه</h2>
                  <p role="status">در حال دریافت کالاها…</p>
                </>}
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
