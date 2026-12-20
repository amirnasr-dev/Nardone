import assert from "node:assert/strict";
import test from "node:test";
import { addItem, setQty, summarizeCart } from "../src/cart/cart.ts";
import { checkoutErrors } from "../src/cart/checkout.ts";
import { latestProducts } from "../src/catalog/carousel-products.ts";
import { productPrice, sortProducts } from "../src/catalog/product-price.ts";
import { filterProductsByQuery } from "../src/catalog/filter-products.ts";

const milk = {
  product: { id: 201, categoryId: 2, name: "شیر", price: 38000 },
  offer: { productId: 201, percent: 15, label: "تخفیف" },
  stock: 2,
};
const bread = { product: { id: 301, categoryId: 3, name: "نان", price: 35000 } };

test("milk does not match the pastry category, and whole category names still work", () => {
  const state = { status: "success", data: [milk, bread] };
  const categories = [{ id: 3, name: "نان و شیرینی" }];
  assert.deepEqual(filterProductsByQuery(state, "شير", categories).data, [milk]);
  assert.deepEqual(filterProductsByQuery(state, "شیرینی", categories).data, [bread]);
  assert.deepEqual(filterProductsByQuery(state, "نان و شیرینی", categories).data, [bread]);
  assert.deepEqual(filterProductsByQuery(state, "لبن", [{ id: 2, name: "لبنیات" }]).data, [milk]);
  assert.equal(filterProductsByQuery(state, "بی‌نتیجه", categories).status, "empty");
});

test("shelf price, cheapest-first order, line amounts and total use the same discount", () => {
  const products = [bread, milk];
  const lines = addItem(addItem(addItem([], 201), 201), 301);
  const summary = summarizeCart(lines, products);
  assert.equal(productPrice(milk), 32300);
  assert.equal(sortProducts(products, "price")[0], milk);
  assert.deepEqual(summary.items.map(({ subtotal }) => subtotal), [64600, 35000]);
  assert.equal(summary.total, 99600);
  assert.equal(summary.canCheckout, true);
  assert.equal(summarizeCart(setQty(lines, 201, 1), products).total, 67300);
});

test("empty, missing, sold-out and over-stock lines cannot complete demo checkout", () => {
  const lines = addItem([], 201);
  assert.equal(summarizeCart([], [milk]).canCheckout, false);
  assert.equal(summarizeCart(lines, []).canCheckout, false);
  assert.equal(summarizeCart(lines, [{ ...milk, stock: 0 }]).canCheckout, false);
  assert.equal(summarizeCart(setQty(lines, 201, 3), [milk]).canCheckout, false);
});

test("latest category results include products outside the global preview", () => {
  const newer = Array.from({ length: 10 }, (_, i) => ({ product: { ...bread.product, id: 301 + i } }));
  const products = [milk, ...newer];
  assert.deepEqual(latestProducts(products, 2), [milk]);
  assert.equal(latestProducts(products, null).length, 8);
  assert.equal(products[0], milk);
});

test("demo checkout validates local phone digits, name and address", () => {
  const values = { name: "آزمون", mobile: "۰۹۰۰۰۰۰۰۰۰۰", address: "نشانی نمونه" };
  assert.deepEqual(checkoutErrors(values), { name: "", mobile: "", address: "" });
  assert.ok(checkoutErrors({ ...values, mobile: "۱۲۳" }).mobile);
  assert.ok(checkoutErrors({ ...values, address: " " }).address);
});
