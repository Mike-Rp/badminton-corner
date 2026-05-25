import { Component, inject, signal, computed, OnInit, OnDestroy } from '@angular/core';
import { ProductCard } from '../../components/product-card/product-card';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-shop',
  imports: [ProductCard],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export class Shop implements OnInit, OnDestroy {
  private productService = inject(ProductService);

  readonly PAGE_SIZE = 8;
  currentPage = signal(1);

  shopSlides = [
    { img: 'images/ad1 - landscape.png', label: 'Alpine Collection' },
    { img: 'images/ad2 - landscape.png', label: 'Desert Elite Series' },
    { img: 'images/ad3 - landscape.png', label: 'Court Classics' },
    { img: 'images/ad4 - landscape.png', label: 'Urban Pro Edition' },
  ];
  shopSlideIndex = signal(0);
  private slideTimer: any;

  goSlide(i: number): void { this.shopSlideIndex.set(i); }

  async ngOnInit(): Promise<void> {
    this.slideTimer = setInterval(() => {
      this.shopSlideIndex.set((this.shopSlideIndex() + 1) % this.shopSlides.length);
    }, 4000);
    await this.productService.loadAll();
    this.productService.subscribeToQuantityChanges();
  }

  ngOnDestroy(): void {
    clearInterval(this.slideTimer);
    this.productService.unsubscribe();
  }

  searchVal = signal('');
  brandVal  = signal('');
  levelVal  = signal('');
  flexVal   = signal('');
  sortVal   = signal('default');

  // Reset to page 1 when filters change
  filteredProducts = computed(() => {
    const search = this.searchVal().toLowerCase().trim();
    const brand  = this.brandVal().toLowerCase();
    const level  = this.levelVal();
    const flex   = this.flexVal();
    const sort   = this.sortVal();

    let result = this.productService.products().filter(p => {
      return (!search || p.name?.toLowerCase().includes(search) || p.brand?.toLowerCase().includes(search))
          && (!brand  || p.brand?.toLowerCase() === brand)
          && (!level  || p.level === level)
          && (!flex   || p.flex  === flex);
    });

    if (sort === 'price-asc')  result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price);
    if (sort === 'name-asc')   result = [...result].sort((a, b) => (a.name ?? '').localeCompare(b.name ?? ''));

    return result;
  });

  paginatedProducts = computed(() => {
    const start = (this.currentPage() - 1) * this.PAGE_SIZE;
    return this.filteredProducts().slice(start, start + this.PAGE_SIZE);
  });

  totalPages = computed(() => {
    return Math.ceil(this.filteredProducts().length / this.PAGE_SIZE);
  });

  pageNumbers = computed(() => {
    return Array.from({ length: this.totalPages() }, (_, i) => i + 1);
  });

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages()) return;
    this.currentPage.set(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onFilterChange(): void {
    this.currentPage.set(1);
  }

  get total(): number { return this.filteredProducts().length; }
  get shown():  number { return this.paginatedProducts().length; }
  get startItem(): number { return (this.currentPage() - 1) * this.PAGE_SIZE + 1; }
  get endItem(): number { return Math.min(this.currentPage() * this.PAGE_SIZE, this.filteredProducts().length); }
}