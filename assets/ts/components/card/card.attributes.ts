/** Attribute reference shared by iam-card and the integration docs. */
export const cardAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      {
        name: 'article-card',
        description: 'Applies the article-card hover treatment when the slotted card link is hovered.',
      },
      { name: 'border-0', description: 'Uses the borderless card treatment and removes its left body padding.' },
      { name: 'card--article', description: 'Uses the compact article layout and hides the trailing arrow.' },
      { name: 'card--plain', description: 'Hides the trailing arrow and applies even top and bottom body padding.' },
      {
        name: 'colour-*',
        description: 'Adds a coloured left border. Use a design system class such as colour-danger.',
      },
    ],
  },
  {
    name: 'data-image',
    type: 'Image URL',
    required: false,
    description: 'Adds a decorative, lazy-loaded image to the card header.',
    onChange: 'Changes the source of an existing header image. Set the attribute initially to render the image.',
  },
  {
    name: 'data-illustration',
    type: 'Image URL',
    required: false,
    description: 'Adds a decorative illustration beside the body content when the card connects.',
  },
  {
    name: 'data-total',
    type: 'String',
    required: false,
    description:
      'Displays a total beneath the body content when the card connects and takes precedence over the total-icon slot.',
  },
  {
    name: 'css',
    type: 'Stylesheet URL',
    required: false,
    description: "Imports an additional stylesheet into the card's shadow DOM when the element is created.",
  },
] as const;

export const cardParts = [
  { name: 'body', description: 'Main content area containing the default slot and secondary actions.' },
  { name: 'details', description: 'Container for content placed in the details slot.' },
  { name: 'footer', description: 'Container for content placed in the footer slot.' },
  { name: 'head', description: 'Header area containing the head slot and any generated image.' },
  { name: 'image', description: 'Decorative header image created when data-image is supplied.' },
  { name: 'secondary', description: 'Slot for secondary actions in the card body.' },
] as const;

export const cardSlots = [
  { name: '', description: 'Main card body, typically a title and supporting text.' },
  { name: 'badges', description: 'One or more badges near the top of the card.' },
  { name: 'btns', description: "Links or buttons in the card's further actions menu." },
  { name: 'checkbox', description: 'Labelled checkbox for selecting the card.' },
  { name: 'details', description: 'Additional content between the card body and footer.' },
  { name: 'footer', description: 'Supplementary content at the bottom of the card.' },
  {
    name: 'head',
    description: 'Custom header content. Use this slot for an image that needs meaningful alternative text.',
  },
  { name: 'link', description: 'Full-card link overlay. Use one overlay per card.' },
  { name: 'primary-action', description: 'Link or button that covers the card and provides its main action.' },
  { name: 'secondary', description: 'A separate visible action in the top-right corner.' },
  { name: 'total-icon', description: 'Icon displayed beneath the body content when data-total is omitted.' },
] as const;

export const cardEvents = [
  {
    name: 'action-button-clicked',
    description: 'The user clicks an action in the card menu.',
    detail: "Title: the button's title attribute, or null if omitted.",
    tracking: true,
    trackingDetail: "event, element and target. Title: the button's title attribute.",
  },
  {
    name: 'secondary-button-clicked',
    description: 'The user clicks the secondary action.',
    detail: "Title: the button's title attribute, or null if omitted.",
    tracking: true,
    trackingDetail: "event, element and target. Title: the button's title attribute.",
  },
  {
    name: 'select-card',
    description: "The card's checkbox is selected.",
    detail: 'Card value and input name identify the checkbox. input name is null for an unnamed checkbox.',
    tracking: true,
    trackingDetail: 'event, element and target. Card value and input name identify the checkbox.',
  },
  {
    name: 'unselect-card',
    description: "The card's checkbox is cleared.",
    detail: 'Card value and input name identify the checkbox. input name is null for an unnamed checkbox.',
    tracking: true,
    trackingDetail: 'event, element and target. Card value and input name identify the checkbox.',
  },
] as const;

export const cardCssVariables = [
  { name: '--card-badges-bottom-padding', description: 'Sets the padding below the badges.' },
  { name: '--card-badges-top-padding', description: 'Sets the padding above the badges.' },
  { name: '--card-bg', description: 'Sets the card background.' },
  { name: '--card-body-bottom-padding', description: 'Sets the padding below the card body.' },
  { name: '--card-body-fs', description: 'Sets the font size of supporting text in the card body.' },
  { name: '--card-body-lh', description: 'Sets the line height of supporting text in the card body.' },
  { name: '--card-body-top-padding', description: 'Sets the padding above the card body.' },
  { name: '--card-border-radius', description: "Sets the card's corner radius." },
  { name: '--card-bottom-padding', description: 'Sets the bottom offset of the trailing arrow.' },
  { name: '--card-box-shadow', description: 'Sets the card shadow. Use none to remove it.' },
  { name: '--card-footer-bottom-padding', description: 'Sets the padding below the footer content.' },
  { name: '--card-footer-top-padding', description: 'Sets the padding above the footer content.' },
  { name: '--card-fs', description: 'Sets the base font size of the card.' },
  { name: '--card-gap', description: 'Sets the spacing above supporting text in the card body.' },
  { name: '--card-head-height', description: 'Sets the minimum header height when it contains an image.' },
  { name: '--card-head-overlay', description: "Sets the overlay drawn over the card's header image." },
  { name: '--card-icon-bg', description: "Sets the background behind the card's trailing arrow." },
  { name: '--card-icon-colour', description: "Sets the colour of the card's trailing arrow." },
  {
    name: '--card-icon-right',
    description: 'Sets the right offset of the trailing arrow and the spacing after slotted icons.',
  },
  { name: '--card-left-padding', description: 'Sets the left padding of the body, badges and footer.' },
  { name: '--card-lh', description: 'Sets the base line height of the card.' },
  { name: '--card-right-arrow-display', description: "Controls whether the card's trailing arrow is displayed." },
  { name: '--card-right-padding', description: 'Sets the right padding of the body, badges and footer.' },
  { name: '--colour', description: "Sets the card's accent colour." },
  { name: '--hover-outline-colour', description: 'Sets the outline colour when the card is hovered or focused.' },
  { name: '--outline-colour', description: 'Sets the card outline colour.' },
] as const;
