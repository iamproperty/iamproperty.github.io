/** Attribute reference shared by iam-card and the integration docs. */
export const cardAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      {
        name: 'article-card',
        description: 'Applies the article-card hover treatment when the slotted card link is hovered.',
      },
      { name: 'border-0', description: 'Uses the borderless card treatment and removes its left body padding.' },
      { name: 'card--article', description: 'Uses the compact article layout and hides the trailing arrow.' },
      { name: 'card--plain', description: 'Hides the trailing arrow and applies even top and bottom body padding.' },
      {
        name: 'colour-*',
        description: 'Adds a coloured left border. Use a design system class such as colour-danger.',
      },
    ],
  },
  {
    name: 'data-image',
    type: 'Image URL',
    required: false,
    description: 'Adds a decorative, lazy-loaded image to the card header.',
    onChange: 'Changes the source of an existing header image. Set the attribute initially to render the image.',
  },
  {
    name: 'data-illustration',
    type: 'Image URL',
    required: false,
    description: 'Adds a decorative illustration beside the body content when the card connects.',
  },
  {
    name: 'data-total',
    type: 'String',
    required: false,
    description:
      'Displays a total beneath the body content when the card connects and takes precedence over the total-icon slot.',
  },
  {
    name: 'css',
    type: 'Stylesheet URL',
    required: false,
    description: "Imports an additional stylesheet into the card's shadow DOM when the element is created.",
  },
] as const;

export const cardParts = [
  { name: 'body', description: 'Main content area containing the default slot and secondary actions.' },
  { name: 'details', description: 'Container for content placed in the details slot.' },
  { name: 'footer', description: 'Container for content placed in the footer slot.' },
  { name: 'head', description: 'Header area containing the head slot and any generated image.' },
  { name: 'image', description: 'Decorative header image created when data-image is supplied.' },
  { name: 'secondary', description: 'Slot for secondary actions in the card body.' },
] as const;
