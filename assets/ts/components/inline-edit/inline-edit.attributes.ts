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

export const inlineEditSlots = [{ name: '', description: 'The field to display and edit inline.' }] as const;

export const inlineEditEvents = [
  {
    name: 'inline-edit-autosave',
    description: 'An edit requests an automatic save.',
    detail: 'name and value identify the edited field and its value.',
  },
  { name: 'inline-edit-cancel', description: 'The user cancels an edit.', detail: 'name: the edited field name.' },
  {
    name: 'inline-edit-confirmed',
    description: 'The component receives confirmation that an edit was saved.',
    detail: 'name: the edited field name.',
  },
  {
    name: 'inline-edit-save',
    description: 'An edit requests a save.',
    detail: 'name and value identify the edited field and its value.',
  },
] as const;

export const inlineEditCssVariables = [
  { name: '--display-btns', description: 'Controls whether the inline edit action buttons are displayed.' },
  { name: '--display-status', description: 'Controls whether the inline edit status area is displayed.' },
] as const;
