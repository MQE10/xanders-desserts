import { Pipe, PipeTransform } from '@angular/core';

/** "Bs 120" o "Bs 12,50". */
export function formatMoney(value: number | null | undefined): string {
  const n = value ?? 0;
  const s = Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ',');
  return `Bs ${s}`;
}

@Pipe({ name: 'money' })
export class MoneyPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    return formatMoney(value);
  }
}
