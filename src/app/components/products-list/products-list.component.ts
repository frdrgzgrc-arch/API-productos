import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../product-card/product-card.component';
import { Observable } from 'rxjs';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './products-list.component.html',
})
export class ProductsListComponent implements OnInit {
  loading = true;
  error: string | null = null;

  products$: Observable<Product[]>;

  constructor(private readonly products: ProductService) {
    this.products$ = this.products.filteredProducts$;
  }

  ngOnInit(): void {
    void this.loadProducts();
  }

  private async loadProducts() {
    try {
      this.loading = true;
      await this.products.load();
    } catch (e: any) {
      this.error = e?.message ?? 'Error cargando productos';
    } finally {
      this.loading = false;
    }
  }

  async deleteProduct(id: string) {
    await this.products.remove(id);
  }
}
