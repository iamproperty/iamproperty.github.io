/** Attribute reference for this component. */
export const multiselectAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'css',
    type: 'String',
    description: "URL of an additional stylesheet imported into the component's shadow DOM.",
  },
  {
    name: 'data-is-required',
    type: 'Presence',
    description: 'Requires a selection when the multiselect is validated as part of a form.',
  },
  {
    name: 'data-min',
    type: 'String',
    description: 'Minimum search text length before requesting remote options.',
  },
  {
    name: 'data-name',
    type: 'String',
    description: "Sets the name used by the multiselect's generated option inputs.",
  },
  {
    name: 'data-pre-filled',
    type: 'String',
    description: 'Indicates that the multiselect already has prefilled options.',
  },
  {
    name: 'data-single',
    type: 'Presence',
    description: 'Restricts the control to one selected option.',
  },
  {
    name: 'data-url',
    type: 'String',
    description: 'URL used to fetch options for the multiselect.',
  },
  {
    name: 'placeholder',
    type: 'String',
    description: 'Sets the placeholder in the multiselect search input.',
  },
] as const;

export const multiselectParts = [
  { name: 'dropdown', description: 'Panel that displays options for the multiselect.' },
  { name: 'search-input', description: 'Text input used to filter the options.' },
] as const;

export const multiselectSlots = [
  { name: '', description: 'Selectable options displayed in the dropdown.' },
  { name: 'checked', description: 'Content shown in the selected-items area.' },
  { name: 'feedback', description: 'Feedback displayed alongside the field label.' },
  { name: 'label', description: 'Label text for the multiselect.' },
  { name: 'tooltip', description: 'Help content displayed alongside the field label.' },
] as const;

export const multiselectEvents = [{ name: 'clear', description: 'The user clears the selected options.' }] as const;

export const multiselectCssVariables = [
  { name: '--display-button', description: 'Controls whether the multiselect button is displayed.' },
  { name: '--display-panel', description: 'Controls whether the options panel is displayed.' },
  { name: '--search-display', description: 'Controls whether the multiselect search input is displayed.' },
] as const;
