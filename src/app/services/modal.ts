import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ModalService {
  private _product = new BehaviorSubject<Product | null>(null);
  product$ = this._product.asObservable();

  open(product: Product): void {
    this._product.next(product);
    document.body.style.overflow = 'hidden';
  }

  close(): void {
    this._product.next(null);
    document.body.style.overflow = '';
  }
}
