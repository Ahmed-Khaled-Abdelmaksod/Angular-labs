import { Component, computed, signal, Signal, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Product } from './models/product';
import { ProductService } from './services/product.service';
import { ProductCartService } from './services/cart.service';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { ShoppingCartComponent } from './components/shopping-cart/shopping-cart.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, ProductListComponent, ProductDetailsComponent, ShoppingCartComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  readonly products = signal<Product[]>([]);
  readonly selectedProduct = signal<Product | undefined>(undefined);
  readonly selectedProductId: Signal<number | undefined> = computed(
    () => this.selectedProduct()?.id
  );

  productForm: FormGroup;
  editingProductId: number | null = null;

  constructor(
    private productService: ProductService,
    private cartService: ProductCartService,
    private fb: FormBuilder
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      category: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      discount: [0, [Validators.required, Validators.min(0)]],
      imageUrl: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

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

  startAddProduct(): void {
    this.editingProductId = null;
    this.productForm.reset({
      name: '',
      category: '',
      price: 0,
      discount: 0,
      imageUrl: '',
      description: ''
    });
  }

  startEditProduct(product: Product): void {
    this.editingProductId = product.id;
    this.selectedProduct.set(product);
    this.productForm.patchValue({
      name: product.name,
      category: product.category,
      price: product.price,
      discount: product.discount,
      imageUrl: product.imageUrl,
      description: product.description
    });
  }

  submitProduct(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    const formValue = this.productForm.value;
    const productPayload: Product = {
      id: this.editingProductId ?? this.getNextProductId(),
      name: formValue.name.trim(),
      category: formValue.category.trim(),
      price: Number(formValue.price),
      discount: Number(formValue.discount),
      imageUrl: formValue.imageUrl.trim(),
      description: formValue.description.trim()
    };

    const currentProducts = [...this.products()];

    if (this.editingProductId) {
      const index = currentProducts.findIndex((product) => product.id === this.editingProductId);
      if (index >= 0) {
        currentProducts[index] = productPayload;
      }
    } else {
      currentProducts.unshift(productPayload);
    }

    this.products.set(currentProducts);
    this.productService.setProducts(currentProducts);
    this.selectedProduct.set(productPayload);
    this.startAddProduct();
  }

  deleteProduct(product: Product): void {
    const remainingProducts = this.products().filter((item) => item.id !== product.id);
    this.products.set(remainingProducts);
    this.productService.setProducts(remainingProducts);

    if (this.selectedProduct()?.id === product.id) {
      this.selectedProduct.set(remainingProducts[0]);
    }

    if (this.editingProductId === product.id) {
      this.startAddProduct();
    }
  }

  private getNextProductId(): number {
    return this.products().reduce((highestId, product) => Math.max(highestId, product.id), 0) + 1;
  }
}
