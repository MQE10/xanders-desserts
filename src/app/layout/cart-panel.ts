import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { STORE } from '../core/data/store.config';
import { CartService } from '../core/services/cart.service';
import { WhatsappService } from '../core/services/whatsapp.service';
import { MoneyPipe } from '../shared/money.pipe';
import { QtyStepper } from '../shared/qty-stepper';

@Component({
  selector: 'app-cart-panel',
  imports: [FormsModule, MoneyPipe, QtyStepper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (cart.open()) {
      <div class="overlay" (click)="cart.open.set(false)"></div>
      <aside class="drawer" role="dialog" aria-modal="true" aria-label="Mi pedido">
        <div class="drawer-head">
          <h2>Mi pedido ({{ cart.count() }})</h2>
          <button type="button" class="x" (click)="cart.open.set(false)" aria-label="Cerrar">✕</button>
        </div>
        <div class="drawer-body">
          @for (l of cart.lines(); track l.key) {
            <div class="line">
              <img [src]="l.product.image" alt="" width="56" height="56" />
              <div class="line-info">
                <b>{{ l.product.name }}</b>
                @if (l.option) { <small>{{ l.product.options?.[0]?.label }}: {{ l.option }}</small> }
                <span class="price" [class.tbc]="l.subtotal === null">{{ l.subtotal === null ? 'precio por confirmar' : (l.subtotal | money) }}</span>
              </div>
              <app-qty-stepper [value]="l.qty" (valueChange)="cart.setQty(l.product.id, $event, l.option)" />
            </div>
          } @empty {
            <p class="empty">Aún no agregaste productos.</p>
          }
          @if (cart.lines().length) {
            <div class="total">
              @if (cart.hasPriced()) {
                <span>{{ cart.hasUnpriced() ? 'Total parcial' : 'Total' }}</span>
                <b>{{ cart.total() | money }}@if (cart.hasUnpriced()) { <small> + productos por confirmar</small> }</b>
              }
            </div>
            <form (submit)="$event.preventDefault()">
              <label>Nombre<input name="name" [(ngModel)]="name" autocomplete="name" /></label>
              <label>Fecha de entrega<input name="date" type="date" [(ngModel)]="date" /></label>
              <label>Nota (opcional)<textarea name="note" rows="2" [(ngModel)]="note"></textarea></label>
            </form>
            <p class="hint">{{ store.byOrderNotice }}. El total es referencial y se confirma por WhatsApp.</p>
            @if (tooLong()) { <p class="warn">El pedido es muy largo; considera dividirlo en dos mensajes.</p> }
          }
        </div>
        <div class="drawer-foot">
          <button type="button" class="btn wa" [disabled]="!cart.lines().length" (click)="send()">Enviar pedido por WhatsApp</button>
          @if (cart.lines().length) { <button type="button" class="link" (click)="cart.clear()">Vaciar pedido</button> }
        </div>
      </aside>
    }
  `,
})
export class CartPanel {
  protected readonly cart = inject(CartService);
  private readonly wa = inject(WhatsappService);
  protected readonly store = STORE;
  protected name = '';
  protected date = '';
  protected note = '';
  protected readonly tooLong = signal(false);

  private url(): string | null {
    return this.wa.buildUrl(this.cart.lines(), { name: this.name, date: this.date, note: this.note });
  }

  protected send(): void {
    const url = this.url();
    if (!url) return;
    this.tooLong.set(decodeURIComponent(url.split('?text=')[1]).length > STORE.maxMessageLength);
    window.open(url, '_blank', 'noopener');
  }
}
