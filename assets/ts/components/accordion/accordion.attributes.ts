/** Attribute reference for this component. Review inferred entries before using them as API documentation. */
export const accordionAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'accordion--keep-open', description: 'Allows more than one accordion item to stay open at a time.' },
    ],
  },
] as const;
