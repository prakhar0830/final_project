import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'https://dummyjson.com/products';
  private localKey = 'products';

  constructor(private http: HttpClient) {}

  private saveLocal(products: any[]) {
    localStorage.setItem(this.localKey, JSON.stringify(products));
  }

  private loadLocal(): any[] {
    return JSON.parse(localStorage.getItem(this.localKey) || '[]');
  }

  
  getProducts(): Observable<any[]> {
    const saved = this.loadLocal();
    if (saved.length) return of(saved);

    return new Observable(observer => {
      this.http.get<any>(this.apiUrl).subscribe(res => {
        this.saveLocal(res.products);
        observer.next(res.products);
        observer.complete();
      });
    });
  }

  getProductById(id: number): Observable<any> {
    const saved = this.loadLocal();
    const product = saved.find(p => p.id === id);
    return of(product);
  }

  addProduct(product: any): Observable<any> {
    const products = this.loadLocal();
    product.id = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
    products.push(product);
    this.saveLocal(products);
    return of(product);
  }

  updateProduct(id: number, updated: any): Observable<any> {
    let products = this.loadLocal();
    products = products.map(p => (p.id === id ? { ...p, ...updated } : p));
    this.saveLocal(products);
    return of(updated);
  }

  deleteProduct(id: number): Observable<any> {
    let products = this.loadLocal();
    products = products.filter(p => p.id !== id);
    this.saveLocal(products);
    return of(id);
  }

  
  refreshProducts(): Observable<any[]> {
    localStorage.removeItem(this.localKey);
    return this.getProducts(); 
  }
}
