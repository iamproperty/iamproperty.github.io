/** Attribute reference for this component. */
export const splitButtonAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'css',
    type: 'String',
    description: "URL of an additional stylesheet imported into the component's shadow DOM.",
  },
] as const;

export const splitButtonParts = [
  { name: 'dropdown', description: 'Secondary button that opens the additional actions.' },
] as const;
