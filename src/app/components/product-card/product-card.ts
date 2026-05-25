import { Component, Input, inject, signal } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { Product } from '../../models/product.model';
import { ModalService } from '../../services/modal';
import { CartService } from '../../services/cart';
import { UserService } from '../../services/user';
import { AuthModalService } from '../../services/auth-modal';

@Component({
  selector: 'app-product-card',
  imports: [NgIf, NgFor],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {
  @Input() product!: Product;
  @Input() cardClass = 'product-card';

  modal     = inject(ModalService);
  cart      = inject(CartService);
  userSvc   = inject(UserService);
  authModal = inject(AuthModalService);

  addedText = 'Add to Cart';
  errorText = '';
  flipped = signal(false);

  flip()   { this.flipped.set(true);  }
  unflip() { this.flipped.set(false); }

  async addToCart(e: Event): Promise<void> {
    e.stopPropagation();
    if (!this.userSvc.isLoggedIn()) {
      this.authModal.openSignup();
      return;
    }

    this.errorText = '';
    const success = await this.cart.add(this.product, 1);

    if (success) {
      this.addedText = '✓ Added!';
      setTimeout(() => this.addedText = 'Add to Cart', 1500);
    } else {
      this.errorText = this.cart.cartError ?? '';
      setTimeout(() => this.errorText = '', 3000);
    }
  }
}