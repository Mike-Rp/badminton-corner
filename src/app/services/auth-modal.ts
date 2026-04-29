import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthModalService {
  mode = signal<'login' | 'signup' | null>(null);

  openLogin()  { this.mode.set('login');  }
  openSignup() { this.mode.set('signup'); }
  close()      { this.mode.set(null);     }
  switchTo(m: 'login' | 'signup') { this.mode.set(m); }
}
