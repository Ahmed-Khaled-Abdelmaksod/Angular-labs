import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  @Input() products: Product[] = [];
  @Input() selectedProductId?: number;
  @Output() productSelected = new EventEmitter<Product>();
  @Output() productAdded = new EventEmitter<Product>();

  getItemPreviewTotal(product: Product): number {
    return product.price;
  }
}
