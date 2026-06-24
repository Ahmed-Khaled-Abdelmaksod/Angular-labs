import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { Product } from '../models/product';

interface FakeStoreProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly apiUrl = 'https://fakestoreapi.com/products';
  private readonly productsSignal = signal<Product[]>([]);

  constructor(private http: HttpClient) {}

  loadProducts(): Observable<Product[]> {
    return this.http.get<FakeStoreProduct[]>(this.apiUrl).pipe(
      map((rawProducts) => rawProducts.map((product) => this.mapApiProduct(product)))
    );
  }

  setProducts(products: Product[]): void {
    this.productsSignal.set(products);
  }

  getProducts(): Product[] {
    return this.productsSignal();
  }

  get products() {
    return this.productsSignal;
  }

  getProductById(id: number): Product | undefined {
    return this.productsSignal().find((product) => product.id === id);
  }

  private mapApiProduct(product: FakeStoreProduct): Product {
    return {
      id: product.id,
      name: product.title,
      category: product.category,
      price: product.price,
      discount: 0,
      imageUrl: product.image,
      description: product.description
    };
  }
}
