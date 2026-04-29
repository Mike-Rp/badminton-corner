import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Shop } from './pages/shop/shop';
import { Brands } from './pages/brands/brands';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';
import { Profile } from './pages/profile/profile';
import { Cart } from './pages/cart/cart';
import { AdminLogin } from './pages/admin/admin-login';
import { AdminDashboard } from './pages/admin/admin-dashboard';

export const routes: Routes = [
  { path: '',                component: Home },
  { path: 'shop',            component: Shop },
  { path: 'brands',          component: Brands },
  { path: 'login',           component: Login },
  { path: 'signup',          component: Signup },
  { path: 'profile',         component: Profile },
  { path: 'cart',            component: Cart },
  { path: 'admin',           component: AdminLogin },
  { path: 'admin/dashboard', component: AdminDashboard },
  { path: '**',              redirectTo: '' },
];
