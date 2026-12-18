import { useState } from "react";

const images = import.meta.glob<string>("../../image/goods/*.webp", {
  eager: true, import: "default", query: "?url",
});

export default function ProductArt({ id, fallback, eager = false }: {
  id?: number | string;
  fallback?: string;
  eager?: boolean;
}) {
  const src = images[`../../image/goods/${id}.webp`];
  const [failed, setFailed] = useState("");
  return (
    <span className="art" aria-hidden="true">
      {src && failed !== src
        ? <img src={src} alt="" width="300" height="300" loading={eager ? "eager" : "lazy"}
            decoding="async" onError={() => setFailed(src)} />
        : fallback || "📦"}
    </span>
  );
}
