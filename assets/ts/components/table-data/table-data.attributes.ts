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

export const tableDataSlots = [
  { name: '', description: 'Table element displayed inside the scrollable wrapper.' },
  { name: 'before', description: 'Content shown above the table, below the applied filters.' },
  { name: 'pagination', description: 'Custom pagination component. The table supplies its own pagination by default.' },
] as const;

export const tableDataEvents = [
  { name: 'all-rows-selected', description: 'The user selects all rows.', manual: true },
  { name: 'all-rows-unselected', description: 'The user clears all selected rows.', manual: true },
  {
    name: 'filters-updated',
    description: 'A data-backed table column filter changes.',
    detail: 'column, filters and rowCount describe the updated filter and results.',
    manual: true,
  },
  {
    name: 'row-selected',
    description: 'The user selects or deselects a record.',
    detail: 'rowId and checked identify the record and whether it is selected.',
    manual: true,
  },
  {
    name: 'selection-change',
    description: 'The data-backed table selection changes.',
    detail: 'selectedCount: the number of selected records.',
    manual: true,
  },
  {
    name: 'sort-by-heading',
    description: 'The user chooses a column to sort by.',
    detail: 'heading, sortBy and ref identify the column and sort order.',
    manual: true,
  },
  {
    name: 'table-rendered',
    description: 'The data-backed table renders the current page.',
    detail: 'rowCount and total describe the displayed and matching records.',
    manual: true,
  },
  { name: 'update-page', description: 'The current page changes.', detail: 'page: the new page number.', manual: true },
  {
    name: 'update-show',
    description: 'The display count changes.',
    detail: 'show: the new display count.',
    manual: true,
  },
] as const;

export const tableDataCssVariables = [
  { name: '--row-bg', description: 'Sets the table row background used behind fixed columns.' },
  { name: '--table__container-display', description: 'Controls the display mode of the table container.' },
  {
    name: '--table-width',
    description: 'Sets the table width used by the scroll wrapper when the table is displayed as a block.',
  },
] as const;
