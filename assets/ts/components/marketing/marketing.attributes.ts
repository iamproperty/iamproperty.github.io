/** Attribute reference for this component. */
export const marketingAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-img',
    type: 'String',
    description: 'URL of the decorative image displayed at the start of the marketing content.',
  },
] as const;

export const marketingSlots = [
  { name: '', description: 'Marketing content displayed alongside the optional decorative image.' },
] as const;
