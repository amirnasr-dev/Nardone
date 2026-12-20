import { useEffect, useRef } from "react";
import { useLocation } from "@tanstack/react-router";
import Icon from "./Icon";
import SearchBox from "./SearchBox";

export default function MobileSearch() {
  const dialog = useRef<HTMLDialogElement>(null);
  const path = useLocation({ select: (location) => location.pathname });

  function close() {
    dialog.current?.close();
  }

  useEffect(() => { dialog.current?.close(); }, [path]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 760px)");
    function resize() {
      if (!media.matches) dialog.current?.close();
    }
    media.addEventListener("change", resize);
    return () => media.removeEventListener("change", resize);
  }, []);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const update = () => {
      const panel = dialog.current;
      if (!panel) return;
      panel.style.setProperty("--search-viewport-height", `${viewport.height}px`);
      panel.style.setProperty("--search-keyboard-offset", `${Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)}px`);
    };
    update();
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    return () => {
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
    };
  }, []);

  function open() {
    const panel = dialog.current;
    if (!panel) return;
    panel.showModal();
    panel.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
  }

  return (
    <>
      <button className="mobile-search-launch" type="button" aria-label="جست‌وجوی کالاها"
        aria-haspopup="dialog" aria-controls="mobile-search-panel" onClick={open}>
        <Icon name="search" size={24} />
      </button>
      <dialog className="mobile-search-panel" id="mobile-search-panel" ref={dialog}
        aria-labelledby="mobile-search-title" onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            close();
          }
        }} onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}>
        <div className="mobile-search-content">
          <div className="section-header">
            <h2 id="mobile-search-title">جست‌وجوی کالا</h2>
            <button type="button" className="icon-button" aria-label="بستن جست‌وجو" onClick={close}>
              <Icon name="close" size={24} />
            </button>
          </div>
          <SearchBox mobile onSelect={close} />
        </div>
      </dialog>
    </>
  );
}
