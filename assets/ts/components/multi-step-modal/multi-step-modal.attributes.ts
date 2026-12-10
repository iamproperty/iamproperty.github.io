/** Attribute reference for this component. */
export const multiStepModalAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-image',
    type: 'String',
    description: 'Listed as a watched attribute. The component has no handler for rendering or updating an image.',
    onChange: 'Changes currently have no effect.',
  },
  {
    name: 'id',
    type: 'String',
    description: 'Identifies the multi-step dialog so a trigger can open it.',
  },
] as const;

export const multiStepModalSlots = [
  { name: '', description: 'The modal form and its fieldsets, with one fieldset for each step.' },
] as const;

export const multiStepModalEvents = [
  {
    name: 'closeModal',
    description: 'The modal closes.',
    trackingDetail: 'event and id.',
    target: 'dataLayer',
    manual: true,
  },
  { name: 'modal-closed', description: 'The modal closes.', detail: 'modalId: the modal ID.' },
  { name: 'modal-opened', description: 'The modal opens.', detail: 'modalId: the modal ID.' },
  {
    name: 'openModal',
    description: 'The modal opens.',
    trackingDetail: 'event and id.',
    target: 'dataLayer',
    manual: true,
  },
] as const;
