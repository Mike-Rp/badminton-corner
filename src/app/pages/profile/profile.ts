import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  userService = inject(UserService);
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
      this.router.navigate(['/admin']);
    } else {
      this.router.navigate(['/']);
    }
  }

  async logout(): Promise<void> {
    await this.userService.logout();
    this.router.navigate(['/']);
  }

  orders = [
    { id: '#BC-00124', date: 'Apr 20, 2025', product: 'Yonex Astrox 100ZZ', status: 'Delivered', total: '$299' },
    { id: '#BC-00098', date: 'Mar 15, 2025', product: 'Victor Thruster F Claw', status: 'Shipped', total: '$249' },
    { id: '#BC-00071', date: 'Feb 02, 2025', product: 'Li-Ning N90 Gen IV', status: 'Delivered', total: '$219' },
  ];
}