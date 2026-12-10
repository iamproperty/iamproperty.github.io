/** Attribute reference for this component. */
export const buttonAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-copy-text',
    type: 'String',
    description: 'Text copied to the clipboard when the button is clicked.',
  },
] as const;

export const buttonSlots = [{ name: '', description: 'Content displayed by the button.' }] as const;
