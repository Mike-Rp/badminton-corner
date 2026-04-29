import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-admin-dashboard',
  imports: [],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard {
  private router = inject(Router);
  userService = inject(UserService);
  private productService = inject(ProductService);

  activeTab = signal<'products' | 'orders' | 'analytics'>('products');

  products = this.productService.getAll();

  orders = [
    { id: '#BC-00124', customer: 'Marina Chen',   product: 'Astrox 100ZZ',     status: 'Delivered', total: '$299', date: 'Apr 20' },
    { id: '#BC-00125', customer: 'James Yap',      product: 'Nanoflare 1000Z',  status: 'Shipped',   total: '$279', date: 'Apr 22' },
    { id: '#BC-00126', customer: 'Aisha Rahman',   product: 'Thruster F Claw',  status: 'Pending',   total: '$249', date: 'Apr 24' },
    { id: '#BC-00127', customer: 'Kian Yamzon',    product: 'N90 Generation IV',status: 'Delivered', total: '$219', date: 'Apr 25' },
    { id: '#BC-00128', customer: 'Kevin Villaver', product: 'Auraspeed 90K',    status: 'Pending',   total: '$229', date: 'Apr 26' },
  ];

  orderStatuses = ['Pending', 'Shipped', 'Delivered'];

  stats = [
    { label: 'Total Sales',      value: '$12,480', sub: '+18% this month',   icon: '💰' },
    { label: 'Orders',           value: '84',      sub: '5 pending today',    icon: '📦' },
    { label: 'Products',         value: '6',       sub: 'In catalog',         icon: '🏸' },
    { label: 'New Users',        value: '23',      sub: 'This week',          icon: '👤' },
  ];

  updateStatus(order: any, status: string): void {
    order.status = status;
  }

  logout(): void {
    this.userService.logout();
    this.router.navigate(['/']);
  }
}
