import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../models/product.model';

export interface CartItem {
  product: Product;
  qty: number;
}

const CART_KEY = 'badminton_cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private _items = new BehaviorSubject<CartItem[]>(this.loadFromStorage());

  items$ = this._items.asObservable();

  /** Total number of individual units in cart */
  count$ = this._items.pipe(
    map(items => items.reduce((sum, i) => sum + i.qty, 0))
  );

  add(product: Product): void {
    const items = this._items.value;
    const existing = items.find(i => i.product.id === product.id);
    if (existing) {
      existing.qty++;
      this.update([...items]);
    } else {
      this.update([...items, { product, qty: 1 }]);
    }
  }

  remove(productId: number): void {
    this.update(this._items.value.filter(i => i.product.id !== productId));
  }

  updateQty(productId: number, qty: number): void {
    if (qty <= 0) { this.remove(productId); return; }
    this.update(
      this._items.value.map(i => i.product.id === productId ? { ...i, qty } : i)
    );
  }

  clear(): void {
    this.update([]);
  }

  get subtotal(): number {
    return this._items.value.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  }

  get itemCount(): number {
    return this._items.value.reduce((sum, i) => sum + i.qty, 0);
  }

  private update(items: CartItem[]): void {
    this._items.next(items);
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }

  private loadFromStorage(): CartItem[] {
    try {
      const stored = localStorage.getItem(CART_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }
}