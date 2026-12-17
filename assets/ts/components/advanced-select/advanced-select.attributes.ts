/** Attribute reference for this component. */
export const advancedSelectAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'value',
    type: 'String',
    description: 'Sets the initial selection, taking precedence over the slotted input value when supplied.',
  },
] as const;

export const advancedSelectSlots = [
  { name: '', description: 'Form control that opens the advanced selection list.' },
  { name: 'datalist', description: 'The options list associated with the form control.' },
  { name: 'suffix', description: 'Custom content marked with the suffix class, displayed beside the form control.' },
] as const;

export const advancedSelectEvents = [
  { name: 'close-button-pressed', description: 'The control is cleared with its close button.' },
  {
    name: 'update-value',
    description: 'An option is selected or the value is cleared.',
    detail: 'value: the option value. text: its display text. Both are empty when cleared.',
  },
] as const;
