import { ChangeDetectionStrategy, Component } from '@angular/core';
import { STORE } from '../core/data/store.config';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="ftr" id="contacto">
      <div class="wrap">
        <img src="brand/logo.png" alt="Logo {{ store.name }}" width="72" height="72" />
        <p class="script">{{ store.slogan }}</p>
        <p>{{ store.tagline }}</p>
        <p>📦 {{ store.byOrderNotice }} — {{ store.phoneDisplay }}</p>
        <p class="social">
          <a [href]="store.instagram.url" target="_blank" rel="noopener">Instagram {{ store.instagram.handle }}</a>
          <a [href]="store.tiktok.url" target="_blank" rel="noopener">TikTok {{ store.tiktok.handle }}</a>
          <a [href]="store.instagramLight.url" target="_blank" rel="noopener">Línea Light {{ store.instagramLight.handle }}</a>
        </p>
        <small>© {{ store.name }}</small>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly store = STORE;
}
