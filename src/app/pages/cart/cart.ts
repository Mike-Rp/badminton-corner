import { Component, inject, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-cart',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  cartService = inject(CartService);
  userService = inject(UserService);
  private router = inject(Router);

  checked = signal(false);   // order placed state

  dec(productId: number, currentQty: number): void {
    this.cartService.updateQty(productId, currentQty - 1);
  }

  inc(productId: number, currentQty: number): void {
    this.cartService.updateQty(productId, currentQty + 1);
  }

  remove(productId: number): void {
    this.cartService.remove(productId);
  }

  placeOrder(): void {
    this.cartService.clear();
    this.checked.set(true);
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
}
