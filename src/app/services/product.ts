import { Injectable, signal } from '@angular/core';
import { supabaseClient } from '../../supabaseClient';

export interface Product {
  id?: number;
  brand: string;
  name: string;
  price: number;
  level: string;
  description: string;
  quantity: number;
  image_url?: string;

  // Fields used by shop and product-card
  flex?: string;
  oldPrice?: string;
  badge?: string;
  desc?: string;
  specs?: string[];

  // Display helpers
  displayBrand?: string;
  displayName?: string;
  displayPrice?: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  products = signal<Product[]>([]);
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  private channel: any = null;

  async loadAll(): Promise<void> {
    this.isLoading.set(true);
    const { data, error } = await supabaseClient
      .from('products')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      this.errorMessage.set(error.message);
    } else {
      this.products.set((data ?? []).map((p: any) => this.format(p)));
    }
    this.isLoading.set(false);
  }

  async add(product: Omit<Product, 'id'>, imageFile?: File): Promise<boolean> {
    this.errorMessage.set(null);
    let image_url = '';

    if (imageFile) {
      const fileName = `${Date.now()}_${imageFile.name}`;
      const { error: uploadError } = await supabaseClient.storage
        .from('products')
        .upload(fileName, imageFile);

      if (uploadError) {
        this.errorMessage.set(uploadError.message);
        return false;
      }

      const { data: urlData } = supabaseClient.storage
        .from('products')
        .getPublicUrl(fileName);

      image_url = urlData.publicUrl;
    }

    const { error } = await supabaseClient
      .from('products')
      .insert({
        brand: product.brand,
        racket: product.name,
        price: product.price,
        level: product.level,
        description: product.description,
        quantity: product.quantity,
        image_url,
      });

    if (error) {
      this.errorMessage.set(error.message);
      return false;
    }

    await this.loadAll();
    return true;
  }

  async update(id: number, product: Partial<Product>, imageFile?: File): Promise<boolean> {
    this.errorMessage.set(null);
    let image_url = product.image_url;

    if (imageFile) {
      const fileName = `${Date.now()}_${imageFile.name}`;
      const { error: uploadError } = await supabaseClient.storage
        .from('products')
        .upload(fileName, imageFile);

      if (uploadError) {
        this.errorMessage.set(uploadError.message);
        return false;
      }

      const { data: urlData } = supabaseClient.storage
        .from('products')
        .getPublicUrl(fileName);

      image_url = urlData.publicUrl;
    }

    const { error } = await supabaseClient
      .from('products')
      .update({
        brand: product.brand,
        racket: product.name,
        price: product.price,
        level: product.level,
        description: product.description,
        quantity: product.quantity,
        image_url,
      })
      .eq('id', id);

    if (error) {
      this.errorMessage.set(error.message);
      return false;
    }

    await this.loadAll();
    return true;
  }

  async delete(id: number): Promise<boolean> {
    this.errorMessage.set(null);
    const { error } = await supabaseClient
      .from('products')
      .delete()
      .eq('id', id);

    if (error) {
      this.errorMessage.set(error.message);
      return false;
    }

    await this.loadAll();
    return true;
  }

  private format(p: any): Product {
    return {
      ...p,
      name: p.racket,
      displayBrand: p.brand?.toUpperCase(),
      displayName: p.racket,
      displayPrice: `₱${p.price?.toLocaleString()}`,
      desc: p.description,
    };
  }

  // Keep old method for backward compatibility
  getAll(): Product[] {
    return this.products();
  }

  subscribeToQuantityChanges(): void {
    if (this.channel) return;

    this.channel = supabaseClient
      .channel('product-stock-updates')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'products' },
        (payload) => {
          this.products.update(list =>
            list.map(p =>
              p.id === payload.new['id']
                ? { ...p, quantity: payload.new['quantity'] }
                : p
            )
          );
        }
      )
      .subscribe();
  }

  unsubscribe(): void {
    if (this.channel) {
      supabaseClient.removeChannel(this.channel);
      this.channel = null;
    }
  }
}