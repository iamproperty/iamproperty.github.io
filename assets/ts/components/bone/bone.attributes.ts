/** Attribute reference for this component. Review inferred entries before using them as API documentation. */
export const boneAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
] as const;

export const boneSlots = [{ name: '', description: 'Placeholder content inside the skeleton bone.' }] as const;

export const boneCssVariables = [
  { name: '--bone-height', description: 'Sets the height of the skeleton placeholder.' },
] as const;
