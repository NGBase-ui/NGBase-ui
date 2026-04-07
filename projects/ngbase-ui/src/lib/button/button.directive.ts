import { Directive, input, output, ElementRef, computed, signal, inject } from '@angular/core';

@Directive({
  selector: '[ngButton]',
  standalone: true,
  host: {
    // Accessibility & Roles
    '[attr.role]': 'role()',
    '[attr.aria-disabled]': 'disabled() ? "true" : null',
    '[attr.aria-pressed]': 'pressed() !== null ? String(pressed()) : null',
    '[attr.disabled]': '(isNativeButton() && disabled()) ? "" : null',
    '[attr.tabindex]': 'tabindex()',

    // Data Attributes (States)
    '[attr.data-disabled]': 'disabled() ? "" : null',
    '[attr.data-hover]': 'isHovered() ? "" : null',
    '[attr.data-active]': 'isActive() ? "" : null',
    '[attr.data-focus]': 'isFocused() ? "" : null',
    '[attr.data-focus-visible]': 'isFocusVisible() ? "" : null',
    '[attr.data-pressed]': 'pressed() ? "" : null',

    // Styles & Events
    '[style.pointer-events]': 'disabled() ? "none" : null',
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()',
    '(mousedown)': 'onMouseDown()',
    '(mouseup)': 'onMouseUp()',
    '(focus)': 'onFocus()',
    '(blur)': 'onBlur()',
    '(keydown)': 'onKeydown($event)',
    '(keyup)': 'onKeyup($event)',
    '(click)': 'onClick($event)',
  },
})
export class NgButtonDirective {
  private el = inject(ElementRef<HTMLElement>);

  // ===== Inputs =====
  disabled = input(false);
  focusableWhenDisabled = input(false);
  pressed = input<boolean | null>(null);

  // ===== Outputs =====
  press = output<void>();
  pressStart = output<void>();
  pressEnd = output<void>();

  // ===== Signals & State =====
  private isHovered = signal(false);
  private isFocused = signal(false);
  private isFocusVisible = signal(false);
  private isActive = signal(false);

  protected isNativeButton = computed(() => this.el.nativeElement.tagName === 'BUTTON');
  protected isAnchor = computed(() => this.el.nativeElement.tagName === 'A');

  protected role = computed(() => {
    return this.isNativeButton() || this.isAnchor() ? null : 'button';
  });

  protected tabindex = computed(() => {
    if (this.disabled() && !this.focusableWhenDisabled()) return -1;
    if (this.isNativeButton()) return null;
    return 0;
  });

  // ===== Event Handlers =====

  onMouseEnter() {
    if (!this.disabled()) this.isHovered.set(true);
  }

  onMouseLeave() {
    this.isHovered.set(false);
    this.isActive.set(false);
  }

  onMouseDown() {
    if (this.disabled()) return;
    this.isActive.set(true);
    this.pressStart.emit();
  }

  onMouseUp() {
    if (this.disabled()) return;
    this.isActive.set(false);
    this.pressEnd.emit();
    this.press.emit();
  }

  onFocus() {
    this.isFocused.set(true);
  }

  onBlur() {
    this.isFocused.set(false);
    this.isFocusVisible.set(false);
  }

  onKeydown(event: KeyboardEvent) {
    if (this.disabled()) return;

    // Detect keyboard focus (simplified logic)
    this.isFocusVisible.set(true);

    if (this.isNativeButton()) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.isActive.set(true);
      this.pressStart.emit();
    }
  }

  onKeyup(event: KeyboardEvent) {
    if (this.disabled() || this.isNativeButton()) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.isActive.set(false);
      this.pressEnd.emit();
      this.press.emit();
    }
  }

  onClick(event: Event) {
    if (this.disabled()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
}
