# Nardone Grocery Storefront — Design Notes

## Routes

| Address | Page | Data source |
|---|---|---|
| `/` (`#/`) | `HomePage` | `useCatalog()` supplies categories, product views, and home configuration. `HomeCategoryContext` supplies the selected category for the latest-products filter. |
| `/plp/$carouselId` (e.g. `#/plp/dairy?sort=price`) | `PlpPage` | `useParams` reads the ID, and `useSearch` reads the validated sort. From `useCatalog()`, `findCarousel` resolves the heading and `carouselProducts` selects the full list. |
| `/product/$productId` (e.g. `#/product/201`) | `ProductPage` | `useParams` supplies the ID string; the page converts it with `Number` and finds the matching product view in `useCatalog()`. |
| `/checkout` | `CheckoutPage` | Controlled form values are local to the page. Successful validation calls the cart store's `clear` action and replaces the current history entry with home. |
| Any unmatched path | `NotFound` | The root route's `notFoundComponent`; the page itself does not need catalog data. An unknown carousel ID on a matched PLP route is handled by `PlpPage` instead. |

`src/App.tsx` defines and registers the TanStack Router tree with `createHashHistory()` and scroll restoration. Keeping the route definitions together makes paths and parameters available to typed links and hooks. `Layout` shares the loaded catalog between the header, footer, and routed pages, then renders the active page through `Outlet`.

## Zustand stores

| Store | Defined in | State and actions | Who updates it | Persistence |
|---|---|---|---|---|
| Theme | `src/hooks/useThemeStore.ts` | `theme` is `light` or `dark` (defaults to light). | `ThemeToggle` calls `toggle()`. The subscription in `main.tsx` sets `data-theme` on the document root. | Zustand `persist` uses `localStorage` with the key `semver-theme`. |
| Cart | `src/hooks/useCartStore.ts` | `lines`, `add`, `decrease`, `remove`, `clear` | `AddToCartButton` and `CartSummary` adjust quantities. A valid demo checkout clears the cart. | `src/storage/cart-storage.ts` loads and saves the `cart` key. |
| Feedback | `src/utils/notify.ts` | `message`, `sequence` | `notify` publishes a message. `Notice` announces and dismisses it. | In memory only. |

The header derives the cart count. Both the dialog and checkout use `summarizeCart` with the same discounted unit price as the shelf. Missing or unavailable items stay visible for correction. The available stock bounds quantity controls when supplied. No shipping or payment calculation runs during demo checkout.

Product cards use `memo`. Each add button subscribes to the quantity for its product ID so all visible copies of that item stay in sync.

## Component trees

All routes share this frame:

```text
index.html → src/main.tsx → StrictMode → App → RouterProvider
└── Layout → CatalogContext
    └── StorefrontLayout
        ├── Header
        │   ├── SearchBox → Inline results with product links and quantity feedback
        │   ├── ThemeToggle
        │   ├── CartPanel → CartSummary → Checkout link
        │   └── CategoryNav
        ├── main → HomeCategoryContext → Outlet → Active page
        ├── Footer
        ├── MobileSearch → SearchBox in a dialog
        └── Notice
```

### Home (`/`)

```text
Outlet → HomePage
├── Loading, LoadError, or empty state with Retry
├── HeroBanner → Scrollable photos, overlaid copy and slide selectors
├── CategoryList
└── ProductCollections
    ├── HomeCarousels (offers)
    ├── LatestProducts (filter by category before limiting the preview)
    ├── CategoryShelves
    ├── HomeCarousels (other)
    └── PromoBanners

ProductShelf → CarouselLink, scroll controls, ProductGrid
```

### Product listing (`/plp/$carouselId`)

```text
Outlet → PlpPage
├── Home link
└── Listing states
    ├── ProductGrid (loading)
    ├── Error message + Retry button (error)
    ├── Listing-not-found heading (unknown carousel ID)
    └── Carousel heading + product count + sort links + ProductGrid (known carousel)
```

Both pages use the same `ProductGrid`, which renders `ProductCard` for each item on success or the appropriate status message otherwise. Each card links its title to the product page and uses `AddToCartButton`. The PLP lists all matching products rather than applying the home carousel's preview limit.

### Product (`/product/$productId`)

```text
Outlet → ProductPage
├── Home link
└── Product states
    ├── Loading status, error + Retry, or product-not-found message
    └── ProductArt + category + unit + stock + Price + AddToCartButton + related ProductShelf
```

### Checkout (`/checkout`)

```text
Outlet → CheckoutPage
├── Home link
└── Controlled form
    ├── Name, mobile, and address fields with labels and inline errors
    └── CartSummary → Editable quantities and a submit button when all cart lines are valid
```

### Unmatched path

```text
Outlet → NotFound
├── Page-not-found heading
└── Home link
```

## State ownership

| State or value | Owner | Updated by | Storage or reason it is derived |
|---|---|---|---|
| Cart dialog | `Header` and `CartPanel` | Native `showModal()` and `close()` | The browser manages modal focus and Escape. |
| `categoryId` | `StorefrontLayout` | Category navigation callback | React state in memory; drives active-category selection and reaches the `LatestProducts` filter through `HomeCategoryContext` and `HomePage`. |
| `query` | `SearchBox` | `SearchBox` change callback | React state in memory; the controlled input value used to derive search results. |
| `sort` | PLP route search | Default and cheapest-first links | Stored in the hash URL; missing or invalid values resolve to the default order. |
| Form values and `submitted` | `CheckoutPage` | Input changes and submit handler | React state in memory; validation messages are derived during render and shown only after the first submit. |
| `attempt` | `useLoadCatalog` | Retry handler | React state in memory; changing the counter reruns the loading effect. |
| Catalog load state | `useLoadCatalog` | API loading effect and Retry handler | `LoadState<Catalog>` represents `loading`, `success`, `empty`, or `error`. An empty catalog retains shop details and presents one retry action. |
| `categories` | `StorefrontLayout` | Read from the catalog or defaults to an empty list | Derived during render; it mirrors the loaded catalog. |
| Results | `SearchBox` | Filtered from the product load state, `query`, and `categories` | Derived during render; this keeps search results synchronized with the current query and catalog. |

## Data flow and effects

- The initial HTML displays the brand logo while the application downloads. Once `Layout` mounts, the intro fades independently of the catalog. Only the home route preloads a hero image, choosing the mobile or desktop asset for the current viewport.
- Production HTML preloads the five catalog URLs from `src/api/catalog-urls.ts`. `useLoadCatalog` loads products, offers, stock, categories and home configuration together through `src/api/shop-api.ts`. The layout provides the result through `CatalogContext` and `useCatalog()` reads it without starting another request.
- The header and footer use shop information fetched independently. If it fails, the announcement bar offers a separate retry and the product list remains usable.
- Network access is kept in `src/api/client.ts`. API guards validate responses; malformed list entries are discarded with a warning, while an invalid response or failed request produces the error state.
- The loading effect depends on `[attempt]`. Its cleanup sets an `ignore` flag so a completed request from a cleaned-up effect cannot update the page.
- The Retry button calls the shared `retry` action, which switches the state to `loading` and increments `attempt`, starting the requests again.
- `carouselProducts` in `src/catalog/carousel-products.ts` resolves a configured carousel, the `latest` ID, or a category slug. It selects the corresponding products and returns `null` for an unknown ID.
- `sortProducts` in `src/catalog/product-price.ts` keeps the existing order by default and sorts a copy by the displayed price when requested. Cards and product details share the same discount calculation.
- `SearchBox` owns its controlled input. `filterProductsByQuery` derives results from the catalog without mutating it. It searches product names, units, category names, and tags, and normalizes Persian character variants, diacritics, and half-spaces.
- Matching results and loading, empty, or error feedback appear in a popup aligned below the search input. The popup sits next to the input in the tab order and inherits the selected theme. Escape, outside clicks, and moving focus outside close it.
- Cart changes go through the pure functions in `src/cart/cart.ts` inside `src/hooks/useCartStore.ts`; its subscription persists updates through `src/storage/cart-storage.ts`.
- Store consumers select only the state or action they need. Cart data and actions are not passed from `App` through intermediate components.
- Offers use the API percentages and labels. The API supplies no sale deadline, so there is no countdown.

## Source layout

```text
src/
  main.tsx                  React entry point and existing stylesheet import
  App.tsx                   Typed route tree and router provider
  hooks/                    Catalog loading hook and Zustand stores for theme and cart state
  types.ts                  Shared data types and LoadState
  api/                      HTTP client, endpoints, response guards, product views
  catalog/                  Product-state helpers, carousel selection, and search filtering
  cart/                     Cart operations
  storage/                  Cart localStorage read/write
  components/               Shared layout, navigation, cart, products, and sections
  components/pages/         Home, listing, product, checkout, and not-found pages
  utils/                    Formatting and notifications
```

`src/api/client.ts` is the only source module that calls `fetch`; `src/storage/cart-storage.ts` owns cart `localStorage` access. Cart consumers select their needed state and actions from Zustand; other page data and handlers continue through props. Product lists use stable product or category identifiers for React keys.

## Historical profiler evidence (before quantity indicators)

With **Record why each component rendered while profiling** enabled, adding one product from `#/plp/dairy` produced one commit. The Profiler attributed the update to `Header` and `CartPanel`: the cart quantity and lines changed. The ranked chart includes header descendants but no `PlpPage`, `ProductGrid`, or `ProductCard`. The store's `add` action stays stable, so the add buttons do not re-render from that subscription either.

The bonus recording used React DevTools Inline in an isolated local preview. The temporary inspector skipped unsupported fibers and tolerated missing hook stack frames.

## Scope and current limitations

- Search runs in the browser over the catalog returned by the API.
- The cart is stored locally. Checkout validates locally, clears the cart, and returns home; it does not submit an order or take payment.
- `style.css` defines theme tokens, responsive layout and focus treatment. `HeroBanner.css` controls slide layout and reduced motion. `Icon.tsx` uses regular-weight Phosphor icons. The Vazirmatn font uses WOFF2 with its license in `public/Vazirmatn-OFL.txt`.
- `ProductArt` maps stable product IDs to `image/goods/<id>.webp` and falls back to the catalog emoji or a parcel when an image is unavailable. Recheck the mapping if the supplier reuses IDs.
- `npm test` runs the storefront regression tests with Node's native TypeScript support (Node 22.6+).
