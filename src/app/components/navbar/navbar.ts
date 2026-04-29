import { Component, inject, HostListener, ElementRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { AuthModalService } from '../../services/auth-modal';
import { UserService } from '../../services/user';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  auth = inject(AuthModalService);
  userService = inject(UserService);
  cart = inject(CartService);
  private el = inject(ElementRef);

  @HostListener('window:scroll')
  onScroll(): void {
    const navbar = this.el.nativeElement.querySelector('.navbar') as HTMLElement;
    if (!navbar) return;
    navbar.style.background = window.scrollY > 40
      ? 'rgba(13,13,13,0.98)'
      : 'rgba(13,13,13,0.55)';
  }
}
