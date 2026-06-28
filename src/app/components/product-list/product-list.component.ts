import { Component, EventEmitter, Input, Output, Signal, signal } from '@angular/core';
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
  @Input() products: Signal<Product[]> = signal<Product[]>([]);
  @Input() selectedProductId: Signal<number | undefined> = signal<number | undefined>(undefined);
  @Output() productSelected = new EventEmitter<Product>();
  @Output() productAdded = new EventEmitter<Product>();
  @Output() editRequested = new EventEmitter<Product>();
  @Output() deleteRequested = new EventEmitter<Product>();

  getItemPreviewTotal(product: Product): number {
    return product.price;
  }
}
