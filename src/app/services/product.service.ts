import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly products: Product[] = [
    {
      id: 1,
      name: 'Wireless Headphones',
      category: 'Audio',
      price: 1200,
      discount: 10,
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
      description: 'Comfortable over-ear headphones with clear sound and long battery life.'
    },
    {
      id: 2,
      name: 'Smart Watch',
      category: 'Wearables',
      price: 2500,
      discount: 15,
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
      description: 'Track steps, notifications, heart rate, and workouts from your wrist.'
    },
    {
      id: 3,
      name: 'Laptop Backpack',
      category: 'Bags',
      price: 850,
      discount: 5,
      imageUrl: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=600&q=80',
      description: 'Durable daily backpack with padded laptop storage and organizer pockets.'
    },
    {
      id: 4,
      name: 'Mechanical Keyboard',
      category: 'Accessories',
      price: 1750,
      discount: 12,
      imageUrl: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&q=80',
      description: 'Responsive keyboard with tactile switches for study, work, and gaming.'
    },
    {
      id: 5,
      name: 'USB-C Hub',
      category: 'Accessories',
      price: 690,
      discount: 8,
      imageUrl: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=600&q=80',
      description: 'Compact hub with HDMI, USB, card reader, and charging support.'
    },
    {
      id: 6,
      name: 'Desk Lamp',
      category: 'Home Office',
      price: 430,
      discount: 0,
      imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
      description: 'Adjustable LED lamp with soft lighting for a clean study desk.'
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }
}
