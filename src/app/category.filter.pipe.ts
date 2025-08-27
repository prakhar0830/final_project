// category-filter.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'categoryFilter',
  standalone: true
})
export class CategoryFilterPipe implements PipeTransform {
  transform(products: any[], searchCategory: string): any[] {
    if (!products) return [];
    if (!searchCategory) return products;
    searchCategory = searchCategory.toLowerCase();
    return products.filter(p => p.category.toLowerCase().includes(searchCategory));
  }
}
