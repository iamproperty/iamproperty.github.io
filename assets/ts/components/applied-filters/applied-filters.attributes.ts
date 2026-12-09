/** Attribute reference for this component. */
export const appliedFiltersAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [{ name: 'applied-filters--show-set', description: 'Hides filter tags that have no value set.' }],
  },
  {
    name: 'data-keep-same',
    type: 'Presence',
    description: 'Keeps the original filter controls in place and skips creating replacement filter buttons.',
  },
] as const;
