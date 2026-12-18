import type { CartLine, Product, ProductView } from '../types.ts';
import { productPrice } from '../catalog/product-price.ts';

export function addItem(lines: readonly CartLine[], productId: number): CartLine[] {
  const exists = lines.some((l) => l.productId === productId);
  if (!exists) return [...lines, { productId, qty: 1 }];
  return lines.map((l) =>
    l.productId === productId ? { ...l, qty: l.qty + 1 } : l,
  );
}

export function setQty(
  lines: readonly CartLine[],
  productId: number,
  qty: number,
): CartLine[] {
  if (qty <= 0) return removeItem(lines, productId);
  return lines.map((l) => (l.productId === productId ? { ...l, qty } : l));
}

export function removeItem(lines: readonly CartLine[], productId: number): CartLine[] {
  return lines.filter((l) => l.productId !== productId);
}

export function totalPrice(
  lines: readonly CartLine[],
  products: readonly Product[],
): number {
  return lines.reduce((sum, l) => {
    const p = products.find((x) => x.id === l.productId);
    return p ? sum + p.price * l.qty : sum;
  }, 0);
}

export function countCartItems(lines: readonly CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.qty, 0);
}

export function summarizeCart(lines: readonly CartLine[], catalog: readonly ProductView[]) {
  const byId = new Map(catalog.map((item) => [item.product.id, item]));
  const items = lines.map((line) => {
    const item = byId.get(line.productId);
    const subtotal = item ? productPrice(item) * line.qty : 0;
    return { ...line, item, subtotal };
  });
  return {
    items,
    total: items.reduce((sum, { subtotal }) => sum + subtotal, 0),
    canCheckout: items.length > 0 && items.every(({ item, qty }) =>
      item && (item.stock === undefined || qty <= item.stock)),
  };
}
