/** Attribute reference for this component. */
export const inlineEditAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-autosave',
    type: 'Presence',
    description: 'Saves an edit automatically when the field changes.',
  },
] as const;

export const inlineEditParts = [
  { name: 'btns', description: 'Container for the inline edit action buttons.' },
  { name: 'cancel-btn', description: 'Button that cancels the current edit.' },
  { name: 'save-btn', description: 'Button that saves the edited value.' },
  { name: 'status', description: 'Area used to display the status of an edit.' },
] as const;
