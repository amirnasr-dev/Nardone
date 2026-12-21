# Nardone Changelog

## [1.0.5] - 2026-12-21

Improve storefront loading performance and image delivery.

### Changed

- Serve responsive WebP hero photographs, prioritize the first slide, and defer subsequent images until the first is ready.
- Compress the IranYekanX variable font to WOFF2 while preserving its weight range.
- Show the branded loader from the initial HTML and fade it independently of catalog loading.
- Start the five catalog requests earlier and fetch store details separately.
- Display the hero copy while catalog data is pending and provide a separate retry for unavailable store details.
- Update the production storefront link to nardone-shop.vercel.app.

## [1.0.4] - 2026-12-20

Refine the storefront layout, navigation and shopping experience.

### Added

- Added a four-slide storefront hero with swipe gestures, keyboard controls, slide indicators and automatic rotation every six seconds. Reduced motion disables automatic rotation.
- Added a two-column mobile menu, a floating search button and a search panel with keyboard navigation.
- Added quantity controls to product cards, search results, product details and the demo checkout summary.
- Added regression tests for Persian search, discounted totals, stock limits, category filtering and checkout validation.

### Changed

- Updated the loading screen, typography, light and dark themes, product images and Phosphor icons.
- Made product cards more compact on mobile and moved desktop shelf controls outside the cards.
- Aligned promotional banner placement across screen sizes and linked each banner to its full product listing.
- Updated the deployment workflow for the renamed Nardone repository while retaining the existing container image name.

### Fixed

- Searching for `شیر` no longer pulls in the whole bakery category through a partial match on `شیرینی`.
- Fixed horizontal overflow in narrow listings with enlarged text and restored keyboard focus after cart item removal.
- Blocked demo checkout when a saved cart contains missing, unavailable or over-stock items.

## [1.0.3] - 2026-11-27

Restored Persian digits in Nardone prices after the rollback drill.

### Fixed

- Reverted the temporary price formatting change and restored the fa-IR locale.

## [1.0.2] - 2026-11-27

Introduced a temporary price display regression for the Week 7 rollback drill.

### Changed

- Displayed prices use Latin digits during the drill. Numeric price values and cart totals follow the existing calculations.

## [1.0.1] - 2026-11-27

Improved Nardone's mobile layout, promotional cards, and readability.

### Added

- Added original breakfast and fresh-bread photos to the corresponding promotional cards.

### Changed

- Made the mobile header more compact across the storefront and checkout, and moved the cart count onto the cart icon at all widths.
- Reworked the layout of the homepage banner, categories, and product cards for smaller screens.
- Positioned the promotional cards together on desktop and in separate sections on mobile. Matched their hover styling to the product cards.
- Made Vazirmatn the default typeface, retained IranYekan for promotional titles, and removed link underlines.

## [1.0.0] - 2026-11-27

Initial release of Nardone with a product catalog, a shopping cart, and automated deployment.

### Added

- Added category and product listing pages, a product details page, catalog search, and a local checkout form.
- The shopping cart and the selected light or dark theme persist in the browser after the page is closed.
- Added support for running the storefront with Docker and deploying it to Vercel through GitHub Actions.

### Changed

- Split the storefront interface into React components written in TypeScript and centralized catalog loading.
- The deployment workflow runs automated code checks, builds the project, tests the running Docker container, and provides a separate preview deployment.

### Fixed

- The Docker test waits for Nginx to be ready so a connection reset during container startup does not end the test prematurely.
