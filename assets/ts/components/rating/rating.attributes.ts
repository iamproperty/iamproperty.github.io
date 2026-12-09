/** Attribute reference for this component. Review inferred entries before using them as API documentation. */
export const ratingAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'rating--lg', description: 'Uses the large rating size.' },
      { name: 'rating--sm', description: 'Uses the small rating size.' },
    ],
  },
] as const;
