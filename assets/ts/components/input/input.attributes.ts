/** Attribute reference for this component. */
export const inputAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-allowed-days',
    type: 'String',
    description: 'Comma-separated list of day values used to restrict a date or date-time input.',
  },
  {
    name: 'data-currency',
    type: 'Presence',
    description: 'Enables the currency prefix icon for the input.',
  },
  {
    name: 'data-duplicate',
    type: 'String',
    description: 'Name or ID of another input whose value is kept in sync with this input.',
  },
  {
    name: 'data-prefix-icon',
    type: 'String',
    description: 'Font Awesome icon name displayed before the input.',
  },
  {
    name: 'data-prefix-weight',
    type: 'String',
    description: 'Font Awesome style for the prefix icon, such as regular.',
  },
  {
    name: 'data-suffix-icon',
    type: 'String',
    description: 'Font Awesome icon name displayed after the input.',
  },
  {
    name: 'data-suffix-weight',
    type: 'String',
    description: 'Font Awesome style for the suffix icon, such as regular.',
  },
] as const;

export const inputParts = [
  { name: 'input-wrapper', description: 'Default slot that receives the form control.' },
  { name: 'prefix', description: 'Wrapper for content displayed before the form control.' },
  { name: 'suffix', description: 'Slot for content displayed after the form control.' },
  { name: 'wrapper', description: 'Layout container for the form control and its prefix and suffix.' },
] as const;
