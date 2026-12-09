/** Attribute reference for this component. */
export const tableCustomisationAttributes = [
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
    name: 'data-customisation',
    type: 'String',
    description: 'JSON configuration describing the saved table column customisation.',
    onChange: 'Reapplies the table column customisation when supplied with new settings.',
  },
  {
    name: 'data-for',
    type: 'String',
    description: 'Identifies the associated table when saving or applying its customisation.',
  },
  {
    name: 'data-index',
    type: 'String',
    description: 'Stores the component index used to distinguish customisation controls without a table ID.',
  },
  {
    name: 'data-open',
    type: 'Presence',
    description: 'Starts the table customisation popover open.',
  },
  {
    name: 'data-orderable',
    type: 'Presence',
    description: 'Displays controls for changing the column order.',
  },
  {
    name: 'data-save',
    type: 'Presence',
    description: 'Adds an explicit Save step before applying the customisation.',
  },
  {
    name: 'data-selector',
    type: 'String',
    description: 'Stores the selector used to identify and persist the table customisation.',
  },
  {
    name: 'data-title',
    type: 'String',
    description: 'Overrides the title of the customisation popover.',
  },
] as const;
