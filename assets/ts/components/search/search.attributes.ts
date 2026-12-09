/** Attribute reference for this component. */
export const searchAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [{ name: 'search--stylised', description: 'Uses the stylised search field variant.' }],
  },
  {
    name: 'data-display-schema',
    type: 'String',
    description: 'Response field or path used for the display label of a search suggestion.',
  },
  {
    name: 'data-icon',
    type: 'String',
    description: 'CSS classes for the icon displayed on the search button.',
  },
  {
    name: 'data-method',
    type: 'String',
    description: 'HTTP method used for remote search requests.',
  },
  {
    name: 'data-min-length',
    type: 'String',
    description: 'Minimum query length before a search runs.',
  },
  {
    name: 'data-original-placeholder',
    type: 'String',
    description: 'Stores the original input placeholder so the component can restore it after a search.',
  },
  {
    name: 'data-prevent-submit',
    type: 'Presence',
    description: 'Prevents the search action from submitting its containing form.',
  },
  {
    name: 'data-schema',
    type: 'String',
    description: 'Response field or path containing the search results.',
  },
  {
    name: 'data-url',
    type: 'String',
    description: 'URL used to fetch remote search suggestions.',
  },
  {
    name: 'data-value-schema',
    type: 'String',
    description: 'Response field or path used for the value of a search suggestion.',
  },
] as const;

export const searchParts = [
  { name: 'clear-search', description: 'Button that clears the current search query.' },
  { name: 'input-wrapper', description: 'Container for the search input and its clear button.' },
] as const;
