import { Component, inject, HostListener } from '@angular/core';
import { AsyncPipe, NgIf, NgFor } from '@angular/common';
import { ModalService } from '../../services/modal';
import { CartService } from '../../services/cart';
import { UserService } from '../../services/user';
import { AuthModalService } from '../../services/auth-modal';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-quick-view-modal',
  imports: [AsyncPipe, NgIf, NgFor],
  templateUrl: './quick-view-modal.html',
  styleUrl: './quick-view-modal.css'
})
export class QuickViewModal {
  modal     = inject(ModalService);
  cart      = inject(CartService);
  userSvc   = inject(UserService);
  authModal = inject(AuthModalService);

  addedText = 'Add to Cart';
  adding = false;

  onAdd(product: Product): void {
    if (!this.userSvc.isLoggedIn()) {
      this.modal.close();
      this.authModal.openSignup();
      return;
    }
    this.cart.add(product);
    this.addedText = '✓ Added!';
    this.adding = true;
    setTimeout(() => { this.addedText = 'Add to Cart'; this.adding = false; }, 1500);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.modal.close();
  }
}
