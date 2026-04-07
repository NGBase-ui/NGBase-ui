import { Directive, input, output, signal, computed, effect } from '@angular/core';

export interface ToggleChangeEventDetails {
  originalEvent: Event;
}

@Directive({
  selector: '[ngToggle]',
  standalone: true,
  host: {
    '[attr.role]': '"switch"',
    '[attr.aria-checked]': 'state()',
    '[attr.aria-disabled]': 'disabled()',
    '[attr.tabindex]': 'tabIndex()',
    '[attr.data-disabled]': 'disabled() ? "" : null',
    '[attr.data-pressed]': 'state() ? "" : null',
    '(click)': 'onClick($event)',
    '(keydown)': 'onKeydown($event)',
    '(keyup)': 'onKeyup($event)',
    '[attr.value]': 'value()',
  },
})
export class NgToggleDirective {
  // ===== Inputs =====
  value = input<string | undefined>(undefined);
  pressed = input(false);
  disabled = input(false);
  focusableWhenDisabled = input(false);

  // ===== Outputs (Base UI Aligned) =====
  onPressedChange = output<{
    pressed: boolean;
    eventDetails: ToggleChangeEventDetails;
  }>();

  pressStart = output<void>();
  pressEnd = output<void>();

  // Internal state to allow mutation
  protected state = signal(false);

  constructor() {
    effect(
      () => {
        this.state.set(this.pressed());
      },
      { allowSignalWrites: true },
    );
  }

  tabIndex = computed(() => (this.disabled() && !this.focusableWhenDisabled() ? -1 : 0));

  onClick(event: Event) {
    if (this.disabled()) return;
    this.toggle(event);
  }

  onKeydown(event: KeyboardEvent) {
    if (this.disabled()) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.pressStart.emit();
    }
  }

  onKeyup(event: KeyboardEvent) {
    if (this.disabled()) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.toggle(event);
      this.pressEnd.emit();
    }
  }

  private toggle(originalEvent: Event) {
    const nextPressed = !this.state();
    this.state.set(nextPressed);

    this.onPressedChange.emit({
      pressed: nextPressed,
      eventDetails: { originalEvent },
    });
  }
}
