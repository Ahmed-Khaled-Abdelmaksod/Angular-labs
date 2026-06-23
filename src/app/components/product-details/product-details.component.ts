import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {
  @Input() product?: Product;
  @Output() productAdded = new EventEmitter<Product>();

  getPriceAfterDiscount(product: Product): number {
    return product.price - product.price * (product.discount / 100);
  }
}
