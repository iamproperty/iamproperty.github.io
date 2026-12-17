/** Attribute reference for this component. */
export const navAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'bg-primary', description: 'Uses the primary background colour.' },
      { name: 'nav--btn-compact', description: 'Uses compact navigation buttons at the supported breakpoints.' },
      { name: 'nav--dual', description: 'Uses the dual navigation layout.' },
      { name: 'nav--dual-buttons', description: 'Groups and repositions the dual navigation action buttons.' },
      { name: 'nav--large', description: 'Uses the larger navigation layout.' },
      { name: 'nav--md-compressed', description: 'Reduces spacing between navigation items on desktop.' },
      { name: 'nav--sticky', description: 'Keeps the navigation pinned while the page scrolls.' },
    ],
  },
  {
    name: 'data-account-btn-title',
    type: 'String',
    description: 'Sets the visible label on the account menu button.',
  },
  {
    name: 'data-css',
    type: 'String',
    description: 'URL of an extra stylesheet for the navigation shadow DOM.',
  },
  {
    name: 'data-search-open',
    type: 'Presence',
    description: 'Opens the navigation search dialog on load when search is configured.',
  },
] as const;

export const navParts = [
  { name: 'backdrop', description: 'Overlay behind the open navigation menus.' },
  { name: 'btn-menu', description: 'Button that toggles the main navigation menu.' },
  { name: 'btn-menu-account', description: 'Button that toggles the account menu.' },
  { name: 'menu', description: 'Main navigation panel containing the slotted links.' },
  { name: 'menu__outer', description: 'Outer wrapper surrounding the main navigation panel.' },
  { name: 'nav--menu', description: 'Panel that displays the account menu.' },
] as const;

export const navSlots = [
  { name: '', description: 'Links and groups that populate the main navigation.' },
  { name: 'account', description: 'Content shown inside the account menu.' },
  { name: 'actions', description: 'Action buttons displayed alongside the main navigation.' },
  { name: 'dual', description: 'Links or groups displayed on the right in the dual navigation layout.' },
  { name: 'logo', description: 'Site or product logo displayed in the navigation.' },
  { name: 'notifications', description: 'Notification content displayed alongside the navigation.' },
  { name: 'search', description: 'Search form displayed when the navigation opens search mode.' },
  { name: 'secondary', description: 'Secondary navigation links shown along the top on desktop.' },
] as const;

export const navCssVariables = [
  {
    name: '--nav-height',
    description: 'Sets the height used to position the navigation menus and calculate their available space.',
  },
] as const;
