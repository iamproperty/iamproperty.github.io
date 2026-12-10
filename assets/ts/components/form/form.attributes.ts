/** Attribute reference for this component. */
export const formAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-checkbox-limit',
    type: 'Presence',
    description: 'Maximum number of checkboxes that may be selected in a group.',
  },
] as const;

export const formSlots = [{ name: '', description: 'Form fields and actions managed by the form component.' }] as const;

export const formEvents = [
  {
    name: 'checkbox-limit-reached',
    description: 'A user attempts to select more checkboxes than the group allows.',
    detail: 'limit: the maximum selection count. element: the group ID prefixed with #, or an empty string.',
    tracking: true,
    trackingDetail:
      'event. limit: the maximum selection count. element: the group ID prefixed with #, or an empty string.',
  },
] as const;
