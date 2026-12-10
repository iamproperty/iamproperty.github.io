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

export const ratingSlots = [
  { name: '', description: 'A number input, range input or select that holds the rating value.' },
] as const;

export const ratingCssVariables = [
  { name: '--fill-colour', description: 'Sets the colour used to fill the selected rating marks.' },
  { name: '--mask', description: 'Overrides the SVG mask used for filled rating marks.', manual: true },
  { name: '--mask-default', description: 'Sets the fallback SVG mask for filled rating marks.' },
  { name: '--outline', description: 'Overrides the SVG mask used for rating outlines.', manual: true },
  { name: '--outline-default', description: 'Sets the fallback SVG mask for the outlines of rating marks.' },
  { name: '--star-size', description: 'Sets the size of each rating mark.' },
] as const;
