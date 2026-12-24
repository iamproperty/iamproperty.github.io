/** Attribute reference for this component. Review inferred entries before using them as API documentation. */
export const passwordAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
] as const;

export const passwordSlots = [{ name: '', description: 'Password input shown with the visibility toggle.' }] as const;

export const passwordEvents = [
  {
    name: 'hibpCheck',
    description: 'The password breach check returns a result.',
    detail: 'Listen on the password input. The detail indicates whether a match was found.',
  },
] as const;
