/** Attribute reference for this component. */
export const actionbarAttributes = [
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
    name: 'data-disable-responsive',
    type: 'Presence',
    description: 'Keeps actions from moving into the responsive overflow menu.',
  },
  {
    name: 'data-filter-columns',
    type: 'Presence',
    description: 'Adds a checklist to show and hide table columns immediately.',
  },
  {
    name: 'data-filter-columns-save',
    type: 'Presence',
    description: 'Adds a column checklist with a Save action to apply the changes.',
  },
  {
    name: 'data-large-safe-area',
    type: 'Presence',
    description: 'Reserves more horizontal space when the action bar calculates which controls to move into overflow.',
  },
  {
    name: 'data-search',
    type: 'String',
    description:
      'Set to show to open the search field on load. Its presence also reserves space for the search button.',
  },
  {
    name: 'data-search-value',
    type: 'String',
    description: 'Sets the initial search input value.',
  },
  {
    name: 'data-select-watch',
    type: 'String',
    description: 'ID of the container whose checkboxes drive the action bar selection state.',
  },
  {
    name: 'data-selectall',
    type: 'Presence',
    description: 'Displays the select-all control.',
  },
  {
    name: 'data-selected',
    type: 'String',
    description: 'Sets or updates the selection count. Use all to represent a full selection.',
    onChange:
      'Refreshes the selection label and dispatches the selection event. Values of all and 0 also update watched checkboxes.',
  },
  {
    name: 'data-switchviews',
    type: 'String',
    description: 'Comma-separated list of views used to build the view-switching controls.',
  },
] as const;

export const actionbarParts = [
  { name: 'actionbar', description: 'Main toolbar containing the action groups and selection controls.' },
  { name: 'overflow', description: 'Overflow menu for actions that are shown when no rows are selected.' },
  { name: 'search', description: 'Wrapper around the search field and its submit button.' },
  {
    name: 'search-btn',
    description: 'Both the button that opens search mode and the search icon button beside the input.',
  },
  { name: 'search-input', description: 'Text input for the search query.' },
  { name: 'selectall-input', description: 'Checkbox that toggles selection of all items.' },
  { name: 'selectall-label', description: 'Label for the unchecked select-all checkbox.' },
  { name: 'selectall-label-checked', description: 'Label for the checked select-all checkbox.' },
  {
    name: 'selectall-label-indeterminate',
    description: 'Label for the select-all checkbox when only some items are selected.',
  },
  { name: 'selected-overflow', description: 'Overflow menu for actions available to the current selection.' },
] as const;
