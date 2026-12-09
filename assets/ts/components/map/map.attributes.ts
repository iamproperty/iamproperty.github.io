/** Attribute reference for this component. */
export const mapAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-debug',
    type: 'Presence',
    description: 'Registers a map click handler that reads the current centre and zoom for debugging.',
  },
  {
    name: 'data-for',
    type: 'String',
    description: 'ID of an external table that supplies map data.',
  },
  {
    name: 'data-latitude',
    type: 'String',
    description: 'Sets the latitude of the map centre.',
  },
  {
    name: 'data-longitude',
    type: 'String',
    description: 'Sets the longitude of the map centre.',
  },
  {
    name: 'data-max-zoom',
    type: 'String',
    description: 'Maximum map zoom level.',
  },
  {
    name: 'data-min-zoom',
    type: 'String',
    description: 'Minimum map zoom level.',
  },
] as const;

export const mapParts = [
  { name: 'map', description: 'Element where the map is rendered.' },
  { name: 'wrapper', description: 'Outer container that sizes the map.' },
] as const;
