/** Attribute reference for this component. */
export const recordCardAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'border-0', description: 'Uses the borderless card treatment and removes its left body padding.' },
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
    name: 'data-avatar',
    type: 'String',
    description: 'URL of the avatar displayed in the card header.',
  },
  {
    name: 'data-image',
    type: 'String',
    description: 'URL of the decorative header image.',
    onChange: 'Updates the source of an existing header image.',
  },
  {
    name: 'data-total',
    type: 'String',
    description: 'Displays a total beneath the card body.',
  },
] as const;

export const recordCardParts = [
  { name: 'avatar', description: 'Avatar image added to the header when data-avatar is supplied.' },
  { name: 'body', description: 'Main content area containing the default slot and secondary actions.' },
  { name: 'details', description: 'Container for content placed in the details slot.' },
  { name: 'footer', description: 'Container for content placed in the footer slot.' },
  { name: 'head', description: 'Header area containing the head slot and any generated image.' },
  { name: 'image', description: 'Decorative header image created when data-image is supplied.' },
  { name: 'secondary', description: 'Slot for secondary actions in the card body.' },
] as const;

export const recordCardSlots = [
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

export const recordCardCssVariables = [
  { name: '--card-badges-bottom-padding', description: 'Sets the padding below the badges.' },
  { name: '--card-badges-top-padding', description: 'Sets the padding above the badges.' },
  { name: '--card-bg', description: 'Sets the card background.' },
  { name: '--card-body-bottom-padding', description: 'Sets the padding below the card body.' },
  { name: '--card-body-fs', description: 'Sets the font size of supporting text in the card body.' },
  { name: '--card-body-lh', description: 'Sets the line height of supporting text in the card body.' },
  { name: '--card-body-top-padding', description: 'Sets the padding above the card body.' },
  { name: '--card-border-radius', description: "Sets the card's corner radius." },
  { name: '--card-box-shadow', description: 'Sets the card shadow. Use none to remove it.' },
  { name: '--card-footer-bottom-padding', description: 'Sets the padding below the footer content.' },
  { name: '--card-footer-top-padding', description: 'Sets the padding above the footer content.' },
  { name: '--card-fs', description: 'Sets the base font size of the card.' },
  { name: '--card-gap', description: 'Sets the spacing above supporting text in the card body.' },
  { name: '--card-head-height', description: 'Sets the minimum height of the record header.' },
  { name: '--card-head-overlay', description: "Sets the overlay drawn over the card's header image." },
  {
    name: '--card-icon-right',
    description: 'Sets the spacing after slotted icons.',
  },
  { name: '--card-left-padding', description: 'Sets the left padding of the body, badges and footer.' },
  { name: '--card-lh', description: 'Sets the base line height of the card.' },
  { name: '--card-right-padding', description: 'Sets the right padding of the body, badges and footer.' },
  {
    name: '--hover-outline-colour-default',
    description: 'Sets the fallback outline colour when the record card is hovered or focused.',
  },
  {
    name: '--record-colour',
    description: 'Sets the background behind the record icon or initials. Record types can supply their own colour.',
  },
  { name: '--record-icon', description: 'Sets the glyph used for the record type icon.' },
  { name: '--record-icon-font', description: 'Sets the font that supplies the record type icon glyph.' },
] as const;
