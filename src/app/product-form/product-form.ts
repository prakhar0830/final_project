import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonSoundDirective } from '../directives/button-sound';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,CommonModule, ButtonSoundDirective],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductForm implements OnInit {
  productForm: FormGroup;
  isEdit = false;
  productId!: number;
  imagePreview: string | ArrayBuffer | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.productForm = this.fb.group({
      title: ['', Validators.required],
      price: ['', Validators.required],
      category: ['', Validators.required],
      thumbnail: ['', Validators.required]   
    });
  }

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.productId) {
      this.isEdit = true;
      const saved = localStorage.getItem('products');
      if (saved) {
        const products = JSON.parse(saved);
        const product = products.find((p: any) => p.id === this.productId);
        if (product) {
          this.productForm.patchValue(product);
          this.imagePreview = product.thumbnail;
        }
      }
    }
  }

  
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
        this.productForm.patchValue({ thumbnail: reader.result });
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
    if (!this.productForm.valid) return;

    const saved = localStorage.getItem('products');
    let products = saved ? JSON.parse(saved) : [];

    if (this.isEdit) {
      const index = products.findIndex((p: any) => p.id === this.productId);
      if (index !== -1) {
        products[index] = { ...products[index], ...this.productForm.value };
      }
    } else {
      const newProduct = {
        id: Date.now(),
        ...this.productForm.value
      };
      products.push(newProduct);
    }

    localStorage.setItem('products', JSON.stringify(products));
    

    alert(this.isEdit ? 'Product updated!' : 'Product added!');
    this.router.navigate(['/dashboard/products']);
  }
}
