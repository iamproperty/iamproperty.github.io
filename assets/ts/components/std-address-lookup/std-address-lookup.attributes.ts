/** Attribute reference for this component. */
export const stdAddressLookupAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'CSS classes forwarded to the underlying address lookup.',
    classes: [],
  },
  {
    name: 'data-address-unknown',
    type: 'String',
    description: 'Displays the checkbox for marking the address as unknown.',
  },
  {
    name: 'data-address-unknown-checked',
    type: 'Presence',
    description: 'Checks the Address unknown option initially when it is enabled.',
  },
  {
    name: 'data-allow-manual',
    type: 'Presence',
    description: 'Allows switching from postcode lookup to manual address entry.',
  },
  {
    name: 'data-allow-overseas',
    type: 'Presence',
    description: 'Offers a manual entry option for overseas addresses.',
  },
  {
    name: 'data-country-required',
    type: 'Presence',
    description: 'Requires a value in the manual-entry country field.',
  },
  {
    name: 'data-county-required',
    type: 'Presence',
    description: 'Requires a value in the manual-entry county field.',
  },
  {
    name: 'data-disabled',
    type: 'Presence',
    description: 'Disables the postcode lookup input.',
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
    name: 'data-name',
    type: 'String',
    description: 'Prefixes the generated address fields so they are submitted as a named group.',
  },
  {
    name: 'data-postcode-value',
    type: 'String',
    description: 'Prefills the postcode lookup input.',
  },
  {
    name: 'data-required',
    type: 'String',
    description: 'Controls the required attributes applied to the manual-entry postcode input.',
  },
  {
    name: 'data-show-required',
    type: 'Presence',
    description: 'Uses asterisks to mark required address fields instead of identifying optional fields.',
  },
  {
    name: 'data-title',
    type: 'String',
    description: 'Overrides the title above the lookup input.',
  },
  {
    name: 'data-url',
    type: 'String',
    description: 'URL of the address lookup endpoint. The component appends the search query parameter.',
    onChange: 'Updates the URL used by the underlying address lookup.',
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

export const stdAddressLookupEvents = [
  { name: 'address-known', description: 'The user clears the address unknown checkbox.' },
  { name: 'address-unknown', description: 'The user checks the address unknown checkbox.' },
  {
    name: 'open-manual',
    description: 'Manual address entry is opened.',
    detail: 'Listen on the nested iam-address-lookup.',
  },
  {
    name: 'search',
    description: 'The postcode search is requested.',
    detail: 'Listen on the nested iam-address-lookup.',
  },
] as const;
