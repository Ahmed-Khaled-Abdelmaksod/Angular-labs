import { Injectable, computed, signal } from '@angular/core';
import { CartItem } from '../models/cart-item';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductCartService {
  private readonly itemsSignal = signal<CartItem[]>([]);

  readonly items = computed(() => this.itemsSignal());
  readonly itemCount = computed(() => this.itemsSignal().length);
  readonly totalBeforeDiscount = computed(() =>
    this.itemsSignal().reduce((total, item) => total + this.getItemTotal(item), 0)
  );
  readonly totalAfterDiscount = computed(() =>
    this.itemsSignal().reduce((total, item) => total + this.getItemTotalAfterDiscount(item), 0)
  );

  getItems(): CartItem[] {
    return this.itemsSignal();
  }

  addToCart(product: Product): void {
    this.itemsSignal.update((items) => {
      const existingItem = items.find((item) => item.product.id === product.id);

      if (existingItem) {
        existingItem.count++;
        console.log(`${product.name} quantity increased to ${existingItem.count}`);
        return [...items];
      }

      console.log(`${product.name} added to cart`);
      return [...items, { product, count: 1 }];
    });

    console.log('Current cart:', this.itemsSignal());
  }

  updateCount(productId: number, count: number): void {
    const normalizedCount = Math.max(1, Math.floor(count || 1));

    this.itemsSignal.update((items) =>
      items.map((item) =>
        item.product.id === productId ? { ...item, count: normalizedCount } : item
      )
    );

    const item = this.itemsSignal().find((cartItem) => cartItem.product.id === productId);
    if (item) {
      console.log(`${item.product.name} quantity updated to ${item.count}`);
      console.log('Current cart:', this.itemsSignal());
    }
  }

  removeItem(productId: number): void {
    const item = this.itemsSignal().find((cartItem) => cartItem.product.id === productId);
    if (!item) {
      return;
    }

    this.itemsSignal.update((items) => items.filter((cartItem) => cartItem.product.id !== productId));
    console.log(`${item.product.name} removed from cart`);
    console.log('Current cart:', this.itemsSignal());
  }

  getItemTotal(item: CartItem): number {
    return item.product.price * item.count;
  }

  getItemTotalAfterDiscount(item: CartItem): number {
    const total = this.getItemTotal(item);
    return total - total * (item.product.discount / 100);
  }

  getTotalBeforeDiscount(): number {
    return this.totalBeforeDiscount();
  }

  getTotalAfterDiscount(): number {
    return this.totalAfterDiscount();
  }
}
