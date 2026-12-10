/** Attribute reference for this component. */
export const multiStepAttributes = [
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
] as const;

export const multiStepSlots = [
  { name: '', description: 'The form and its fieldsets, with one fieldset for each step.' },
] as const;

export const multiStepCssVariables = [
  { name: '--dialog-padding', description: 'Sets the padding used by the multi-step dialog layout.' },
] as const;
