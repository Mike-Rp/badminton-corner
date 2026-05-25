import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../services/user';

export const authGuard: CanActivateFn = async (): Promise<boolean> => {
  const userService = inject(UserService);
  const router = inject(Router);

  if (!userService.isLoggedIn()) {
    await userService.init();
  }

  console.log('authGuard - isLoggedIn:', userService.isLoggedIn());
  console.log('authGuard - role:', userService.user()?.role);

  if (!userService.isLoggedIn()) {
    router.navigate(['/']);
    return false;
  }

  if (userService.user()?.role === 'admin') {
    router.navigate(['/admin/dashboard']);
    return false;
  }

  return true;
};