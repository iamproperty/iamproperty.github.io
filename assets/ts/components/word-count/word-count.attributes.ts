/** Attribute reference for this component. */
export const wordCountAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-character',
    type: 'Presence',
    description: 'Counts characters instead of words.',
  },
  {
    name: 'data-max',
    type: 'String',
    description: 'Sets the maximum count shown alongside the word or character count.',
  },
] as const;

export const wordCountSlots = [{ name: '', description: 'The text field whose value is counted.' }] as const;
