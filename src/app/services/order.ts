import { Injectable, signal } from '@angular/core';
import { Order, OrderItem } from '../models/order.model';
import { CartItem } from './cart';

const ORDERS_KEY = 'badminton_orders';

@Injectable({ providedIn: 'root' })
export class OrderService {
  orders = signal<Order[]>(this.loadFromStorage());

  saveOrder(
    items: CartItem[],
    subtotal: number,
    shipping: number,
    total: number,
    paymentMethod: 'cash' | 'gcash'
  ): void {
    const orderItems: OrderItem[] = items.map(i => ({
      productId: i.product.id!,
      name: i.product.displayName ?? i.product.name,
      brand: i.product.displayBrand ?? i.product.brand,
      image_url: i.product.image_url ?? i.product.img ?? '',
      price: i.product.price,
      qty: i.qty,
    }));

    const order: Order = {
      id: 'BC-' + Date.now(),
      date: new Date().toLocaleDateString('en-PH', {
        year: 'numeric', month: 'short', day: 'numeric'
      }),
      paymentMethod,
      items: orderItems,
      subtotal,
      shipping,
      total,
      status: 'Pending',
    };

    const updated = [order, ...this.orders()];
    this.orders.set(updated);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
  }

  private loadFromStorage(): Order[] {
    try {
      const stored = localStorage.getItem(ORDERS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }
  updateStatus(orderId: string, status: 'Pending' | 'Shipped' | 'Delivered'): void {
  const updated = this.orders().map(o =>
    o.id === orderId ? { ...o, status } : o
  );
  this.orders.set(updated);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
}
markAsReceived(orderId: string): void {
  const updated = this.orders().map(o =>
    o.id === orderId ? { ...o, status: 'Received' as const } : o
  );
  this.orders.set(updated);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
}
}