import { Component, computed, signal, Signal, OnInit } from '@angular/core';
import { Product } from './models/product';
import { ProductService } from './services/product.service';
import { ProductCartService } from './services/cart.service';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { ShoppingCartComponent } from './components/shopping-cart/shopping-cart.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductListComponent, ProductDetailsComponent, ShoppingCartComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  readonly products = signal<Product[]>([]);
  readonly selectedProduct = signal<Product | undefined>(undefined);
  readonly selectedProductId: Signal<number | undefined> = computed(
    () => this.selectedProduct()?.id
  );

  constructor(
    private productService: ProductService,
    private cartService: ProductCartService
  ) {}

  ngOnInit(): void {
    this.productService.loadProducts().subscribe({
      next: (products) => {
        this.productService.setProducts(products);
        this.products.set(products);
        if (products.length > 0) {
          this.selectedProduct.set(products[0]);
        }
      },
      error: (error) => {
        console.error('Failed to load products', error);
      }
    });
  }

  selectProduct(product: Product): void {
    this.selectedProduct.set(product);
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
}
