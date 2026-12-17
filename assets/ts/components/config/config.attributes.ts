/** Attribute reference for this component. */
export const configAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-import',
    type: 'String',
    description: 'URL used to load configurations for import.',
  },
  {
    name: 'data-item-name',
    type: 'String',
    description: 'Custom name used in the Add item button label.',
  },
  {
    name: 'data-name',
    type: 'String',
    description: "Identifies the configuration's local storage entry.",
  },
] as const;
