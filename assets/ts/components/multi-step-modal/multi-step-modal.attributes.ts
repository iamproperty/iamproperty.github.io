/** Attribute reference for this component. */
export const multiStepModalAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-image',
    type: 'String',
    description: 'Listed as a watched attribute. The component has no handler for rendering or updating an image.',
    onChange: 'Changes currently have no effect.',
  },
  {
    name: 'id',
    type: 'String',
    description: 'Identifies the multi-step dialog so a trigger can open it.',
  },
] as const;
