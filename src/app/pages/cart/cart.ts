import { Component, inject, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-cart',
  imports: [AsyncPipe, RouterLink, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  cartService = inject(CartService);
  userService = inject(UserService);
  private router = inject(Router);

  checked = signal(false);
  paymentMethod = signal<'cash' | 'gcash'>('cash');
  gcashStep = signal<'none' | 'qr' | 'processing' | 'done'>('none');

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
    if (this.paymentMethod() === 'gcash') {
      this.gcashStep.set('qr');
    } else {
      this.cartService.clear();
      this.checked.set(true);
    }
  }

  confirmGcashPayment(): void {
    this.gcashStep.set('processing');
    setTimeout(() => {
      this.gcashStep.set('done');
      setTimeout(() => {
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
}