/** Attribute reference for this component. */
export const videoModalAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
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
