import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { QuickViewModal } from './components/quick-view-modal/quick-view-modal';
import { AuthModal } from './components/auth-modal/auth-modal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, QuickViewModal, AuthModal],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
