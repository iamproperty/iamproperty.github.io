/** Attribute reference for this component. */
export const notificationAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'bg-danger', description: 'Uses the danger background colour.' },
      { name: 'bg-white', description: 'Uses the white background.' },
      {
        name: 'colour-*',
        description: 'Uses a design system colour class, such as colour-danger, to set the component accent.',
      },
      { name: 'notification--no-bg', description: 'Removes the notification background and shadow.' },
      { name: 'notification--no-icon', description: 'Hides the notification status icon.' },
    ],
  },
  {
    name: 'data-css',
    type: 'String',
    description: "Additional CSS rules inserted into the notification's shadow stylesheet.",
  },
  {
    name: 'data-dismiss',
    type: 'String',
    description: 'Adds a dismiss control to the notification.',
    onChange: 'Adds or removes the dismiss control as the attribute is set or removed.',
  },
  {
    name: 'data-status',
    type: 'String',
    description: "Sets the notification's status styling, such as info or danger.",
    onChange: 'Refreshes the notification colour and icon.',
  },
  {
    name: 'data-timeout',
    type: 'String',
    description: 'Time in milliseconds before the notification closes automatically. The timer pauses on hover.',
  },
  {
    name: 'data-type',
    type: 'String',
    description: 'Selects the notification variant, such as alert or toast.',
  },
] as const;

export const notificationParts = [
  { name: 'dismiss-btn', description: 'Close button on a dismissible notification.' },
] as const;

export const notificationSlots = [
  { name: '', description: 'Notification message content.' },
  { name: 'btns', description: 'Actions displayed alongside the notification message.' },
  { name: 'icon', description: 'Custom icon displayed beside the message.' },
] as const;

export const notificationEvents = [
  {
    name: 'dismiss',
    description: 'The user dismisses the notification.',
    detail: "class: the notification's class list.",
    tracking: true,
    trackingDetail: "event, element and target. class: the notification's class list.",
  },
] as const;

export const notificationCssVariables = [
  { name: '--bg-colour', description: 'Sets the background calculated for colour variants of the notification.' },
  { name: '--colour-heading', description: 'Sets the notification text colour used outside the danger variant.' },
  { name: '--colour-notification-bg', description: 'Sets the default notification background.' },
  { name: '--notification-gutter', description: 'Sets the horizontal padding inside the notification.' },
] as const;
