import { Injectable, computed, effect, signal } from '@angular/core';
import { STORE } from '../data/store.config';
import { CATALOG } from '../data/catalog.generated';
import { Product } from '../models/product.model';

export interface CartItem { productId: string; qty: number; option?: string }
export interface CartLine { key: string; product: Product; qty: number; option?: string; subtotal: number | null }

export const MAX_QTY = 99;
export const lineKey = (id: string, option?: string) => (option ? `${id}|${option}` : id);

@Injectable({ providedIn: 'root' })
export class CartService {
  readonly items = signal<CartItem[]>(this.restore());
  readonly open = signal(false);

  readonly lines = computed<CartLine[]>(() =>
    this.items().flatMap((i) => {
      const product = CATALOG.find((p) => p.id === i.productId && p.available);
      if (!product) return [];
      return [{ key: lineKey(i.productId, i.option), product, qty: i.qty, option: i.option, subtotal: product.price === null ? null : product.price * i.qty }];
    }),
  );
  readonly count = computed(() => this.lines().reduce((n, l) => n + l.qty, 0));
  readonly total = computed(() => this.lines().reduce((s, l) => s + (l.subtotal ?? 0), 0));
  readonly hasUnpriced = computed(() => this.lines().some((l) => l.subtotal === null));
  readonly hasPriced = computed(() => this.lines().some((l) => l.subtotal !== null));

  constructor() {
    effect(() => {
      try { localStorage.setItem(STORE.cartKey, JSON.stringify(this.items())); } catch { /* sin almacenamiento */ }
    });
  }

  qtyOf(productId: string, option?: string): number {
    return this.items().find((i) => i.productId === productId && i.option === option)?.qty ?? 0;
  }

  add(productId: string, option?: string, qty = 1): void {
    this.setQty(productId, this.qtyOf(productId, option) + qty, option);
  }

  setQty(productId: string, qty: number, option?: string): void {
    const q = Math.min(MAX_QTY, Math.floor(qty));
    const rest = this.items().filter((i) => !(i.productId === productId && i.option === option));
    this.items.set(q >= 1 ? [...rest, { productId, qty: q, option }] : rest);
  }

  clear(): void { this.items.set([]); }

  private restore(): CartItem[] {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE.cartKey) ?? '[]');
      return Array.isArray(raw)
        ? raw.filter((i) => i && typeof i.productId === 'string' && Number.isInteger(i.qty) && i.qty >= 1).map((i) => ({ productId: i.productId, qty: Math.min(MAX_QTY, i.qty), option: typeof i.option === 'string' ? i.option : undefined }))
        : [];
    } catch { return []; }
  }
}
