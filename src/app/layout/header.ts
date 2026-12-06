import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { STORE } from '../core/data/store.config';
import { CartService } from '../core/services/cart.service';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="hdr">
      <div class="wrap hdr-in">
        <a class="brand" href="#inicio"><img src="brand/logo.png" alt="" width="44" height="44" /><span>{{ store.name }}</span></a>
        <nav aria-label="Secciones">
          <a href="#chocotones">Chocotones</a><a href="#postres">Postres</a><a href="#light">Light</a><a href="#contacto">Contacto</a>
        </nav>
        <button type="button" class="btn gold" (click)="cart.open.set(true)">Mi pedido ({{ cart.count() }})</button>
      </div>
    </header>
  `,
})
export class Header {
  protected readonly store = STORE;
  protected readonly cart = inject(CartService);
}
