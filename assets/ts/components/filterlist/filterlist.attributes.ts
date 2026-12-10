/** Attribute reference for this component. */
export const filterlistAttributes = [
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
] as const;

export const filterlistParts = [
  { name: 'search-input', description: 'Search field that filters the items in the list.' },
  { name: 'wrapper', description: 'Container for the list of filter options.' },
] as const;

export const filterlistSlots = [
  { name: '', description: 'Items to display and filter in the list.' },
  { name: 'icon', description: 'Icon displayed beside the filter search field.' },
] as const;
