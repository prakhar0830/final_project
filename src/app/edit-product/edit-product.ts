import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import { MatCard } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { ButtonSoundDirective } from '../directives/button-sound';

@Component({
  selector: 'app-edit-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCard, MatInputModule,ButtonSoundDirective],
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css'
})
export class EditProduct {
  productForm!: FormGroup;
  productId!: number;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));

    this.productForm = this.fb.group({
      title: ['', Validators.required],
      price: ['', Validators.required],
      category: ['', Validators.required],
      thumbnail: ['']   
    });

    
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const product = products.find((p: any) => p.id === this.productId);

    if (product) {
      this.productForm.patchValue(product);
    }
  }

  onSubmit() {
    if (this.productForm.valid) {
      const products = JSON.parse(localStorage.getItem('products') || '[]');
      const index = products.findIndex((p: any) => p.id === this.productId);

      if (index !== -1) {
        products[index] = { id: this.productId, ...this.productForm.value };

        
        if (!this.productForm.value.thumbnail) {
          products[index].thumbnail = products[index].thumbnail || 'https://via.placeholder.com/150';
        }

        localStorage.setItem('products', JSON.stringify(products));
        alert('Product updated!');
        this.router.navigate(['/dashboard/products']);
      } else {
        alert('Product not found!');
      }
    }
  }
}
