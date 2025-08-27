import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute,Router } from '@angular/router';
import { Validators,FormBuilder, FormGroup } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { MatCard } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
@Component({
  selector: 'app-edit-product',
  imports: [CommonModule, ReactiveFormsModule, MatCard, MatInputModule],
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css'
})
export class EditProduct {
    productForm!: FormGroup;
  productId!: number;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));

    this.productForm = this.fb.group({
      title: ['', Validators.required],
      price: ['', Validators.required],
      category: ['', Validators.required]
    });

    this.http.get<any>(`https://dummyjson.com/products/${this.productId}`)
      .subscribe(res => {
        this.productForm.patchValue({
          title: res.title,
          price: res.price,
          category:res.category,
        });
      });
  }

  onSubmit() {
    if (this.productForm.valid) {
      this.http.put(`https://dummyjson.com/products/${this.productId}`, this.productForm.value)
        .subscribe(() => {
          alert('Product updated!');
          this.router.navigate(['/dashboard/products']);
        });
    }
  }

}
