/** Attribute reference for this component. */
export const collapsibleSideAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-css',
    type: 'String',
    description: 'URL of an extra stylesheet for the collapsible sidebar.',
  },
  {
    name: 'data-title',
    type: 'String',
    description: 'Sets the title shown for the collapsible sidebar.',
  },
  {
    name: 'inline',
    type: 'Presence',
    description: 'Displays the sidebar inline with the content.',
  },
  {
    name: 'menu-right',
    type: 'Presence',
    description: 'Positions the menu on the right side of the component.',
  },
  {
    name: 'open',
    type: 'Presence',
    description: 'Starts the sidebar open on desktop.',
  },
] as const;

export const collapsibleSideParts = [
  { name: 'btn', description: 'Button that expands or collapses the side menu.' },
  { name: 'container', description: 'Outer layout that holds the side menu and main content.' },
  { name: 'main-content', description: 'Region that displays the main slotted content.' },
  { name: 'side-menu', description: 'Sidebar containing the toggle button and collapsible content.' },
  { name: 'side-menu-content', description: 'Sidebar panel that expands or collapses when the toggle is used.' },
] as const;

export const collapsibleSideSlots = [
  { name: '', description: 'Main content displayed beside the collapsible sidebar.' },
  { name: 'menu', description: 'Links or other content displayed inside the collapsible sidebar.' },
] as const;

export const collapsibleSideCssVariables = [
  { name: '--btn-display', description: 'Controls whether the sidebar collapse button is displayed.' },
] as const;
