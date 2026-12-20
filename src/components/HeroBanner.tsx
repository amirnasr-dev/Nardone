import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import breadImage from "../../image/hero-bread.jpg";
import fruitImage from "../../image/hero-fruit.jpg";
import dairyImage from "../../image/hero-dairy.jpg";
import pantryImage from "../../image/hero-pantry.jpg";
import { configuredCategoryCarousel } from "../catalog/carousel-products";
import type { Catalog } from "../types";
import Icon from "./Icon";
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

export default function HeroBanner({ catalog }: { catalog?: Catalog }) {
  const [active, setActive] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[active];
  const category = catalog?.categories.find(({ slug }) => slug === slide.category);
  const carouselId = category && catalog
    ? configuredCategoryCarousel(catalog, category.id)?.id ?? category.slug
    : "latest";

  function move(direction: number) {
    setActive(index => (index + direction + slides.length) % slides.length);
  }

  return (
    <section className="hero daily-hero" aria-label="ویترین ناردونه"
      style={{ backgroundColor: slide.tone }}
      onTouchStart={event => {
        const touch = event.touches[0];
        touchStart.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchEnd={event => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || !catalog) return;
        const touch = event.changedTouches[0];
        const deltaX = touch.clientX - start.x;
        const deltaY = touch.clientY - start.y;
        if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) move(deltaX > 0 ? 1 : -1);
      }}
      onTouchCancel={() => { touchStart.current = null; }}>
      <img className="daily-hero-photo" key={slide.image} src={slide.image} alt=""
        style={{ objectPosition: slide.position }} fetchPriority={active === 0 ? "high" : "auto"}
        onError={event => { event.currentTarget.hidden = true; }} />
      <div className="daily-hero-shade" style={{ backgroundColor: slide.tone }} />
      {catalog && <>
        <button className="daily-hero-arrow daily-hero-previous" type="button" aria-label="اسلاید قبلی"
          onClick={() => move(-1)}><Icon name="right" size={22} /></button>
        <button className="daily-hero-arrow daily-hero-next" type="button" aria-label="اسلاید بعدی"
          onClick={() => move(1)}><Icon name="left" size={22} /></button>
      </>}
      <div className="hero-copy daily-hero-copy" aria-live="polite">
        {catalog ? <>
          <div className="daily-hero-time"><span>{slide.time}</span><span className="daily-hero-rule" /><span>هر روز با ناردونه</span></div>
          <h1>{slide.title}</h1>
          <p>{slide.text}</p>
          <Link className="button" to="/plp/$carouselId" params={{ carouselId }} search={{ sort: "default" }}>
            {slide.cta}<Icon name="left" size={20} />
          </Link>
        </> : <>
          <h1>سوپرمارکت ناردونه</h1>
          <p role="status">در حال دریافت کالاها…</p>
        </>}
      </div>
    </section>
  );
}
