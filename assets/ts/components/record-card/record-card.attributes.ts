/** Attribute reference for this component. */
export const recordCardAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'border-0', description: 'Uses the borderless card treatment and removes its left body padding.' },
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
    name: 'data-avatar',
    type: 'String',
    description: 'URL of the avatar displayed in the card header.',
  },
  {
    name: 'data-image',
    type: 'String',
    description: 'URL of the decorative header image.',
    onChange: 'Updates the source of an existing header image.',
  },
  {
    name: 'data-total',
    type: 'String',
    description: 'Displays a total beneath the card body.',
  },
] as const;

export const recordCardParts = [
  { name: 'avatar', description: 'Avatar image added to the header when data-avatar is supplied.' },
  { name: 'body', description: 'Main content area containing the default slot and secondary actions.' },
  { name: 'details', description: 'Container for content placed in the details slot.' },
  { name: 'footer', description: 'Container for content placed in the footer slot.' },
  { name: 'head', description: 'Header area containing the head slot and any generated image.' },
  { name: 'image', description: 'Decorative header image created when data-image is supplied.' },
  { name: 'secondary', description: 'Slot for secondary actions in the card body.' },
] as const;
