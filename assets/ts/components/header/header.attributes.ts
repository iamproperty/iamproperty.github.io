/** Attribute reference for this component. */
export const headerAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [{ name: 'header--contain', description: 'Uses contain sizing for the header image.' }],
  },
  {
    name: 'image',
    type: 'String',
    description: 'URL of the header image passed to the picture source.',
  },
] as const;

export const headerParts = [
  { name: 'container', description: 'Layout container for the slotted header content.' },
  { name: 'gradient-background', description: 'Decorative SVG that draws the header background.' },
] as const;
