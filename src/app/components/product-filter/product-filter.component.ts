import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-filter.component.html',
})
export class ProductFilterComponent {

  name = '';
  category = '';
  maxPrice: number | null = null;
  active: 'all' | 'true' | 'false' = 'all';

  constructor(private readonly products: ProductService) {}

  apply() {
    this.products.setFilter({
      name: this.name,
      category: this.category,
      maxPrice: this.maxPrice,
      active: this.active,
    });
  }
}
