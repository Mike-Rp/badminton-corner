import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { QuickViewModal } from './components/quick-view-modal/quick-view-modal';
import { AuthModal } from './components/auth-modal/auth-modal';
import { UserService } from './services/user';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, Navbar, Footer, QuickViewModal, AuthModal],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  isAdminRoute = signal(false);

  constructor(private router: Router, private userService: UserService) {
    this.isAdminRoute.set(window.location.pathname.startsWith('/admin'));

    this.router.events.subscribe(e => {
      if (e instanceof NavigationEnd) {
        this.isAdminRoute.set(e.url.startsWith('/admin'));
      }
    });
  }

  ngOnInit() {
    this.userService.init();
  }
}