import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthModalService } from '../../services/auth-modal';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-auth-modal',
  imports: [FormsModule],
  templateUrl: './auth-modal.html',
  styleUrl: './auth-modal.css',
})
export class AuthModal {
  auth = inject(AuthModalService);
  userService = inject(UserService);
  private router = inject(Router);

  // Login fields
  loginEmail = '';
  loginPassword = '';

  // Signup fields
  firstName = '';
  lastName = '';
  email = '';
  password = '';
  confirmPassword = '';
  address = '';
  showPassword = false;

  onLogin(): void {
    this.userService.login({
      firstName: this.loginEmail.split('@')[0],
      lastName: '',
      email: this.loginEmail,
      address: '',
      role: 'customer',
    });
    this.auth.close();
    this.router.navigate(['/shop']);
  }

  onSignup(): void {
    this.userService.login({
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      address: this.address,
      role: 'customer',
    });
    this.auth.close();
    this.router.navigate(['/shop']);
  }

  onBackdropClick(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('am-backdrop')) {
      this.auth.close();
    }
  }
}
