/** Attribute reference for this component. */
export const bentoGridAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'css',
    type: 'String',
    description: "URL of an additional stylesheet imported into the component's shadow DOM.",
  },
] as const;

export const bentoGridSlots = [{ name: '', description: 'Items arranged by the bento grid.' }] as const;

export const bentoGridEvents = [
  { name: 'item-closed', description: 'A bento grid item collapses.', detail: 'title: the item summary text.' },
  { name: 'item-opened', description: 'A bento grid item expands.', detail: 'title: the item summary text.' },
] as const;
