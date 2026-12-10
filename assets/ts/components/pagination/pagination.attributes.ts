/** Attribute reference for this component. */
export const paginationAttributes = [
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
    name: 'data-increment',
    type: 'String',
    description: 'Sets the page-size increment used to build the page-size choices.',
    onChange: 'Sets the displayed page size to the new increment and rebuilds the pagination.',
  },
  {
    name: 'data-page',
    type: 'String',
    description: 'Sets the current page number.',
    onChange: 'Refreshes the pagination and emits update-page when an existing page number changes.',
  },
  {
    name: 'data-show',
    type: 'String',
    description: 'Sets the number of items displayed per page.',
    onChange: 'Rebuilds the pagination and emits update-show with the new page size.',
  },
  {
    name: 'data-total',
    type: 'String',
    description: 'Sets the total item count used to calculate the number of pages.',
    onChange: 'Recalculates the pagination using the new item count.',
  },
] as const;

export const paginationParts = [
  { name: 'item-count', description: 'Text region showing the range and total number of items.' },
  { name: 'load-more', description: 'Button used by the mobile layout to load more results.' },
  { name: 'minimal', description: 'Compact control group for navigating between pages.' },
  { name: 'next', description: 'Button that advances to the next page.' },
  { name: 'per-page', description: 'Control group containing the page-size selector and its label.' },
  { name: 'prev', description: 'Button that returns to the previous page.' },
  { name: 'select--minimal', description: 'Wrapper around the page-jump and page-size selects.' },
] as const;

export const paginationEvents = [
  { name: 'update-page', description: 'The current page changes.', detail: 'page: the new page number.' },
  { name: 'update-show', description: 'The display count changes.', detail: 'show: the new display count.' },
] as const;

export const paginationCssVariables = [
  { name: '--pagination-link-color', description: 'Sets the colour of pagination controls.' },
] as const;
