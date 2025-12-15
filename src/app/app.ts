import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductFilterComponent } from './components/product-filter/product-filter.component';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { ProductsListComponent } from './components/products-list/products-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ProductFilterComponent,
    ProductFormComponent,
    ProductsListComponent
  ],
  templateUrl: './app.html',
})
export class App {
  year = new Date().getFullYear();
}
