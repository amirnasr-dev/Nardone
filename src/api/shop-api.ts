import { SHOP_PROFILE } from '../shop-profile';
import type { Category, Home, Offer, Product, Shop, StockData } from '../types';
import { fetchChecked, fetchList } from './client';
import { catalogUrls } from './catalog-urls';
import {
  isCategory,
  isHome,
  isOffer,
  isProduct,
  isShop,
  isStock,
} from './guards';

const base = import.meta.env.VITE_API_URL ?? '/api';
const urls = catalogUrls(base);

export const fetchProducts = (): Promise<Product[]> =>
  fetchList(urls.products, isProduct);

export const fetchOffers = (): Promise<Offer[]> =>
  fetchList(urls.offers, isOffer);

export const fetchCategories = (): Promise<Category[]> =>
  fetchList(urls.categories, isCategory);

export const fetchStock = (): Promise<StockData> =>
  fetchChecked(urls.stock, isStock);

export const fetchShop = async (): Promise<Shop> => ({
  ...(await fetchChecked(`${base}/shop.json`, isShop)),
  ...SHOP_PROFILE,
});

export const fetchHome = (): Promise<Home> =>
  fetchChecked(urls.home, isHome);
