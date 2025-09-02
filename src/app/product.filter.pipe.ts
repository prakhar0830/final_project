import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'productFilter',
  standalone: true
})
export class ProductFilterPipe implements PipeTransform {
  transform(products: any[], searchTerm: string, selectedCategory: string): any[] {
    if (!products) return [];

    let filtered = products;

    
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      filtered = filtered.filter(p =>
        p.category.toLowerCase().includes(lowerTerm) ||
        p.title.toLowerCase().includes(lowerTerm) ||
        p.id.toString().includes(lowerTerm)
      );
    }

    
    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    return filtered;
  }
}
