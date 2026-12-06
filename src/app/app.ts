import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Header } from './layout/header';
import { Footer } from './layout/footer';
import { CartPanel } from './layout/cart-panel';
import { Home } from './pages/home';

@Component({
  selector: 'app-root',
  imports: [Header, Home, Footer, CartPanel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<app-header /><main><app-home /></main><app-footer /><app-cart-panel />`,
})
export class App {}
