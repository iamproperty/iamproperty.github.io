/** Attribute reference for this component. */
export const milestoneGroupAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [{ name: 'reverse-items', description: 'Reverses the visual order of the milestones in the group.' }],
  },
  {
    name: 'data-show-all-toggle',
    type: 'String',
    description: 'Set to a non-empty value to show the button that reveals or hides future milestones.',
  },
] as const;
