/** Attribute reference for this component. */
export const stdNavAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-mode',
    type: 'String',
    description: 'Selects the navigation environment or loads local fixtures in mock mode.',
  },
  {
    name: 'data-non-sso',
    type: 'Presence',
    description: 'Uses the built-in ecosystem links for navigation without single sign-on.',
  },
  {
    name: 'data-product',
    type: 'String',
    description: 'Identifies the current product for navigation access, insights and notifications.',
  },
  {
    name: 'slot',
    type: 'String',
    description: 'Use secondary when adding the One ecosystem navigation to a product navbar.',
  },
] as const;

export const stdNavEvents = [
  {
    name: 'navigation-access-error',
    description: "The navigation could not load the current user's access information.",
  },
] as const;
