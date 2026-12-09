/** Attribute reference for this component. */
export const filterCardAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'border-0', description: 'Uses the borderless card treatment and removes its left body padding.' },
      { name: 'card--flag', description: 'Adds a flag in the top-right corner of the card.' },
      { name: 'card--has-icon', description: 'Adjusts the card spacing for icon content.' },
      { name: 'card--plain', description: 'Hides the trailing arrow and applies even top and bottom body padding.' },
      {
        name: 'colour-*',
        description: 'Uses a design system colour class, such as colour-danger, to set the component accent.',
      },
    ],
  },
  {
    name: 'css',
    type: 'String',
    description: "URL of an additional stylesheet imported into the component's shadow DOM.",
  },
  {
    name: 'data-image',
    type: 'String',
    description: 'URL of the decorative header image.',
  },
  {
    name: 'data-total',
    type: 'String',
    description: 'Shows the numeric total in the filter card and updates it when the attribute changes.',
    onChange: 'Creates or updates the total displayed in the card body.',
  },
] as const;

export const filterCardParts = [
  { name: 'body', description: 'Main content area containing the default slot and secondary actions.' },
  { name: 'details', description: 'Container for content placed in the details slot.' },
  { name: 'footer', description: 'Container for content placed in the footer slot.' },
  { name: 'head', description: 'Header area containing the head slot and any generated image.' },
  { name: 'image', description: 'Decorative header image created when data-image is supplied.' },
  { name: 'secondary', description: 'Slot for secondary actions in the card body.' },
] as const;
