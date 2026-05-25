import { Component, inject, signal, OnInit, OnDestroy, computed } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import { UserService } from '../../services/user';
import { ProductService, Product } from '../../services/product';
import { OrderService } from '../../services/order';
import { Order } from '../../models/order.model';

@Component({
  selector: 'app-admin-dashboard',
  imports: [FormsModule, TitleCasePipe],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit, OnDestroy {
  private router = inject(Router);
  userService = inject(UserService);
  productService = inject(ProductService);
  orderService = inject(OrderService);

  activeTab = signal<'products' | 'orders' | 'analytics'>('products');
  showModal = signal(false);
  isEditing = signal(false);
  isSubmitting = false;
  selectedImageFile: File | null = null;
  imagePreview: string | null = null;
  editingId: number | null = null;

  searchQuery = signal('');
  selectedFilter = signal<'all' | 'recent'>('all');

  filteredProducts = computed(() => {
    let products = [...this.productService.products()];

    if (this.selectedFilter() === 'recent') {
      products = products.reverse();
    }

    if (this.searchQuery()) {
      const query = this.searchQuery().toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query)
      );
    }

    return products;
  });

  form: Omit<Product, 'id'> = {
    brand: '',
    name: '',
    price: 0,
    level: 'intermediate',
    description: '',
    quantity: 0,
    image_url: '',
  };

  levels = ['pro', 'advanced', 'intermediate', 'beginner'];
  orderStatuses = ['Pending', 'Shipped', 'Delivered'];

  stats = [
    { label: 'Total Sales',  value: '₱0',  sub: 'From all orders' },
    { label: 'Orders',       value: '0',   sub: 'Total orders placed' },
    { label: 'Products',     value: '0',   sub: 'In catalog' },
    { label: 'New Users',    value: '23',  sub: 'This week' },
  ];

  async ngOnInit(): Promise<void> {
    await this.productService.loadAll();
    this.stats[2].value = this.productService.products().length.toString();
    this.productService.subscribeToQuantityChanges();
    this.updateStats();
  }

  updateStats(): void {
    const orders = this.orderService.orders();
    const totalSales = orders.reduce((sum, o) => sum + o.total, 0);
    this.stats[0].value = '₱' + totalSales.toLocaleString('en-PH');
    this.stats[1].value = orders.length.toString();
  }

  ngOnDestroy(): void {
    this.productService.unsubscribe();
  }

  updateStatus(order: Order, status: string): void {
    this.orderService.updateStatus(order.id, status as any);
  }

  fmt(n: number): string {
    return '₱' + n.toLocaleString('en-PH');
  }

  openAddModal(): void {
    this.isEditing.set(false);
    this.editingId = null;
    this.form = { brand: '', name: '', price: 0, level: 'intermediate', description: '', quantity: 0, image_url: '' };
    this.imagePreview = null;
    this.selectedImageFile = null;
    this.showModal.set(true);
  }

  openEditModal(product: Product): void {
    this.isEditing.set(true);
    this.editingId = product.id ?? null;
    this.form = {
      brand: product.brand,
      name: product.name,
      price: product.price,
      level: product.level,
      description: product.description,
      quantity: product.quantity,
      image_url: product.image_url ?? '',
    };
    this.imagePreview = product.image_url ?? null;
    this.selectedImageFile = null;
    this.showModal.set(true);
  }

  closeModal(): void {
    this.showModal.set(false);
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      this.selectedImageFile = file;
      const reader = new FileReader();
      reader.onload = () => this.imagePreview = reader.result as string;
      reader.readAsDataURL(file);
    }
  }

  async onSubmit(): Promise<void> {
    this.isSubmitting = true;
    let success = false;

    if (this.isEditing() && this.editingId !== null) {
      success = await this.productService.update(this.editingId, this.form, this.selectedImageFile ?? undefined);
    } else {
      success = await this.productService.add(this.form, this.selectedImageFile ?? undefined);
    }

    this.isSubmitting = false;
    if (success) this.closeModal();
  }

  async onDelete(id: number): Promise<void> {
    if (!confirm('Are you sure you want to delete this product?')) return;
    await this.productService.delete(id);
  }

  setFilter(filter: 'all' | 'recent'): void {
    this.selectedFilter.set(filter);
  }

  async logout(): Promise<void> {
    await this.userService.logout();
    this.router.navigate(['/']);
  }
}