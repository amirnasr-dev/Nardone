# Nardone

[![Build and deploy Nardone](https://github.com/amirnasr-dev/Nardone/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/amirnasr-dev/Nardone/actions/workflows/deploy.yml)

Nardone (ناردونه) is a Persian, right-to-left grocery storefront built with React, TypeScript, Vite, TanStack Router and Zustand.

[Open the storefront](https://nardone-shop.vercel.app/) · [Release notes](CHANGELOG.md) · [Architecture](DESIGN.md)

## Try the storefront

- Swipe through the home page banners or use the dots to choose a slide. Automatic rotation respects the device's reduced motion preference.
- Open the mobile menu to browse categories, offers and contact information. Use the floating search button on mobile or the header search field on desktop.
- Search for `شیر`, open the dairy listing and sort by lowest price. Adjust quantities on a product card or in the cart.
- Switch between light and dark themes. The browser saves the theme and cart locally.

**Demo checkout** validates the recipient details locally. Submitting a valid form clears the cart and returns to the home page. No order is sent and no payment is taken. Use sample details when testing.

## Run locally

Use Node.js 22.12+ or 24 and npm. Run these commands from the repository root, or from `shops/semver` in the group repository.

```powershell
npm ci
npm run dev
```

After starting the server, open the address Vite prints in the terminal. The default is `http://localhost:5173`. In Windows PowerShell, you can use `npm.cmd` in place of `npm`.

The app loads the catalog from `/api`. Vite, Nginx and Vercel proxy that path to `https://gof.zzb.cx/api/`. The default setup needs network access and uses no local secrets. To use a different catalog, set `VITE_API_URL` to its base URL before starting Vite or building the app.

## Test and preview

| Command | Purpose |
| --- | --- |
| `npm run check` | Check TypeScript types |
| `npm test` | Run the storefront regression tests |
| `npm run ci` | Run lint, type checks, tests and a production build in `dist/` |
| `npm run preview` | Serve the built app locally after a successful build |

Try `#/plp/dairy?sort=price`, `#/product/201` and `#/checkout` after the local address to check each route. If the catalog fails to load, check `/api/products.json` on the same server and use the retry button.

## Run with Docker

Start Docker and run these commands from the same storefront directory.

```powershell
docker build -t semver-shop .
docker run -d -p 8080:80 --name shop semver-shop
```

Open `http://localhost:8080` in your browser. To check the API, open `http://localhost:8080/api/products.json` and confirm that it returns the product list as JSON.

### Run a published image from GHCR

The image keeps its original `semver-shop` name on GitHub Container Registry. To run the most recently published image locally, use the following command.

```powershell
docker run --pull always -d -p 127.0.0.1:8080:80 --name nardone-ghcr ghcr.io/amirnasr-dev/semver-shop:latest
```

Open `http://localhost:8080` with port 8080 free. For a reproducible build, replace `latest` with a published version such as `1.0.0`. Stop and remove the container with `docker rm -f nardone-ghcr` when finished.

## Deployment

[GitHub Actions](.github/workflows/deploy.yml) runs the project checks on pull requests and pushes to `main`. After the checks pass, Docker smoke tests run alongside deployment. Pull requests from this repository get a Vercel preview. A push to `main` deploys production and publishes the version from `package.json` plus `latest` to GHCR.

Vercel deployment uses the repository secrets `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` and `VERCEL_TOKEN`. The publish job uses GitHub's built-in token with package write access. After a release, verify the workflow and check that products load at the live URL in [shop.json](shop.json).
