import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  getAll(): Product[] {
    return [
      { id: 1, brand: 'yonex', level: 'pro', flex: 'stiff', price: 299, name: 'astrox 100zz',
        displayBrand: 'YONEX', displayName: 'Astrox 100ZZ', displayPrice: '$299', oldPrice: '$339',
        badge: 'Best Seller',
        desc: 'The ultimate power racket built for aggressive smashers. Carbon Nanotube frame delivers crushing smashes with exceptional control.',
        specs: ['83g', 'Stiff', 'Head-Heavy', 'Pro'], img: 'lethal-9.jpg' },
      { id: 2, brand: 'victor', level: 'pro', flex: 'extra-stiff', price: 249, name: 'thruster f claw',
        displayBrand: 'VICTOR', displayName: 'Thruster F Claw', displayPrice: '$249', oldPrice: '',
        badge: 'New Arrival',
        desc: 'Engineered for precision doubles play. The aerodynamic frame cuts through air resistance for rapid swing speeds.',
        specs: ['85g', 'Extra Stiff', 'Even', 'Pro'], img: 'lethal-9.jpg' },
      { id: 3, brand: 'lining', level: 'pro', flex: 'stiff', price: 219, name: 'n90 generation iv',
        displayBrand: 'LI-NING', displayName: 'N90 Generation IV', displayPrice: '$219', oldPrice: '$259',
        badge: '',
        desc: 'Designed with world champions, the N90 Gen IV delivers an explosive blend of speed and power.',
        specs: ['84g', 'Stiff', 'Even', 'Pro'], img: 'lethal-9.jpg' },
      { id: 4, brand: 'yonex', level: 'pro', flex: 'stiff', price: 279, name: 'nanoflare 1000z',
        displayBrand: 'YONEX', displayName: 'Nanoflare 1000Z', displayPrice: '$279', oldPrice: '',
        badge: 'Top Rated',
        desc: "Yonex's ultimate speed racket. The ultra-thin frame and Sonic Flare System create whip-like flex for lightning-fast swings.",
        specs: ['79g', 'Extra Stiff', 'Head-Light', 'Pro'], img: 'lethal-9.jpg' },
      { id: 5, brand: 'victor', level: 'advanced', flex: 'extra-stiff', price: 229, name: 'auraspeed 90k',
        displayBrand: 'VICTOR', displayName: 'Auraspeed 90K', displayPrice: '$229', oldPrice: '',
        badge: '',
        desc: 'Built for speed-first players. Lightning-quick racket handling with enough power for aggressive competitive play.',
        specs: ['82g', 'Extra Stiff', 'Head-Light', 'Advanced'], img: 'lethal-9.jpg' },
      { id: 6, brand: 'apacs', level: 'intermediate', flex: 'stiff', price: 149, name: 'lethal 9',
        displayBrand: 'APACS', displayName: 'Lethal 9', displayPrice: '$149', oldPrice: '$179',
        badge: '',
        desc: 'Exceptional value without sacrificing performance. Ideal for intermediate players stepping up their game.',
        specs: ['88g', 'Stiff', 'Even', 'Intermediate'], img: 'lethal-9.jpg' },
        { id: 7, brand: 'apacs', level: 'intermediate', flex: 'stiff', price: 149, name: 'lethal 9',
        displayBrand: 'APACS', displayName: 'Lethal 9', displayPrice: '$149', oldPrice: '$179',
        badge: '',
        desc: 'Exceptional value without sacrificing performance. Ideal for intermediate players stepping up their game.',
        specs: ['88g', 'Stiff', 'Even', 'Intermediate'], img: 'lethal-9.jpg' },
        { id: 8, brand: 'apacs', level: 'intermediate', flex: 'stiff', price: 149, name: 'lethal 9',
        displayBrand: 'APACS', displayName: 'Lethal 9', displayPrice: '$149', oldPrice: '$179',
        badge: '',
        desc: 'Exceptional value without sacrificing performance. Ideal for intermediate players stepping up their game.',
        specs: ['88g', 'Stiff', 'Even', 'Intermediate'], img: 'lethal-9.jpg' },
        
    ];
  }
}
