import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartItem } from '../../models/cart-item';
import { ProductCartService } from '../../services/cart.service';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './shopping-cart.component.html',
  styleUrl: './shopping-cart.component.css'
})
export class ShoppingCartComponent {
  constructor(public cartService: ProductCartService) {}

  get items(): CartItem[] {
    return this.cartService.items();
  }

  updateAmount(item: CartItem): void {
    this.cartService.updateCount(item.product.id, item.count);
  }

  removeItem(productId: number): void {
    this.cartService.removeItem(productId);
  }
}
