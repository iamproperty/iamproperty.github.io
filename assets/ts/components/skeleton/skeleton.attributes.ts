/** Attribute reference for this component. Review inferred entries before using them as API documentation. */
export const skeletonAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
] as const;

export const skeletonSlots = [
  { name: '', description: 'Placeholder elements displayed while content is loading.' },
] as const;

export const skeletonCssVariables = [
  { name: '--bone-height', description: 'Sets the height of the skeleton placeholder.' },
] as const;
