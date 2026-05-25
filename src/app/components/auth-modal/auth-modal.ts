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
  isLoading = false;

  async onLogin(): Promise<void> {
    if (!this.loginEmail || !this.loginPassword) {
      this.userService.errorMessage.set('Please fill in all fields.');
      return;
    }

    this.isLoading = true;
    const success = await this.userService.login(this.loginEmail, this.loginPassword);
    this.isLoading = false;

    if (success) {
      this.auth.close();
      this.router.navigate(['/shop']);
    }
  }

  async onSignup(): Promise<void> {
    if (!this.firstName || !this.lastName || !this.email || !this.password || !this.address) {
      this.userService.errorMessage.set('Please fill in all fields.');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.userService.errorMessage.set('Passwords do not match.');
      return;
    }

    if (this.password.length < 6) {
      this.userService.errorMessage.set('Password must be at least 6 characters.');
      return;
    }

    this.isLoading = true;
    const success = await this.userService.signup(
      this.firstName,
      this.lastName,
      this.email,
      this.password,
      this.address
    );
    this.isLoading = false;

    if (success) {
      this.auth.close();
      this.router.navigate(['/shop']);
    }
  }

  onBackdropClick(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('am-backdrop')) {
      this.auth.close();
    }
  }
}