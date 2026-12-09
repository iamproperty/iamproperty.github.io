/** Attribute reference for this component. */
export const contentAttributes = [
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
  {
    name: 'data-title-class',
    type: 'String',
    description: 'Adds CSS classes to the title rendered from the remote content.',
  },
  {
    name: 'data-title-tag',
    type: 'String',
    description: 'Chooses the HTML element used to render the remote content title.',
  },
  {
    name: 'data-transform',
    type: 'String',
    description: 'Chooses the element that wraps the returned content.',
  },
  {
    name: 'data-url',
    type: 'String',
    description: 'URL used to fetch the content.',
  },
] as const;
