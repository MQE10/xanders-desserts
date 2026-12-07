import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { CATALOG } from './core/data/catalog.generated';

describe('App', () => {
  it('renderiza una tarjeta por cada producto disponible del catálogo', async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    const f = TestBed.createComponent(App);
    await f.whenStable();
    const el = f.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Navidad');
    expect(el.querySelectorAll('app-product-card').length).toBe(CATALOG.filter((p) => p.available).length);
  });
});
