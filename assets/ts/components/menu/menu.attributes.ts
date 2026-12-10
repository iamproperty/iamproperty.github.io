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

export const menuSlots = [{ name: '', description: 'Links, buttons or other items inside the menu.' }] as const;

export const menuEvents = [
  {
    name: 'closed',
    description: 'The menu enters its closed popover state.',
    detail: 'id: the menu ID. target: the toggled element.',
    manual: true,
  },
  {
    name: 'open',
    description: 'The menu enters its open popover state.',
    detail: 'id: the menu ID. target: the toggled element.',
    manual: true,
  },
] as const;

export const menuCssVariables = [
  { name: '--menu-hr-border-color', description: 'Sets the colour of separators between menu groups.' },
  { name: '--menu-item-cursor', description: 'Sets the pointer cursor used on menu items.' },
  { name: '--menu-item-margin', description: 'Sets the margin around menu items.' },
  { name: '--menu-item-padding', description: 'Sets the padding inside menu items.' },
  { name: '--menu-item-text-align', description: 'Sets the alignment of menu item text.' },
  { name: '--menu-item-width', description: 'Sets the width of menu items.' },
  { name: '--menu-max-height', description: 'Sets the maximum height of the menu content before it scrolls.' },
] as const;
