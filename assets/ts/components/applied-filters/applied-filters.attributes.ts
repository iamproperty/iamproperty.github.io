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

export const appliedFiltersSlots = [
  { name: '', description: 'Active filter controls, typically buttons that remove a filter.' },
] as const;

export const appliedFiltersEvents = [
  {
    name: 'filter',
    description: 'A filter selection is forwarded to the nested applied-filters component.',
    detail: 'The filter name.',
  },
  { name: 'filter-clicked', description: 'The user clicks a filter control.', detail: 'The filter name.' },
  { name: 'set-filters', description: 'A nested filter dialog applies its selected filters to the outer component.' },
  {
    name: 'submit',
    description: 'The user confirms filters in the dialog.',
    detail: 'Dispatched on the applied-filters component in the dialog.',
    manual: true,
  },
  {
    name: 'update',
    description:
      'The user applies filters or requests updated results. Listen for this to refresh the results in your application.',
  },
] as const;
