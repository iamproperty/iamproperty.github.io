/** Attribute reference for this component. */
export const branchSelectorAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [{ name: 'branch-selector-expanded', description: 'Uses the expanded branch selector layout.' }],
  },
  {
    name: 'data-indicator',
    type: 'String',
    description: 'Sets the value shown in the branch selector indicator.',
  },
  {
    name: 'slot',
    type: 'String',
    description: 'Use account when placing the selector in the navigation account menu.',
  },
] as const;

export const branchSelectorParts = [
  { name: 'dropdown', description: 'Popover panel containing the available branch options.' },
] as const;

export const branchSelectorSlots = [
  { name: '', description: 'Available branch options shown by the selector.' },
] as const;
