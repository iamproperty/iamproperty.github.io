/** Attribute reference for this component. */
export const tableAjaxAttributes = [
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
  {
    name: 'data-ajax',
    type: 'String',
    description: "URL used for Ajax requests from the table's filter form.",
  },
  {
    name: 'data-empty-msg',
    type: 'String',
    description: 'Overrides the message shown when an Ajax response contains no rows.',
  },
  {
    name: 'data-filterby',
    type: 'String',
    description: 'ID of the external form that provides table filters.',
  },
  {
    name: 'data-increment',
    type: 'String',
    description: "Sets the increment used to build the table's items-per-page choices.",
  },
  {
    name: 'data-item-count',
    type: 'Presence',
    description: 'Shows the item count in the table pagination.',
  },
  {
    name: 'data-loading',
    type: 'Presence',
    description: 'Passes the loading state to the table pagination controls.',
  },
  {
    name: 'data-no-scroll',
    type: 'Presence',
    description: 'Prevents the table from scrolling back to the top after an update.',
  },
  {
    name: 'data-page',
    type: 'String',
    description: 'Sets the current page of table results.',
  },
  {
    name: 'data-page-jump',
    type: 'Presence',
    description: 'Adds a control for jumping directly to a page.',
  },
  {
    name: 'data-per-page',
    type: 'Presence',
    description: 'Adds a control for choosing how many items appear per page.',
  },
  {
    name: 'data-schema',
    type: 'String',
    description: 'Path to the array of rows in the Ajax response.',
  },
  {
    name: 'data-schema-page',
    type: 'String',
    description: 'Path to the current page number in the Ajax response.',
  },
  {
    name: 'data-schema-total',
    type: 'String',
    description: 'Path to the total row count in the Ajax response.',
  },
  {
    name: 'data-selectall',
    type: 'Presence',
    description: 'Enables the select-all control for selectable rows.',
  },
  {
    name: 'data-show',
    type: 'String',
    description: 'Sets how many table rows are shown per page.',
  },
  {
    name: 'data-submit',
    type: 'Presence',
    description: 'Submits the attached filter form when table actions such as pagination or sorting change it.',
  },
  {
    name: 'data-total',
    type: 'String',
    description: "Sets the total row count used by the table's pagination.",
  },
  {
    name: 'id',
    type: 'String',
    description: 'Identifies the table for associated controls and forms.',
  },
] as const;

export const tableAjaxParts = [
  { name: 'container', description: 'Outer layout that groups the table, applied filters and pagination.' },
  { name: 'filters', description: 'Container for the applied filter controls above the table.' },
  { name: 'pagination', description: 'Default pagination element inside the pagination slot.' },
  { name: 'table-filter', description: 'Button representing an applied filter that can be removed.' },
  { name: 'wrapper', description: 'Scrollable wrapper surrounding the slotted table.' },
] as const;

export const tableAjaxSlots = [
  { name: '', description: 'Table element displayed inside the scrollable wrapper.' },
  { name: 'before', description: 'Content shown above the table, below the applied filters.' },
  { name: 'pagination', description: 'Custom pagination component. The table supplies its own pagination by default.' },
] as const;

export const tableAjaxEvents = [
  {
    name: 'Ajax table loaded',
    description: 'The AJAX table receives and renders a response.',
    trackingDetail: 'event, url and formData.',
    target: 'dataLayer',
    manual: true,
  },
  { name: 'all-rows-selected', description: 'The user selects all rows.' },
  { name: 'all-rows-unselected', description: 'The user clears all selected rows.' },
  {
    name: 'filters-updated',
    description: 'The active table filters change.',
    detail: 'The current inline filter values.',
  },
  {
    name: 'row-expanded',
    description: 'The user toggles the additional details for a table row.',
    detail: 'row: the row index.',
  },
  {
    name: 'row-selected',
    description: 'The user selects or deselects a row.',
    detail: 'rowIndex and checked identify the row and whether it is selected.',
  },
  { name: 'search-submit', description: 'A search is submitted to the table.' },
  {
    name: 'sort-by-heading',
    description: 'The user chooses a column to sort by.',
    detail: 'heading, sortBy and ref identify the column and sort order.',
  },
  {
    name: 'table-filtered',
    description: 'Column filters are applied to the table.',
    detail: 'filters and rowCount describe the current filters and results.',
  },
  { name: 'update-page', description: 'The current page changes.', detail: 'page: the new page number.' },
  { name: 'update-show', description: 'The display count changes.', detail: 'show: the new display count.' },
] as const;

export const tableAjaxCssVariables = [
  { name: '--row-bg', description: 'Sets the table row background used behind fixed columns.' },
  { name: '--table__container-display', description: 'Controls the display mode of the table container.' },
  {
    name: '--table-width',
    description: 'Sets the table width used by the scroll wrapper when the table is displayed as a block.',
  },
] as const;
