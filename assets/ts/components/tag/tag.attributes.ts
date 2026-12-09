/** Attribute reference for this component. */
export const tagAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-name',
    type: 'String',
    description: 'Sets the input name for options returned by the remote tag search.',
  },
  {
    name: 'data-url',
    type: 'String',
    description: 'URL used to fetch matching tag options as the user searches.',
  },
] as const;

export const tagParts = [
  { name: 'dropdown', description: "Panel that displays the tag's available options." },
] as const;
