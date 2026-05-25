import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../services/user';

export const adminGuard: CanActivateFn = async (): Promise<boolean> => {
  const userService = inject(UserService);
  const router = inject(Router);

  await userService.init();

  if (!userService.isLoggedIn()) {
    router.navigate(['/admin']);
    return false;
  }

  if (userService.user()?.role !== 'admin') {
    router.navigate(['/']);
    return false;
  }

  return true;
};