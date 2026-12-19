import { useLayoutEffect, useRef, useState } from "react";
import type { ProductLoadState } from "../types";
import CarouselLink from "./CarouselLink";
import Icon from "./Icon";
import ProductGrid from "./ProductGrid";

type ShelfProps = {
  id: string;
  title: string;
  carouselId: string;
  state: ProductLoadState;
  offers?: boolean;
};

export default function ProductShelf({ id, title, carouselId, state, offers }: ShelfProps) {
  const list = useRef<HTMLDivElement>(null);
  const [before, setBefore] = useState(false);
  const [after, setAfter] = useState(false);
  const count = state.status === "success" ? state.data.length : 0;

  useLayoutEffect(() => {
    const element = list.current;
    if (!element) return;
    function update() {
      if (!element) return;
      const offset = Math.abs(element.scrollLeft);
      setBefore(offset > 1);
      setAfter(element.clientWidth + offset < element.scrollWidth - 1);
    }
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update);
    update();
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, [count]);

  function move(direction: number) {
    const element = list.current;
    if (element) element.scrollBy({ left: direction * element.clientWidth });
  }

  return (
    <section className={offers ? "shelf offers" : "shelf"} id={id} aria-label={title} tabIndex={-1}>
      <div className="section-header">
        <h2>{offers && <Icon name="tag" size={24} />}{title}</h2>
        <CarouselLink carouselId={carouselId} title={title} />
      </div>
      <div className="shelf-track">
        <ProductGrid state={state} listRef={list} />
        {(before || after) && (
          <div className="shelf-controls">
            <button type="button" className="icon-button shelf-previous" disabled={!before} aria-label={`قبلی در ${title}`}
              onClick={() => move(1)}><Icon name="prev" /></button>
            <button type="button" className="icon-button shelf-next" disabled={!after} aria-label={`بعدی در ${title}`}
              onClick={() => move(-1)}><Icon name="next" /></button>
          </div>
        )}
      </div>
    </section>
  );
}
