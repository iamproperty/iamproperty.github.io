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

export const milestoneGroupEvents = [
  { name: 'hide-future-items', description: 'The user hides future milestones.', manual: true },
  { name: 'show-future-items', description: 'The user shows future milestones.', manual: true },
] as const;

export const milestoneGroupCssVariables = [
  {
    name: '--milestone-divider-colour',
    description: 'Sets the colour of the line connecting successive milestones. Set it on the milestone elements.',
  },
] as const;
