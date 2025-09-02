import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ProductFilterPipe } from '../product.filter.pipe';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { ProductService } from '../product-service';
import { ButtonSoundDirective } from '../directives/button-sound';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    ButtonSoundDirective
],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css'],
  animations: [
    trigger('listAnimation', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger(100, [
            animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true }),
        query(':leave', [
          animate('300ms ease-in', style({ opacity: 0, transform: 'scale(0.9)' }))
        ], { optional: true })
      ])
    ])
  ]
})
export class ProductList implements OnInit {
  products: any[] = [];
  categories: string[] = [];
  selectedCategory: string = '';
  searchTerm: string = '';
  loading = false; 

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: (res) => {
        this.products = res;
        this.extractCategories();
        this.loading = false;
      },
      error: () => {
        alert('❌ Failed to load products');
        this.loading = false;
      }
    });
  }

  extractCategories() {
    this.categories = [...new Set(this.products.map(p => p.category))];
  }

  refreshProducts() {
    localStorage.removeItem('products');
    this.loadProducts();
  }

  deleteProduct(id: number) {
    this.productService.deleteProduct(id).subscribe(() => {
      this.loadProducts();
    });
  }

  editProduct(id: number) {
    this.router.navigate(['/dashboard/products/edit', id]);
  }

  
  get filteredProducts() {
    let filtered = this.products;

    if (this.selectedCategory) {
      filtered = filtered.filter(p => p.category === this.selectedCategory);
    }

    if (this.searchTerm) {
      filtered = filtered.filter(p =>
        p.category.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        p.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        p.id.toString().includes(this.searchTerm)
      );
    }

    return filtered;
  }

  sortOption: string = '';

sortProducts() {
  if (this.sortOption === 'lowToHigh') {
    this.filteredProducts.sort((a, b) => a.price - b.price);
  } 
  else if (this.sortOption === 'highToLow') {
    this.filteredProducts.sort((a, b) => b.price - a.price);
  } 
  else if (this.sortOption === 'highRating') {
    this.filteredProducts.sort((a, b) => b.rating - a.rating);
  } 
  else if (this.sortOption === 'lowRating') {
    this.filteredProducts.sort((a, b) => a.rating - b.rating);
  } 
  else {
    
    this.refreshProducts();
  }
}

}
