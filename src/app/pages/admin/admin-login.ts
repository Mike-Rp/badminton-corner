import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-admin-login',
  imports: [FormsModule],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.css',
})
export class AdminLogin {
  private router = inject(Router);
  userService = inject(UserService);

  email = '';
  password = '';
  isLoading = false;

  async onSubmit(): Promise<void> {
    if (!this.email || !this.password) {
      this.userService.errorMessage.set('Please fill in all fields.');
      return;
    }

    this.isLoading = true;
    const success = await this.userService.login(this.email, this.password);
    this.isLoading = false;

    if (success) {
      // Block non-admins from accessing admin page
      if (this.userService.user()?.role !== 'admin') {
        this.userService.errorMessage.set('Access denied. Admins only.');
        await this.userService.logout();
        return;
      }
      this.router.navigate(['/admin/dashboard']);
    }
  }
}