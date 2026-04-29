import { Injectable, signal } from '@angular/core';

export interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  role: 'customer' | 'admin';
}

@Injectable({ providedIn: 'root' })
export class UserService {
  isLoggedIn = signal(false);
  user = signal<UserInfo | null>(null);

  login(info: UserInfo): void {
    this.user.set(info);
    this.isLoggedIn.set(true);
  }

  logout(): void {
    this.user.set(null);
    this.isLoggedIn.set(false);
  }
}
