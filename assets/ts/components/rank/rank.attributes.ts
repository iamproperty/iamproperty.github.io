/** Attribute reference for this component. */
export const rankAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [{ name: 'rank--trophy', description: 'Shows a trophy for the first-place rank.' }],
  },
  {
    name: 'data-position',
    type: 'String',
    description: 'Sets the ranking position displayed in the component.',
  },
  {
    name: 'data-title',
    type: 'String',
    description: 'Sets the title accompanying the ranking position.',
  },
] as const;

export const rankParts = [
  { name: 'base', description: 'Base of the trophy graphic in the trophy layout.' },
  { name: 'position', description: 'Text displaying the rank position in the trophy layout.' },
  { name: 'rank', description: 'Container for the rank graphic and its position.' },
  { name: 'title', description: "Area that displays the rank's title and subtitle when supplied." },
  { name: 'wrapper', description: 'Outer layout that groups the rank graphic and accompanying text.' },
] as const;

export const rankSlots = [{ name: '', description: 'Rank position displayed in the trophy graphic.' }] as const;
