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
