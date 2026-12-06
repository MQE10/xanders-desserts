import { Injectable } from '@angular/core';
import { STORE } from '../data/store.config';
import { formatMoney } from '../../shared/money.pipe';
import { CartLine } from './cart.service';

export interface OrderInfo { name?: string; date?: string; note?: string }

/** yyyy-mm-dd -> dd/mm */
export function formatDate(iso?: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  return m ? `${m[3]}/${m[2]}` : (iso ?? '');
}

@Injectable({ providedIn: 'root' })
export class WhatsappService {
  buildMessage(lines: CartLine[], info: OrderInfo = {}): string {
    const out: string[] = ["¡Hola Xander's Desserts! Quisiera hacer este pedido:", ''];
    let total = 0;
    let unpriced = false;
    for (const l of lines) {
      const size = l.product.size ? ` (${l.product.size})` : '';
      const opt = l.option ? ` (${l.product.options?.[0]?.label.toLowerCase() ?? 'opción'}: ${l.option.toLowerCase()})` : '';
      const price = l.subtotal === null ? 'precio por confirmar' : formatMoney(l.subtotal);
      if (l.subtotal === null) unpriced = true; else total += l.subtotal;
      out.push(`- ${l.product.name}${size}${opt} x${l.qty} — ${price}`);
    }
    out.push('');
    const anyPriced = lines.some((l) => l.subtotal !== null);
    if (anyPriced) {
      out.push(unpriced ? `*Total parcial:* ${formatMoney(total)} (+ productos por confirmar)` : `*Total:* ${formatMoney(total)}`);
      out.push('');
    }
    if (info.name?.trim()) out.push(`*Nombre:* ${info.name.trim()}`);
    if (info.date) out.push(`*Para el:* ${formatDate(info.date)}`);
    if (info.note?.trim()) out.push(`*Nota:* ${info.note.trim()}`);
    if (info.name?.trim() || info.date || info.note?.trim()) out.push('');
    out.push('¡Gracias!');
    return out.join('\n');
  }

  /** `null` si no hay ítems. */
  buildUrl(lines: CartLine[], info: OrderInfo = {}): string | null {
    if (!lines.length) return null;
    return this.urlFor(this.buildMessage(lines, info));
  }

  urlFor(text: string): string {
    return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`;
  }

}
