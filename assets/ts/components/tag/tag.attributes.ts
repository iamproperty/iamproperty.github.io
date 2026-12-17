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

export const tagSlots = [
  { name: '', description: 'Selectable tag options shown in the dropdown.' },
  { name: 'checked', description: 'Content displayed as the selected tag.' },
] as const;

export const tagEvents = [
  {
    name: 'tag-changed',
    description: 'The user selects another tag.',
    detail: 'value and title identify the selected tag.',
  },
] as const;

export const tagCssVariables = [
  { name: '--display-panel', description: 'Controls whether the options panel is displayed.' },
] as const;
