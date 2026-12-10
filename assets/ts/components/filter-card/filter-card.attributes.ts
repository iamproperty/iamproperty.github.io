/** Attribute reference for this component. */
export const filterCardAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'border-0', description: 'Uses the borderless card treatment and removes its left body padding.' },
      { name: 'card--flag', description: 'Adds a flag in the top-right corner of the card.' },
      { name: 'card--has-icon', description: 'Adjusts the card spacing for icon content.' },
      { name: 'card--plain', description: 'Hides the trailing arrow and applies even top and bottom body padding.' },
      {
        name: 'colour-*',
        description: 'Uses a design system colour class, such as colour-danger, to set the component accent.',
      },
    ],
  },
  {
    name: 'css',
    type: 'String',
    description: "URL of an additional stylesheet imported into the component's shadow DOM.",
  },
  {
    name: 'data-image',
    type: 'String',
    description: 'URL of the decorative header image.',
  },
  {
    name: 'data-total',
    type: 'String',
    description: 'Shows the numeric total in the filter card and updates it when the attribute changes.',
    onChange: 'Creates or updates the total displayed in the card body.',
  },
] as const;

export const filterCardParts = [
  { name: 'body', description: 'Main content area containing the default slot and secondary actions.' },
  { name: 'details', description: 'Container for content placed in the details slot.' },
  { name: 'footer', description: 'Container for content placed in the footer slot.' },
  { name: 'head', description: 'Header area containing the head slot and any generated image.' },
  { name: 'image', description: 'Decorative header image created when data-image is supplied.' },
  { name: 'secondary', description: 'Slot for secondary actions in the card body.' },
] as const;

export const filterCardSlots = [
  { name: '', description: 'Main card body, typically a title and supporting text.' },
  { name: 'badges', description: 'One or more badges near the top of the card.' },
  { name: 'checkbox', description: 'Labelled checkbox for selecting the card.' },
  { name: 'details', description: 'Additional content between the card body and footer.' },
  { name: 'footer', description: 'Supplementary content at the bottom of the card.' },
  {
    name: 'head',
    description: 'Custom header content. Use this slot for an image that needs meaningful alternative text.',
  },
  { name: 'secondary', description: 'A separate visible action in the card body.' },
  { name: 'total-icon', description: 'Icon displayed beneath the body content when data-total is omitted.' },
] as const;

export const filterCardEvents = [
  {
    name: 'select-card',
    description: 'The card is selected with its checkbox or toggle button.',
    detail: 'Card value and input name for a checkbox, or button name for a toggle button.',
    tracking: true,
    trackingDetail:
      'event, element and target. Card value and input name for a checkbox, or button name for a toggle button.',
  },
  {
    name: 'unselect-card',
    description: 'The card is deselected with its checkbox or toggle button.',
    detail: 'Card value and input name for a checkbox, or button name for a toggle button.',
    tracking: true,
    trackingDetail:
      'event, element and target. Card value and input name for a checkbox, or button name for a toggle button.',
  },
] as const;

export const filterCardCssVariables = [
  { name: '--card-badges-bottom-padding', description: 'Sets the padding below the badges.' },
  { name: '--card-badges-top-padding', description: 'Sets the padding above the badges.' },
  { name: '--card-bg', description: 'Sets the card background.' },
  { name: '--card-body-bottom-padding', description: 'Sets the padding below the card body.' },
  { name: '--card-body-fs', description: 'Sets the font size of supporting text in the card body.' },
  { name: '--card-body-lh', description: 'Sets the line height of supporting text in the card body.' },
  { name: '--card-body-top-padding', description: 'Sets the padding above the card body.' },
  { name: '--card-border-radius', description: "Sets the card's corner radius." },
  { name: '--card-box-shadow', description: 'Sets the card shadow. Use none to remove it.' },
  { name: '--card-flag-icon', description: 'Sets the icon glyph shown by the card flag variant.' },
  { name: '--card-footer-bottom-padding', description: 'Sets the padding below the footer content.' },
  { name: '--card-footer-top-padding', description: 'Sets the padding above the footer content.' },
  { name: '--card-fs', description: 'Sets the base font size of the card.' },
  { name: '--card-gap', description: 'Sets the spacing above supporting text in the card body.' },
  { name: '--card-head-height', description: 'Sets the minimum header height when the header contains an image.' },
  { name: '--card-head-overlay', description: "Sets the overlay drawn over the card's header image." },
  {
    name: '--card-icon-right',
    description: 'Sets the spacing after slotted icons.',
  },
  { name: '--card-left-padding', description: 'Sets the left padding of the body, badges and footer.' },
  { name: '--card-lh', description: 'Sets the base line height of the card.' },
  { name: '--card-right-padding', description: 'Sets the right padding of the body, badges and footer.' },
] as const;
