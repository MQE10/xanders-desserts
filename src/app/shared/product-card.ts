import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Product } from '../core/models/product.model';
import { CartService } from '../core/services/cart.service';
import { MoneyPipe } from './money.pipe';
import { QtyStepper } from './qty-stepper';

@Component({
  selector: 'app-product-card',
  imports: [MoneyPipe, QtyStepper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let p = product();
    <article class="card">
      <div class="card-img">
        <img [src]="p.image" [alt]="p.name" loading="lazy" width="400" height="400" />
        @if (p.tags?.includes('por-encargo')) { <span class="badge">Por encargo</span> }
      </div>
      <div class="card-body">
        <h3>{{ p.name }}@if (p.size) { <small> · {{ p.size }}</small> }</h3>
        @if (p.description) { <p class="desc">{{ p.description }}</p> }
        @if (p.nutrition; as n) { <p class="macros"><b>{{ n.protein }} g</b> proteína · {{ n.kcal }} kcal</p> }
        @if (p.options; as opts) {
          @for (o of opts; track o.label) {
            <label class="opt">{{ o.label }}
              <select [value]="option()" (change)="option.set($any($event.target).value)">
                @for (v of o.values; track v) { <option [value]="v">{{ v }}</option> }
              </select>
            </label>
          }
        }
        <div class="card-foot">
          @if (p.price === null) { <span class="price tbc">Precio por confirmar</span> }
          @else { <span class="price">{{ p.price | money }}</span> }
          @if (qty() > 0) { <app-qty-stepper [value]="qty()" (valueChange)="cart.setQty(p.id, $event, option())" /> }
          @else { <button type="button" class="btn" (click)="cart.add(p.id, option())">Agregar</button> }
        </div>
      </div>
    </article>
  `,
})
export class ProductCard {
  protected readonly cart = inject(CartService);
  readonly product = input.required<Product>();
  protected readonly option = signal<string | undefined>(undefined);
  protected readonly qty = computed(() => this.cart.qtyOf(this.product().id, this.option() ?? this.defaultOpt()));
  private defaultOpt = computed(() => this.product().options?.[0]?.values[0]);

  constructor() {
    // la opción por defecto se aplica al primer render
    queueMicrotask(() => this.option.set(this.defaultOpt()));
  }
}
