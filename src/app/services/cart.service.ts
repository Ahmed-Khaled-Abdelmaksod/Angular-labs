import { Injectable } from '@angular/core';
import { CartItem } from '../models/cart-item';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly items: CartItem[] = [];

  getItems(): CartItem[] {
    return this.items;
  }

  addToCart(product: Product): void {
    const existingItem = this.items.find((item) => item.product.id === product.id);

    if (existingItem) {
      existingItem.count++;
      console.log(`${product.name} quantity increased to ${existingItem.count}`);
      console.log('Current cart:', this.items);
      return;
    }

    this.items.push({
      product,
      count: 1
    });

    console.log(`${product.name} added to cart`);
    console.log('Current cart:', this.items);
  }

  updateCount(productId: number, count: number): void {
    const item = this.items.find((cartItem) => cartItem.product.id === productId);

    if (!item) {
      return;
    }

    item.count = Math.max(1, Math.floor(count || 1));
    console.log(`${item.product.name} quantity updated to ${item.count}`);
    console.log('Current cart:', this.items);
  }

  removeItem(productId: number): void {
    const index = this.items.findIndex((item) => item.product.id === productId);

    if (index !== -1) {
      console.log(`${this.items[index].product.name} removed from cart`);
      this.items.splice(index, 1);
      console.log('Current cart:', this.items);
    }
  }

  getItemTotal(item: CartItem): number {
    return item.product.price * item.count;
  }

  getItemTotalAfterDiscount(item: CartItem): number {
    const total = this.getItemTotal(item);
    return total - total * (item.product.discount / 100);
  }

  getTotalBeforeDiscount(): number {
    return this.items.reduce((total, item) => total + this.getItemTotal(item), 0);
  }

  getTotalAfterDiscount(): number {
    return this.items.reduce((total, item) => total + this.getItemTotalAfterDiscount(item), 0);
  }
}
