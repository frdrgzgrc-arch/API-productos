import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map } from 'rxjs';
import { Product } from '../models/product.model';
import { FALLBACK_PRODUCTS } from '../data/products.fallback';

const API_URL = 'https://jsonblob.com/019b23de-f60f-729d-9226-f205c42b9eed';

@Injectable({ providedIn: 'root' })
export class ProductService {

  private readonly productsSubject = new BehaviorSubject<Product[]>([]);
  products$ = this.productsSubject.asObservable();

  private readonly filterSubject = new BehaviorSubject({
    name: '',
    category: '',
    maxPrice: null as number | null,
    active: 'all' as 'all' | 'true' | 'false'
  });

  filteredProducts$ = combineLatest([
    this.products$,
    this.filterSubject
  ]).pipe(
    map(([products, f]) =>
      products.filter(p =>
        (!f.name || p.name.toLowerCase().includes(f.name.toLowerCase())) &&
        (!f.category || p.category.toLowerCase().includes(f.category.toLowerCase())) &&
        (f.maxPrice === null || p.price <= f.maxPrice) &&
        (f.active === 'all' ||
          (f.active === 'true' && p.active) ||
          (f.active === 'false' && !p.active))
      )
    )
  );

async load(): Promise<void> {
  try {
    const res = await fetch(API_URL, { method: 'GET' });
    if (!res.ok) throw new Error(`GET failed: ${res.status}`);

    const data = await res.json();
    const raw = Array.isArray(data) ? data : (data?.products ?? []);

    const products = (raw as any[]).map(p => ({
      id: p.id ?? p._id ?? crypto.randomUUID(),
      _id: p._id,
      name: p.name ?? '',
      description: p.description ?? '',
      price: Number(p.price ?? 0),
      category: p.category ?? '',
      image: p.image ?? '',
      active: !!p.active,
    }));

    this.productsSubject.next(products);
  } catch {
//Por si falla el Json Blob
    this.productsSubject.next(FALLBACK_PRODUCTS);
  }
}


  setFilter(filter: Partial<typeof this.filterSubject.value>) {
    this.filterSubject.next({ ...this.filterSubject.value, ...filter });
  }

  async add(product: Product) {
    const next = [product, ...this.productsSubject.value];
    this.productsSubject.next(next);
    await this.save(next);
  }

  async remove(id: string) {
    const next = this.productsSubject.value.filter(p => p.id !== id);
    this.productsSubject.next(next);
    await this.save(next);
  }

  private async save(products: Product[]) {
    await fetch(API_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(products),
    });
  }
}
