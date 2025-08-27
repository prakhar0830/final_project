import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CategoryFilterPipe } from '../category.filter.pipe';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    CategoryFilterPipe,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  animations: [
    // Animation for product cards
    trigger('listAnimation', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger(100, [
            animate('500ms ease-out',
              style({ opacity: 1, transform: 'translateY(0)' })
            )
          ])
        ], { optional: true }),
        query(':leave', [
          animate('300ms ease-in', style({ opacity: 0, transform: 'scale(0.9)' }))
        ], { optional: true })
      ])
    ])
  ]
})
export class ProductList {
  products: any[] = [];
  searchCategory: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    const saved = localStorage.getItem('products');
    if (saved) {
      this.products = JSON.parse(saved);
    } else {
      this.fetchFromApi();
    }
  }

  fetchFromApi() {
    this.http.get<any>('https://dummyjson.com/products')
      .subscribe(res => {
        this.products = res.products;
        localStorage.setItem('products', JSON.stringify(this.products));
      });
  }

  refreshProducts() {
    localStorage.removeItem('products');
    this.fetchFromApi();
  }

  saveToLocal() {
    localStorage.setItem('products', JSON.stringify(this.products));
  }

  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
    this.saveToLocal();
  }

  editProduct(id: number) {
    this.router.navigate(['/dashboard/products/edit', id]);
  }
}
