export interface Product {
  id: number;
  brand: string;        // 'yonex' | 'victor' | 'lining' | 'apacs'
  level: string;        // 'pro' | 'advanced' | 'intermediate'
  flex: string;         // 'stiff' | 'extra-stiff'
  price: number;
  name: string;         // lowercase for search/filter
  displayBrand: string; // e.g. 'YONEX'
  displayName: string;  // e.g. 'Astrox 100ZZ'
  displayPrice: string; // e.g. '$299'
  oldPrice: string;     // e.g. '$339' or ''
  badge: string;        // e.g. 'Best Seller' or ''
  desc: string;
  specs: string[];      // e.g. ['83g', 'Stiff', 'Head-Heavy', 'Pro']
  img?: string;         // optional: path to product image e.g. 'images/products/astrox100zz.png'
}
