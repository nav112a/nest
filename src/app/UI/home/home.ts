import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  title = 'Welcome to Our Home';
  description = 'Discover amazing products and services';
  featuredProducts = [
    { id: 1, name: 'Product 1', price: '$99.99' },
    { id: 2, name: 'Product 2', price: '$149.99' },
    { id: 3, name: 'Product 3', price: '$199.99' }
  ];

  onExplore() {
    console.log('Exploring products...');
  }
}
