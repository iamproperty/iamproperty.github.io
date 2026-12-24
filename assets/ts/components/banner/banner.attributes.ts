/** Attribute reference for this component. */
export const bannerAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'bg-danger', description: 'Uses the danger background colour.' },
      { name: 'bg-dark', description: 'Uses the dark background colour.' },
      { name: 'bg-primary', description: 'Uses the primary background colour.' },
      { name: 'gradient-primary', description: 'Uses the primary gradient background.' },
    ],
  },
  {
    name: 'data-image',
    type: 'String',
    description: 'URL of the background image shown in the banner.',
  },
] as const;

export const bannerSlots = [
  { name: '', description: 'Main text and content of the banner.' },
  { name: 'buttons', description: "Links or buttons displayed in the banner's action area." },
] as const;
