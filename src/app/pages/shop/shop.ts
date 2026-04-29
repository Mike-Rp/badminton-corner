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

  // Shop carousel (landscape ads)
  shopSlides = [
    { img: 'images/ad1 - landscape.png', label: 'Alpine Collection' },
    { img: 'images/ad2 - landscape.png', label: 'Desert Elite Series' },
    { img: 'images/ad3 - landscape.png', label: 'Court Classics' },
    { img: 'images/ad4 - landscape.png', label: 'Urban Pro Edition' },
  ];
  shopSlideIndex = signal(0);
  private slideTimer: any;

  goSlide(i: number): void { this.shopSlideIndex.set(i); }

  ngOnInit(): void {
    this.slideTimer = setInterval(() => {
      this.shopSlideIndex.set((this.shopSlideIndex() + 1) % this.shopSlides.length);
    }, 4000);
  }

  ngOnDestroy(): void { clearInterval(this.slideTimer); }

  // Filters
  allProducts = this.productService.getAll();
  searchVal = signal('');
  brandVal  = signal('');
  levelVal  = signal('');
  flexVal   = signal('');
  sortVal   = signal('default');

  filteredProducts = computed(() => {
    const search = this.searchVal().toLowerCase().trim();
    const brand  = this.brandVal();
    const level  = this.levelVal();
    const flex   = this.flexVal();
    const sort   = this.sortVal();

    let result = this.allProducts.filter(p => {
      return (!search || p.name.includes(search) || p.brand.includes(search))
          && (!brand  || p.brand === brand)
          && (!level  || p.level === level)
          && (!flex   || p.flex  === flex);
    });

    if (sort === 'price-asc')  result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price);
    if (sort === 'name-asc')   result = [...result].sort((a, b) => a.name.localeCompare(b.name));

    return result;
  });

  get total(): number { return this.allProducts.length; }
  get shown():  number { return this.filteredProducts().length; }
}
