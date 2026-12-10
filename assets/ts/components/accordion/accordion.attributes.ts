/** Attribute reference for this component. Review inferred entries before using them as API documentation. */
export const accordionAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'accordion--keep-open', description: 'Allows more than one accordion item to stay open at a time.' },
    ],
  },
] as const;

export const accordionSlots = [
  { name: '', description: 'Accordion items. Each item supplies a title and the content to reveal when opened.' },
] as const;

export const accordionEvents = [
  {
    name: 'accordion-item-closed',
    description: 'An accordion item closes.',
    detail: 'title: the item summary text.',
    manual: true,
    tracking: true,
    trackingDetail: 'event, element and target. title: the item summary text.',
  },
  {
    name: 'accordion-item-opened',
    description: 'An accordion item opens.',
    detail: 'title: the item summary text.',
    manual: true,
    tracking: true,
    trackingDetail: 'event, element and target. title: the item summary text.',
  },
] as const;
