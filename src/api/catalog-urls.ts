// Shared by the HTML preload hints and the validated catalog requests.
export function catalogUrls(base = "/api") {
  return {
    products: `${base}/products.json`,
    offers: `${base}/offers.json`,
    stock: `${base}/stock.json`,
    categories: `${base}/categories.json`,
    home: `${base}/home.json`,
  };
}
