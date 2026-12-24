/** Attribute reference for this component. */
export const carouselAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      {
        name: 'carousel--article-cards',
        description: 'Applies the compact sizing and spacing used for article cards in a carousel.',
      },
      { name: 'thumbnails', description: 'Uses the thumbnail carousel layout.' },
    ],
  },
  {
    name: 'data-current',
    type: 'String',
    description: 'Stores the current slide or indicator position. The carousel updates this as the user navigates.',
  },
  {
    name: 'data-mdcols',
    type: 'String',
    description: 'Controls the number of items advanced per step at medium viewport widths.',
  },
  {
    name: 'data-smcols',
    type: 'String',
    description: 'Controls the number of items advanced per step at small viewport widths.',
  },
] as const;

export const carouselParts = [
  { name: 'carousel__controls', description: 'Container for the pagination pips and progress indicators.' },
  { name: 'carousel__pips', description: 'Wrapper for the carousel pagination dots.' },
  { name: 'carousel__progress-md', description: 'Progress indicator used by the medium-breakpoint layout.' },
  { name: 'carousel__progress-sm', description: 'Progress indicator used by the small-breakpoint layout.' },
  { name: 'carousel__progress-xs', description: 'Progress indicator used by the extra-small layout.' },
] as const;

export const carouselSlots = [{ name: '', description: 'Slides in the carousel, in display order.' }] as const;

export const carouselEvents = [
  {
    name: 'snap-to',
    description: 'The carousel scrolls and snaps to a different item.',
    detail: 'item: the one-based item index.',
  },
] as const;

export const carouselCssVariables = [
  {
    name: '--button-height',
    description: 'Sets the size of the carousel navigation buttons and the space reserved for them.',
  },
  {
    name: '--carousel-controls-display',
    description: "Controls whether the carousel's controls container is displayed.",
  },
  { name: '--carousel-mb', description: 'Sets the bottom margin of the carousel.' },
  {
    name: '--count',
    description:
      'Sets how many slides fit across the carousel. The column-count attributes supply this value at supported breakpoints.',
  },
  { name: '--marker-height', description: 'Sets the size of the carousel pagination markers.' },
  { name: '--marker-mb', description: 'Sets the margin below the carousel pagination markers.' },
] as const;
