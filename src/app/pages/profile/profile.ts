import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user';
import { OrderService } from '../../services/order';

@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  userService = inject(UserService);
  orderService = inject(OrderService);
  private router = inject(Router);

  editing = signal(false);

  editFirst = '';
  editLast = '';
  editEmail = '';
  editAddress = '';

  startEdit(): void {
    const u = this.userService.user();
    this.editFirst   = u?.firstName ?? '';
    this.editLast    = u?.lastName  ?? '';
    this.editEmail   = u?.email     ?? '';
    this.editAddress = u?.address   ?? '';
    this.editing.set(true);
  }

  saveEdit(): void {
    this.userService.user.set({
      firstName: this.editFirst,
      lastName:  this.editLast,
      email:     this.editEmail,
      address:   this.editAddress,
      role:      'customer',
    });
    this.editing.set(false);
  }

  goBack(): void {
    const role = this.userService.user()?.role;
    if (role === 'admin') {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.router.navigate(['/shop']);
    }
  }

  fmt(n: number): string {
    return '₱' + n.toLocaleString('en-PH');
  }

  async logout(): Promise<void> {
    await this.userService.logout();
    this.router.navigate(['/']);
  }
  markReceived(orderId: string): void {
  this.orderService.markAsReceived(orderId);
}
}