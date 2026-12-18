const paths = {
  search: "M20.5 20.5 16 16 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z",
  cart: "M2 3h2l2.4 12h12l2.5-9H5 M10 19.5a1 1 0 1 1-2 0 1 1 0 1 1 2 0 M18 19.5a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
  truck: "M5 17H2V5h13v12H9m6-9h4l3 5v4h-1m-6 0h2 M9 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M21 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  moon: "M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  menu: "M3 6h18 M3 12h18 M3 18h18",
  left: "M20 12H4m7-7-7 7 7 7",
  right: "M4 12h16m-7-7 7 7-7 7",
  up: "M12 20V4m-7 7 7-7 7 7",
  down: "m6 9 6 6 6-6",
  next: "m15 6-6 6 6 6",
  prev: "m9 6 6 6-6 6",
  plus: "M5 12h14M12 5v14",
  minus: "M5 12h14",
  remove: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",
  close: "M6 6l12 12M6 18 18 6",
  tag: "M3 4v8l9 9 9-9-9-9H4a1 1 0 0 0-1 1ZM8 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2",
  phone: "M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-4l-5-2-2 2a16 16 0 0 1-6-6l2-2-2-5Z",
  check: "m4 12 5 5L20 6",
  warning: "M12 7v6m0 3v.2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0",
};

export default function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
