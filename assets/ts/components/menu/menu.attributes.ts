/** Attribute reference for this component. */
export const menuAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'menu--fill', description: 'Matches the menu width to the width of its anchor.' },
      { name: 'menu--height-lg', description: 'Uses the larger menu height.' },
      { name: 'menu--height-sm', description: 'Uses the smaller menu height.' },
      { name: 'menu--lg', description: 'Uses the large menu width.' },
      { name: 'menu--md', description: 'Uses the medium menu width.' },
      { name: 'menu--sm', description: 'Uses the small menu width.' },
    ],
  },
  {
    name: 'id',
    type: 'String',
    description: 'Identifies the menu for its popover trigger and menu events.',
  },
  {
    name: 'keep-focus',
    type: 'Presence',
    description: 'Keeps focus on the trigger when opening the menu so Tab moves into the menu.',
  },
  {
    name: 'multiple',
    type: 'Presence',
    description: 'Allows multiple selections in the menu.',
  },
  {
    name: 'popover-open',
    type: 'Presence',
    description: 'Tracks whether the menu popover is open.',
  },
] as const;

export const menuParts = [
  { name: 'inner', description: 'Scrollable container for the slotted menu content.' },
] as const;
