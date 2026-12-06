import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-qty-stepper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="qs">
      <button type="button" (click)="valueChange.emit(value() - 1)" aria-label="Quitar uno">−</button>
      <span aria-live="polite">{{ value() }}</span>
      <button type="button" (click)="valueChange.emit(value() + 1)" [disabled]="value() >= 99" aria-label="Agregar uno">+</button>
    </div>
  `,
})
export class QtyStepper {
  readonly value = input.required<number>();
  readonly valueChange = output<number>();
}
