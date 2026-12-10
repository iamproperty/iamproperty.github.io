/** Attribute reference for this component. */
export const tabsAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'admin-panel', description: 'Uses the admin-panel tab treatment for the selected tab.' },
      { name: 'tabs--dropdown', description: 'Shows the tab choices in a dropdown at narrower widths.' },
      { name: 'tabs--guided', description: 'Adds guided navigation with a Next button.' },
      { name: 'tabs--hidden', description: 'Hides the tab links at all widths.' },
      { name: 'tabs--inline', description: 'Uses the inline tab navigation layout from the small breakpoint upward.' },
      { name: 'tabs--md-hidden', description: 'Hides the tab links from the medium breakpoint upward.' },
      { name: 'tabs--sm-hidden', description: 'Hides the tab links from the small breakpoint upward.' },
      { name: 'tabs--toggle-tags', description: 'Styles the tab buttons like toggle tags.' },
    ],
  },
  {
    name: 'css',
    type: 'String',
    description: "URL of an additional stylesheet imported into the component's shadow DOM.",
  },
] as const;

export const tabsParts = [
  { name: 'next-button', description: 'Button that advances to the next tab in the guided layout.' },
  { name: 'tab-dropdown', description: 'Container for the tab selector in the dropdown layout.' },
  { name: 'tab-link', description: 'Individual generated control that opens a tab.' },
  { name: 'tab-links', description: 'Horizontally scrollable container for the generated tab controls.' },
  { name: 'tabs', description: 'Outer layout for the tab controls and their panels.' },
  { name: 'wrapper', description: 'Wrapper surrounding the generated tab controls.' },
] as const;

export const tabsSlots = [
  {
    name: '',
    description:
      'Tab panels as details elements with a summary for the tab label. Direct links can also appear in the tab navigation.',
  },
] as const;

export const tabsEvents = [
  {
    name: 'openTab',
    description: 'The user opens a tab through a button or dropdown.',
    trackingDetail: 'event and tabTitle.',
    target: 'dataLayer',
    manual: true,
  },
] as const;

export const tabsCssVariables = [
  { name: '--colour-tab-underline', description: 'Sets the colour of the underline for active or hovered tabs.' },
] as const;
