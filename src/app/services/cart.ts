import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../models/product.model';
import { supabaseClient } from '../../supabaseClient';

export interface CartItem {
  product: Product;
  qty: number;
}

const CART_KEY = 'badminton_cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private _items = new BehaviorSubject<CartItem[]>(this.loadFromStorage());

  items$ = this._items.asObservable();

  cartError: string | null = null;
  cartSuccess: string | null = null;
  isAdding = false;

  count$ = this._items.pipe(
    map(items => items.reduce((sum, i) => sum + i.qty, 0))
  );

  async add(product: Product, quantity: number = 1): Promise<boolean> {
    this.cartError = null;
    this.cartSuccess = null;
    this.isAdding = true;

    const { data: { user } } = await supabaseClient.auth.getUser();

    if (!user) {
      this.cartError = 'Please log in to add items to your cart.';
      this.isAdding = false;
      return false;
    }

    const { data, error } = await supabaseClient.rpc('save_to_cart', {
      p_customer_id: user.id,
      p_product_id: product.id,
      p_quantity: quantity,
    });

    this.isAdding = false;

    if (error) {
      this.cartError = 'Something went wrong. Please try again.';
      return false;
    }

    const result = typeof data === 'string' ? JSON.parse(data) : data;

    if (!result.success) {
      const available = result.available ?? 0;
      this.cartError = available <= 0
        ? `Exceeded the quantity — this item is out of stock.`
        : `Exceeded the quantity — only ${available} left in stock.`;
      return false;
    }

    // Update localStorage
    const items = this._items.value;
    const existing = items.find(i => i.product.id === product.id);
    if (existing) {
      existing.qty += quantity;
      this.update([...items]);
    } else {
      this.update([...items, { product, qty: quantity }]);
    }

    this.cartSuccess = 'Added to cart!';
    setTimeout(() => this.cartSuccess = null, 3000);
    return true;
  }

  async placeOrder(): Promise<{ success: boolean; message: string }> {
    const { data: { user } } = await supabaseClient.auth.getUser();

    if (!user) {
      return { success: false, message: 'Please log in to place an order.' };
    }

    const { data, error } = await supabaseClient.rpc('place_order', {
      p_customer_id: user.id,
    });

    if (error) {
      return { success: false, message: 'Something went wrong. Please try again.' };
    }

    const result = typeof data === 'string' ? JSON.parse(data) : data;

    if (result.success) {
      this.clear(); // Clear localStorage cart
    }

    return result;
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