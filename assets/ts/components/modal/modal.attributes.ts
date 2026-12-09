/** Attribute reference for this component. */
export const modalAttributes = [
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
    name: 'data-agreed-text',
    type: 'String',
    description: 'Overrides the label on the default confirmation button.',
  },
  {
    name: 'data-cancel-text',
    type: 'String',
    description: 'Overrides the label on the default Cancel button.',
  },
  {
    name: 'data-hide-buttons',
    type: 'Presence',
    description: 'Hides the built-in modal action buttons.',
  },
  {
    name: 'data-icon',
    type: 'String',
    description: 'Font Awesome icon name displayed in the modal header.',
  },
  {
    name: 'data-type',
    type: 'String',
    description: 'Selects the modal variant, such as passive, transactional or acknowledgement.',
  },
  {
    name: 'id',
    type: 'String',
    description: 'Identifies the dialog so a trigger can open it.',
  },
] as const;
