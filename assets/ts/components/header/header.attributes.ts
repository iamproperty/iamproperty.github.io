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

export const headerSlots = [
  { name: '', description: 'Main header content, such as the page title and supporting text.' },
  { name: 'badge', description: 'Badges shown alongside the header content.' },
  { name: 'before', description: 'Content placed before the main header content.' },
  { name: 'panel', description: "Content shown in the header's panel area." },
  { name: 'toolbox', description: "Controls shown in the header's toolbox area." },
] as const;

export const headerCssVariables = [
  { name: '--colour-body', description: 'Sets the text colour used for the header body copy.' },
  { name: '--padding-bottom', description: 'Sets the padding below the header content.' },
  { name: '--padding-top', description: 'Sets the padding above the header content.' },
] as const;
