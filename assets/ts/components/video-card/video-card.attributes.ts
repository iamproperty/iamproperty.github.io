/** Attribute reference for this component. */
export const videoCardAttributes = [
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
      { name: 'modal--lg', description: 'Uses the larger dialog width at supported viewport widths.' },
      { name: 'modal--sm', description: 'Uses the smaller dialog width at supported viewport widths.' },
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
    onChange: 'Updates the source of an existing header image.',
  },
  {
    name: 'data-total',
    type: 'String',
    description: 'Displays a total beneath the card body.',
  },
  {
    name: 'data-vimeo',
    type: 'String',
    description: 'Vimeo video ID used to load the video.',
  },
  {
    name: 'data-youtube',
    type: 'String',
    description: 'YouTube video ID used to load the video.',
  },
  {
    name: 'id',
    type: 'String',
    description: 'Identifies the video component when associating it with a player or controls.',
  },
] as const;

export const videoCardParts = [
  { name: 'body', description: 'Main content area containing the default slot and secondary actions.' },
  { name: 'details', description: 'Container for content placed in the details slot.' },
  { name: 'footer', description: 'Container for content placed in the footer slot.' },
  {
    name: 'head',
    description: 'Header area below the card body by default. Add video-card--top to put it above the body.',
  },
  { name: 'image', description: 'Decorative header image created when data-image is supplied.' },
  { name: 'secondary', description: 'Slot for secondary actions in the card body.' },
] as const;
