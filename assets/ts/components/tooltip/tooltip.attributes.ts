/** Attribute reference for this component. */
export const tooltipAttributes = [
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
    name: 'data-heading',
    type: 'String',
    description: 'Adds a heading above the tooltip text.',
  },
  {
    name: 'data-type',
    type: 'String',
    description: 'Set to info to use an information icon instead of the default question icon.',
  },
  {
    name: 'title',
    type: 'String',
    description: 'Supplies the tooltip text. The component moves it into the tooltip content.',
  },
] as const;

export const tooltipSlots = [
  { name: '', description: 'Help text displayed in the tooltip panel.' },
  { name: 'icon', description: 'Custom icon or trigger content for the tooltip.' },
] as const;
