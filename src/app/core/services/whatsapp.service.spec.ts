import { WhatsappService } from './whatsapp.service';
import { CartLine } from './cart.service';
import { CATALOG } from '../data/catalog.generated';

const p = (id: string) => CATALOG.find((x) => x.id === id)!;
const line = (id: string, qty: number, option?: string): CartLine => {
  const product = p(id);
  return { key: id, product, qty, option, subtotal: product.price === null ? null : product.price * qty };
};

describe('WhatsappService', () => {
  const svc = new WhatsappService();

  it('no genera URL con 0 ítems', () => {
    expect(svc.buildUrl([])).toBeNull();
  });

  it('suma total parcial y marca ítems sin precio', () => {
    const msg = svc.buildMessage([line('chocoton-mediano', 2), line('pack-navideno', 1, 'Rojo'), line('limon', 6)], { name: 'Ana', date: '2026-12-24', note: 'sin nueces' });
    expect(msg).toContain('Chocotón Mediano (600 g) x2 — Bs 120');
    expect(msg).toContain('Pack Navideño (lazo: rojo) x1 — Bs 80');
    expect(msg).toContain('Limón x6 — precio por confirmar');
    expect(msg).toContain('*Total parcial:* Bs 200 (+ productos por confirmar)');
    expect(msg).toContain('*Para el:* 24/12');
  });

  it('total completo y sin total si nada tiene precio', () => {
    expect(svc.buildMessage([line('chocoton-mini', 2)])).toContain('*Total:* Bs 50');
    expect(svc.buildMessage([line('limon', 1)])).not.toContain('Total');
  });

  it('no usa emojis (se corrompen en WhatsApp Desktop)', () => {
    expect(svc.buildMessage([line('chocoton-mini', 1)], { name: 'Ana' })).not.toMatch(/[\u{1F000}-\u{1FFFF}\u2600-\u27BF]/u);
  });

  it('codifica ñ, tildes, & y saltos de línea', () => {
    const url = svc.buildUrl([line('chocoton-mini', 1)], { note: 'ñandú & café' })!;
    expect(url.startsWith('https://wa.me/59175003276?text=')).toBe(true);
    expect(url).toContain('%0A');
    expect(url).toContain('%C3%B1and%C3%BA%20%26%20caf%C3%A9');
    expect(url).not.toContain(' ');
  });
});
