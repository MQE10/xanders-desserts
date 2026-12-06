import { ChangeDetectionStrategy, Component } from '@angular/core';
import { STORE } from '../core/data/store.config';
import { CATALOG } from '../core/data/catalog.generated';
import { ProductCard } from '../shared/product-card';

@Component({
  selector: 'app-home',
  imports: [ProductCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero" id="inicio">
      <div class="wrap hero-in">
        <div>
          <span class="badge red">Navidad</span>
          <h1>¡Endulza tu Navidad con nuestros deliciosos chocotones!</h1>
          <p class="script">{{ store.slogan }}</p>
          <p>Mini Bs 25 · Mediano Bs 60 · Grande Bs 85 · {{ store.byOrderNotice.toLowerCase() }}.</p>
          <a class="btn gold" href="#chocotones">Haz tu pedido</a>
        </div>
        <img src="img/foto-chocotones-marca.webp" alt="Chocotones Xander's Desserts" width="548" height="600" />
      </div>
    </section>

    <section class="sec" id="chocotones">
      <div class="wrap">
        <h2>Chocotones <span class="badge red">Por encargo</span></h2>
        <p class="lead">{{ store.christmasClosing }}</p>
        <div class="grid">@for (p of chocotones; track p.id) { <app-product-card [product]="p" /> }</div>
      </div>
    </section>

    <section class="sec alt" id="postres">
      <div class="wrap">
        <h2>Postres clásicos</h2>
        <p class="lead">Precio por confirmar. Puedes agregarlos a tu pedido y te confirmamos el precio al enviarlo.</p>
        <div class="grid">@for (p of postres; track p.id) { <app-product-card [product]="p" /> }</div>
      </div>
    </section>

    <section class="sec" id="light">
      <div class="wrap">
        <h2>Línea Light</h2>
        <p class="lead">Alto en proteína, sin azúcar refinada, ingredientes naturales, ideal post entrenamiento.</p>
        <div class="grid">@for (p of light; track p.id) { <app-product-card [product]="p" /> }</div>
      </div>
    </section>

    <section class="sec alt" id="como-pedir">
      <div class="wrap">
        <h2>Cómo pedir</h2>
        <ol class="steps">
          <li><b>1. Elige</b> tus productos y cantidades.</li>
          <li><b>2. Envía</b> tu pedido por WhatsApp.</li>
          <li><b>3. Confirmamos</b> precio y entrega contigo.</li>
        </ol>
        <ul class="perks">
          <li>🌿 Ingredientes naturales</li><li>💚 Hecho con dedicación</li><li>✨ Calidad y frescura</li><li>🤝 Apoya tu emprendimiento</li>
        </ul>
      </div>
    </section>
  `,
})
export class Home {
  protected readonly store = STORE;
  private by = (c: string) => CATALOG.filter((p) => p.available && p.category === c);
  protected readonly chocotones = this.by('chocotones');
  protected readonly postres = this.by('postres');
  protected readonly light = this.by('light');
}
