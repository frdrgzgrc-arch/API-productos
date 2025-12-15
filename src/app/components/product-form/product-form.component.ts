import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
})
export class ProductFormComponent {
  saving = false;
  error: string | null = null;

  form: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly products: ProductService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      category: ['', [Validators.required, Validators.minLength(2)]],
      price: [0, [Validators.required, Validators.min(0)]],
      active: [true],
      description: [''],
    });
  }

  async submit() {
    this.error = null;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();

    const product: Product = {
      id: crypto.randomUUID(),
      name: v.name ?? '',
      category: v.category ?? '',
      price: Number(v.price ?? 0),
      active: !!v.active,
      description: v.description ?? '',
    };

    try {
      this.saving = true;
      await this.products.add(product);
      this.form.reset({ name: '', category: '', price: 0, active: true, description: '' });
    } catch (e: any) {
      this.error = e?.message ?? 'Error guardando producto';
    } finally {
      this.saving = false;
    }
  }
}
