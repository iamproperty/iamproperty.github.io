/** Attribute reference for this component. */
export const addressLookupAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-disabled',
    type: 'String',
    description: 'Disables the postcode lookup input.',
    onChange: 'Set to disabled to disable the postcode input. Removing the attribute enables the input.',
  },
  {
    name: 'data-display-text',
    type: 'Presence',
    description: 'Selects the alternate result label that includes the search postcode.',
  },
  {
    name: 'data-error-msg',
    type: 'String',
    description: 'Overrides the validation message shown for required address fields.',
  },
  {
    name: 'data-force-manual',
    type: 'Presence',
    description: 'Keeps manual entry available by skipping the automatic switch to the filled-address summary.',
  },
  {
    name: 'data-input-class',
    type: 'String',
    description: 'Adds CSS classes to the postcode lookup input.',
  },
  {
    name: 'data-limit',
    type: 'String',
    description: 'Maximum number of lookup results to return per page.',
  },
  {
    name: 'data-list-class',
    type: 'String',
    description: 'Adds CSS classes to the lookup results dropdown.',
  },
  {
    name: 'data-manual',
    type: 'Presence',
    description: 'Starts in manual entry mode with the address fields cleared.',
  },
  {
    name: 'data-matched',
    type: 'String',
    description: 'JSON object of address field values used by the matched-address option.',
  },
  {
    name: 'data-matched-label',
    type: 'String',
    description: 'Overrides the label for the matched-address option.',
  },
  {
    name: 'data-min-chars',
    type: 'String',
    description: 'Minimum number of characters before a lookup can run.',
  },
  {
    name: 'data-placeholder',
    type: 'String',
    description: 'Overrides the postcode lookup input placeholder.',
  },
  {
    name: 'data-postcode',
    type: 'Presence',
    description: 'Requires the search term to be a valid postcode before requesting results.',
  },
  {
    name: 'data-postcode-lookup-label',
    type: 'String',
    description: 'Overrides the button label for switching back to postcode lookup.',
  },
  {
    name: 'data-postcode-value',
    type: 'String',
    description: 'Prefills the postcode lookup input.',
  },
  {
    name: 'data-title',
    type: 'String',
    description: 'Overrides the title above the lookup input.',
  },
  {
    name: 'data-url',
    type: 'String',
    description: 'URL prefix for address lookups. The component appends the search term.',
  },
  {
    name: 'data-url-2',
    type: 'String',
    description: 'Optional suffix appended to the lookup request URL after the search term.',
  },
  {
    name: 'data-use',
    type: 'String',
    description: 'JSON object of saved address values offered by the saved-address option.',
  },
  {
    name: 'data-use-default',
    type: 'Presence',
    description: 'Selects the saved-address option on load when data-use is supplied.',
  },
  {
    name: 'data-use-label',
    type: 'String',
    description: 'Overrides the label for the saved-address option.',
  },
] as const;

export const addressLookupParts = [
  { name: 'button', description: 'Button that returns from manual address entry to postcode lookup.' },
  { name: 'contents', description: 'Slot that displays the manual address fields.' },
  { name: 'edit-button', description: 'Edit button shown with the current address summary.' },
  { name: 'input', description: 'Postcode text input.' },
  { name: 'list-wrapper', description: 'Wrapper for the dropdown of matching addresses.' },
  {
    name: 'manualButton',
    description: 'Button that switches from postcode lookup to manual address entry when available.',
  },
  { name: 'remove-button', description: 'Remove button shown with the current address summary.' },
  { name: 'suffix', description: 'Search icon button next to the postcode input.' },
] as const;
