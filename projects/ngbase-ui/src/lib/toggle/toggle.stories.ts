import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { BaseUIToggleDemoComponent } from './toggle-demo.component';
import { NgToggleDirective } from './toggle.directive';

const meta: Meta<BaseUIToggleDemoComponent> = {
  title: 'BaseUI/Toggle',
  component: BaseUIToggleDemoComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule, NgToggleDirective],
    }),
  ],
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: {
        transform: (code: string, storyContext: any) => {
          const { value, pressed, disabled, focusableWhenDisabled } = storyContext.args;

          const attrs = [
            'ngToggle',
            value ? `value="${value}"` : '',
            pressed ? '[pressed]="true"' : '',
            disabled ? 'disabled' : '',
            focusableWhenDisabled ? '[focusableWhenDisabled]="true"' : '',
            '(onPressedChange)="handlePressedChange($event)"',
          ]
            .filter(Boolean)
            .join(' ');

          // Using @if syntax in the snippet to reflect modern Angular patterns
          return `
<button ${attrs}>
  @if (pressed) {
    <!-- Heart Filled Icon -->
    <svg>...</svg>
  } @else {
    <!-- Heart Outline Icon -->
    <svg>...</svg>
  }
</button>`.trim();
        },
      },
    },
  },
  argTypes: {
    value: {
      control: 'text',
      description: 'Unique identifier for Toggle Groups',
    },
    pressed: { control: 'boolean' },
    disabled: { control: 'boolean' },
    focusableWhenDisabled: { control: 'boolean' },
    handlePressedChange: {
      control: false,
      description: 'Callback fired when the pressed state is changed.',
      table: {
        category: 'Outputs',
        type: {
          summary: '(event: { pressed: boolean; eventDetails: ToggleChangeEventDetails }) => void',
        },
      },
    },
  },
};

export default meta;
type Story = StoryObj<BaseUIToggleDemoComponent>;

export const Default: Story = {
  args: {
    value: 'favorite-1',
    pressed: false,
    disabled: false,
  },
};

export const Pressed: Story = {
  args: {
    value: 'favorite-1',
    pressed: true,
  },
};

export const Disabled: Story = {
  args: {
    value: 'favorite-1',
    pressed: false,
    disabled: true,
  },
};

export const PressedDisabled: Story = {
  args: {
    value: 'favorite-1',
    pressed: true,
    disabled: true,
  },
};

export const Playground: Story = {
  args: {
    value: 'playground-toggle',
    pressed: false,
    disabled: false,
    focusableWhenDisabled: true,
  },
};
