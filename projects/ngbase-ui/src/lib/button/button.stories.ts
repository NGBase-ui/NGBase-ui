import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { BaseUIButtonDemoComponent } from './button-demo.component';
import { NgButtonDirective } from './button.directive';

const meta: Meta<BaseUIButtonDemoComponent> = {
  title: 'BaseUI/Button',
  component: BaseUIButtonDemoComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [CommonModule, NgButtonDirective],
    }),
  ],
  parameters: {
    docs: {
      source: {
        transform: (code: string, storyContext: any) => {
          const { tag, label, disabled, focusableWhenDisabled, pressed } = storyContext.args;

          const attrs = [
            'ngButton',
            disabled ? 'disabled' : '',
            focusableWhenDisabled ? '[focusableWhenDisabled]="true"' : '',
            // ONLY show [pressed] if it is true or explicitly false (for toggle buttons)
            // If it's null, we treat it as a standard button and hide the attribute
            pressed === true || pressed === false ? `[pressed]="${pressed}"` : '',
          ]
            .filter(Boolean)
            .join(' ');

          return `<${tag} ${attrs}>${label}</${tag}>`;
        },
      },
    },
  },
  argTypes: {
    disabled: { control: 'boolean' },
    focusableWhenDisabled: { control: 'boolean' },
    pressed: { control: 'boolean' },
    label: { control: 'text' },
    tag: {
      control: 'select',
      options: ['button', 'a', 'div'],
    },
  },
};

export default meta;
type Story = StoryObj<BaseUIButtonDemoComponent>;

export const Default: Story = {
  args: {
    label: 'Click me',
    disabled: false,
    focusableWhenDisabled: false,
    pressed: null,
    tag: 'button',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled',
    disabled: true,
    focusableWhenDisabled: false,
    tag: 'button',
  },
};

export const FocusableDisabled: Story = {
  args: {
    label: 'Focusable Disabled',
    disabled: true,
    focusableWhenDisabled: true,
    tag: 'button',
  },
};

export const Toggle: Story = {
  args: {
    label: 'Pressed',
    pressed: true,
    tag: 'button',
  },
};

export const AsAnchor: Story = {
  args: {
    label: 'Anchor Button',
    tag: 'a',
  },
};

export const AsDiv: Story = {
  args: {
    label: 'Div Button',
    tag: 'div',
  },
};

export const Playground: Story = {
  args: {
    label: 'Playground',
    disabled: false,
    focusableWhenDisabled: false,
    pressed: false,
    tag: 'button',
  },
};

export const States: Story = {
  parameters: {
    docs: {
      source: {
        // Override the global transform for this specific static story
        code: `
<div style="display:flex; gap:12px;">
  <button ngButton>Default</button>
  <button ngButton disabled>Disabled</button>
  <button ngButton data-active>Active State</button>
</div>`,
      },
    },
  },
  render: () => ({
    template: `
      <div style="display:flex; gap:12px; flex-wrap:wrap;">
        <button ngButton>Default</button>
        <button ngButton disabled>Disabled</button>
        <button ngButton data-active>Active State</button>
        <button ngButton data-focus>Focus State</button>
      </div>
    `,
  }),
};
