import { Component, input } from '@angular/core';
import { NgButtonDirective } from './button.directive';

@Component({
  selector: 'baseui-button-demo',
  standalone: true,
  imports: [NgButtonDirective],
  template: `
    @switch (tag()) {
      @case ('a') {
        <a
          ngButton
          href="javascript:void(0)"
          [disabled]="disabled()"
          [focusableWhenDisabled]="focusableWhenDisabled()"
          [pressed]="pressed()"
          (press)="handlePress()"
        >
          {{ label() }}
        </a>
      }
      @case ('div') {
        <div
          ngButton
          [disabled]="disabled()"
          [focusableWhenDisabled]="focusableWhenDisabled()"
          [pressed]="pressed()"
          (press)="handlePress()"
        >
          {{ label() }}
        </div>
      }
      @default {
        <button
          ngButton
          [type]="'button'"
          [disabled]="disabled()"
          [focusableWhenDisabled]="focusableWhenDisabled()"
          [pressed]="pressed()"
          (press)="handlePress()"
        >
          {{ label() }}
        </button>
      }
    }
  `,
  styles: [
    `
      /* Basic reset to make div/a look like a button for the demo */
      [ngButton] {
        display: inline-flex;
        align-items: center;
        padding: 8px 16px;
        cursor: pointer;
        user-select: none;
        text-decoration: none;
        border: 1px solid #ccc;
        background: #efefef;
        color: black;
        font-family: sans-serif;
      }
      [ngButton][data-disabled] {
        cursor: not-allowed;
        opacity: 0.5;
      }
      [ngButton][data-hover] {
        background: #e5e5e5;
      }
      [ngButton][data-active] {
        background: #d5d5d5;
      }
      [ngButton][data-focus-visible] {
        outline: 2px solid blue;
      }
    `,
  ],
})
export class BaseUIButtonDemoComponent {
  label = input('Button');
  disabled = input(false);
  focusableWhenDisabled = input(false);
  pressed = input<boolean | null>(null);

  tag = input<'button' | 'a' | 'div'>('button');

  handlePress() {
    console.log('Button Pressed');
  }
}
