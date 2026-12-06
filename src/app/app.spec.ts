import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('renderiza el catálogo', async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    const f = TestBed.createComponent(App);
    await f.whenStable();
    const el = f.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Navidad');
    expect(el.querySelectorAll('app-product-card').length).toBe(15);
  });
});
