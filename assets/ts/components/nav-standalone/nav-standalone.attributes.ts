/** Attribute reference for this component. Review inferred entries before using them as API documentation. */
export const navStandaloneAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
] as const;

export const navStandaloneSlots = [
  { name: '', description: 'Links and groups passed to the main navigation.' },
  { name: 'account', description: 'Content passed to the account menu.' },
  { name: 'actions', description: 'Action buttons displayed alongside the main navigation.', manual: true },
  { name: 'dual', description: 'Links or groups displayed on the right in the dual navigation layout.', manual: true },
  { name: 'logo', description: 'Site or product logo displayed in the navigation.', manual: true },
  { name: 'notifications', description: 'Notification content displayed alongside the navigation.', manual: true },
  { name: 'search', description: 'Search form displayed when the navigation opens search mode.', manual: true },
  { name: 'secondary', description: 'Links passed to the secondary navigation.' },
] as const;

export const navStandaloneEvents = [
  { name: 'change', description: 'The wrapped navigation emits a change event and the standalone element relays it.' },
  { name: 'click', description: 'The wrapped navigation emits a click event and the standalone element relays it.' },
] as const;
