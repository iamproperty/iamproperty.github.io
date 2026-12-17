/** Attribute reference for this component. */
export const popoverAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'popover--fill', description: 'Matches the popover width to the width of its anchor.' },
      { name: 'popover--height-lg', description: 'Uses the larger popover height.' },
      { name: 'popover--height-sm', description: 'Uses the smaller popover height.' },
      { name: 'popover--lg', description: 'Uses the large popover width.' },
      { name: 'popover--md', description: 'Uses the medium popover width.' },
      { name: 'popover--sm', description: 'Uses the small popover width.' },
    ],
  },
  {
    name: 'id',
    type: 'String',
    description: 'Identifies the popover so its trigger can open it.',
  },
] as const;

export const popoverSlots = [{ name: '', description: 'Content displayed inside the popover panel.' }] as const;
