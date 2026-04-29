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
  private userService = inject(UserService);

  email = '';
  password = '';
  error = false;

  onSubmit(): void {
    // Mock admin check — backend will handle real auth
    if (this.email && this.password) {
      this.userService.login({
        firstName: 'Admin',
        lastName: '',
        email: this.email,
        address: '',
        role: 'admin',
      });
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.error = true;
    }
  }
}
