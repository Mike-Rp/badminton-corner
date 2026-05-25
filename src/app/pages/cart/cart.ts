import { Component, inject, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService, CartItem } from '../../services/cart';
import { UserService } from '../../services/user';
import { OrderService } from '../../services/order';

@Component({
  selector: 'app-cart',
  imports: [AsyncPipe, RouterLink, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  cartService = inject(CartService);
  userService = inject(UserService);
  orderService = inject(OrderService);
  private router = inject(Router);

  checked = signal(false);
  paymentMethod = signal<'cash' | 'gcash'>('cash');
  gcashStep = signal<'none' | 'qr' | 'processing' | 'done'>('none');
  checkedAmount = signal(0);

  itemErrors: Record<number, string> = {};
  orderError = '';

  private snapshotItems: CartItem[] = [];

  editingAddress = signal(false);
newAddress = '';

startEditAddress(): void {
  this.newAddress = this.userService.user()?.address ?? '';
  this.editingAddress.set(true);
}

saveAddress(): void {
  const user = this.userService.user();
  if (user) {
    this.userService.user.set({ ...user, address: this.newAddress });
  }
  this.editingAddress.set(false);
}

cancelEditAddress(): void {
  this.editingAddress.set(false);
}

  dec(productId: number, currentQty: number): void {
    this.itemErrors[productId] = '';
    this.cartService.updateQty(productId, currentQty - 1);
  }

  async inc(productId: number, currentQty: number): Promise<void> {
    this.itemErrors[productId] = '';

    const items = await new Promise<any[]>(resolve => {
      this.cartService.items$.subscribe(i => resolve(i)).unsubscribe();
    });
    const cartItem = items.find(i => i.product.id === productId);
    if (!cartItem) return;

    const success = await this.cartService.add(cartItem.product, 1);

    if (!success) {
      this.itemErrors[productId] = this.cartService.cartError ?? '';
      setTimeout(() => this.itemErrors[productId] = '', 3000);
    }
  }

  remove(productId: number): void {
    this.cartService.remove(productId);
  }

  async placeOrder(): Promise<void> {
    this.orderError = '';
    this.checkedAmount.set(this.total);
    this.snapshotItems = [...this.cartService['_items'].value];

    const result = await this.cartService.placeOrder();

    if (!result.success) {
      this.orderError = result.message;
      return;
    }

    if (this.paymentMethod() === 'gcash') {
      this.gcashStep.set('qr');
    } else {
      this.orderService.saveOrder(
        this.snapshotItems,
        this.cartService.subtotal,
        this.shipping,
        this.total,
        'cash'
      );
      this.cartService.clear();
      this.checked.set(true);
    }
  }

  confirmGcashPayment(): void {
    this.gcashStep.set('processing');
    setTimeout(() => {
      this.gcashStep.set('done');
      setTimeout(() => {
        this.orderService.saveOrder(
          this.snapshotItems,
          this.checkedAmount() - this.shipping,
          this.shipping,
          this.checkedAmount(),
          'gcash'
        );
        this.cartService.clear();
        this.gcashStep.set('none');
        this.checked.set(true);
      }, 1800);
    }, 2000);
  }

  cancelGcash(): void {
    this.gcashStep.set('none');
  }

  continueShopping(): void {
    this.router.navigate(['/shop']);
  }

  get shipping(): number {
    return this.cartService.subtotal > 0 ? 150 : 0;
  }

  get total(): number {
    return this.cartService.subtotal + this.shipping;
  }

  fmt(n: number): string {
    return '₱' + n.toLocaleString('en-PH');
  }

  onImgError(event: Event): void {
    (event.target as HTMLImageElement).style.display = 'none';
  }

  viewOrders(): void {
  this.router.navigate(['/profile']);
}
}