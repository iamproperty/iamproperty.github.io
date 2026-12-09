/** Attribute reference for this component. */
export const tableDataAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'mh-lg', description: 'Applies a large maximum height to the table.' },
      { name: 'mh-md', description: 'Applies a medium maximum height to the table.' },
      { name: 'mh-sm', description: 'Applies a small maximum height to the table.' },
      { name: 'table--fullwidth', description: 'Keeps the table in its full-width layout at narrow viewport widths.' },
    ],
  },
  {
    name: 'css',
    type: 'String',
    description: "URL of an additional stylesheet imported into the component's shadow DOM.",
  },
] as const;

export const tableDataParts = [
  { name: 'container', description: 'Outer layout that groups the table, applied filters and pagination.' },
  { name: 'filters', description: 'Container for the applied filter controls above the table.' },
  { name: 'pagination', description: 'Default pagination element inside the pagination slot.' },
  { name: 'table-filter', description: 'Button representing an applied filter that can be removed.' },
  { name: 'wrapper', description: 'Scrollable wrapper surrounding the slotted table.' },
] as const;
