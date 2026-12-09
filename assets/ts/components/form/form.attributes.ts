/** Attribute reference for this component. */
export const formAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-checkbox-limit',
    type: 'Presence',
    description: 'Maximum number of checkboxes that may be selected in a group.',
  },
] as const;
