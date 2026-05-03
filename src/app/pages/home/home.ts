import { Component, OnInit, OnDestroy, inject, signal, computed } from '@angular/core';
import { ProductService } from '../../services/product';
import { AuthModalService } from '../../services/auth-modal';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, OnDestroy {
  private productService = inject(ProductService);
  auth = inject(AuthModalService);

  // Hero carousel
  heroSlides = [
    { portrait: 'images/ad5.jpg', landscape: 'images/ad5.jpg', label: 'The Badminton Corner' },
    { portrait: 'images/ad1.jpg', landscape: 'images/ad1 - landscape.png', label: 'Alpine Collection' },
    { portrait: 'images/ad2.jpg', landscape: 'images/ad2 - landscape.png', label: 'Desert Elite Series' },
    { portrait: 'images/ad3.jpg', landscape: 'images/ad3 - landscape.png', label: 'Court Classics' },
    { portrait: 'images/ad4.jpg', landscape: 'images/ad4 - landscape.png', label: 'Urban Pro Edition' },
  ];
  heroIndex = signal(0);
  private heroTimer: any;

  heroPrev(): void {
    this.heroIndex.set((this.heroIndex() - 1 + this.heroSlides.length) % this.heroSlides.length);
    this.restartHeroTimer();
  }

  heroNext(): void {
    this.heroIndex.set((this.heroIndex() + 1) % this.heroSlides.length);
    this.restartHeroTimer();
  }

  goHero(i: number): void {
    this.heroIndex.set(i);
    this.restartHeroTimer();
  }

  private restartHeroTimer(): void {
    clearInterval(this.heroTimer);
    this.heroTimer = setInterval(() => {
      this.heroIndex.set((this.heroIndex() + 1) % this.heroSlides.length);
    }, 5000);
  }

  // 3D Feature Cards
  featureCards = [
    {
      img:   'images/ad1racket.png',
      brand: 'HUNDRED',
      name:  'Atomic Air 78',
      price: '$189',
      badge: 'Superlight',
      glow:  'radial-gradient(ellipse at 60% 40%, rgba(30,90,200,0.28) 0%, transparent 70%)',
    },
    {
      img:   'images/ad2racket.png',
      brand: 'LI-NING',
      name:  'Bladex 900',
      price: '$259',
      badge: 'New Arrival',
      glow:  'radial-gradient(ellipse at 60% 40%, rgba(200,30,120,0.28) 0%, transparent 70%)',
    },
    {
      img:   'images/ad3racket.png',
      brand: 'VICTOR',
      name:  'Thruster Ryuga II Pro',
      price: '$279',
      badge: 'Pro Series',
      glow:  'radial-gradient(ellipse at 60% 40%, rgba(100,30,200,0.28) 0%, transparent 70%)',
    },
  ];
  featureIndex = signal(0);

  featurePrev(): void {
    this.featureIndex.set((this.featureIndex() - 1 + this.featureCards.length) % this.featureCards.length);
  }
  featureNext(): void {
    this.featureIndex.set((this.featureIndex() + 1) % this.featureCards.length);
  }
  goFeature(i: number): void {
    this.featureIndex.set(i);
    clearInterval(this.featureTimer);
    this.featureTimer = setInterval(() => {
      this.featureIndex.set((this.featureIndex() + 1) % this.featureCards.length);
    }, 3000);
  }

  /** Returns position class for each card relative to active index */
  featurePos(i: number): string {
    const total = this.featureCards.length;
    const active = this.featureIndex();
    const diff = (i - active + total) % total;
    if (diff === 0) return 'fc-active';
    if (diff === 1) return 'fc-right';
    return 'fc-left';
  }

  allProducts = this.productService.getAll();
  activeFilter = signal('all');

  filteredProducts = computed(() => {
    const f = this.activeFilter();
    if (f === 'all') return this.allProducts;
    return this.allProducts.filter(p => p.brand === f);
  });

  setFilter(brand: string): void {
    this.activeFilter.set(brand);
  }

  // Testimonials
  currentTestimonial = signal(0);
  testimonials = [
    {
      text: '"I\'ve been playing competitive badminton for 12 years, and Badminton Corner is the only shop I trust for my tournament rackets. The authentication process and expert advice is unmatched."',
      name: 'Marina Chen',
      title: 'Ranked 1, AFBS Player Alliance',
      avatar: 'M',
    },
    {
      text: '"The stringing service alone is worth every penny. My Astrox has never felt better — precise tension, quick turnaround, and the team actually knows their stuff."',
      name: 'James Yap',
      title: 'National Junior Champion',
      avatar: 'J',
    },
    {
      text: '"Fast shipping, authentic gear, and the best selection of Li-Ning rackets I\'ve found anywhere online. Badminton Corner has been my go-to for the past three seasons."',
      name: 'Aisha Rahman',
      title: 'Club Coach, KL Badminton Academy',
      avatar: 'A',
    },
  ];

  private testimonialTimer: any;

  private featureTimer: any;

  ngOnInit(): void {
    this.heroTimer = setInterval(() => {
      this.heroIndex.set((this.heroIndex() + 1) % this.heroSlides.length);
    }, 5000);

    this.featureTimer = setInterval(() => {
      this.featureIndex.set((this.featureIndex() + 1) % this.featureCards.length);
    }, 3000);

    this.testimonialTimer = setInterval(() => {
      this.currentTestimonial.set((this.currentTestimonial() + 1) % this.testimonials.length);
    }, 5000);
  }

  ngOnDestroy(): void {
    clearInterval(this.heroTimer);
    clearInterval(this.testimonialTimer);
    clearInterval(this.featureTimer);
  }

  goToTestimonial(i: number): void {
    this.currentTestimonial.set(i);
  }

  // FAQ / Concierge
  openFaqIndex = signal(0);
  faqVisible = signal(true);

  toggleFaq(index: number): void {
    this.openFaqIndex.set(this.openFaqIndex() === index ? -1 : index);
  }

  selectFaq(i: number): void {
    this.faqVisible.set(false);
    setTimeout(() => {
      this.openFaqIndex.set(i);
      this.faqVisible.set(true);
    }, 180);
  }

  faqs = [
    {
      q: 'Are all rackets 100% authentic?',
      a: 'Yes. Every racket sold on Badminton Corner is sourced directly from authorized brand distributors. Each product includes original packaging, authenticity stickers, and a brand warranty card where applicable.',
    },
    {
      q: 'What string tension do you recommend for beginners?',
      a: 'For beginners, we recommend a tension between 20–22 lbs. This provides a larger sweet spot and is more forgiving. As your technique improves, you can gradually increase the tension for more control and power.',
    },
    {
      q: 'Do you offer international shipping?',
      a: 'Yes, we ship worldwide. International orders are processed within 1–2 business days and delivered within 5–10 business days depending on the destination. All orders are fully tracked and insured.',
    },
    {
      q: 'Can I request a stringing job?',
      a: 'Absolutely. When adding a racket to your cart, select the "Add Stringing" option. You can choose your preferred string brand, tension (in lbs), and we\'ll string it before shipping. Free stringing on orders over $100.',
    },
    {
      q: "What's your return policy?",
      a: 'We offer a 30-day return policy for unused, unstrung rackets in original packaging. If the racket was strung by us, returns are accepted only for manufacturing defects.',
    },
    {
      q: 'How do I choose the right racket for my level?',
      a: 'Check the level badge on each product — Pro, Advanced, or Intermediate. You can also use our filter on the Shop page. When in doubt, our team is happy to recommend the right racket based on your playing style and budget.',
    },
  ];
}
