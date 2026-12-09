/** Attribute reference for this component. */
export const milestoneAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [],
  },
  {
    name: 'data-items',
    type: 'String',
    description: 'JSON array of tasks displayed beneath the milestone.',
  },
  {
    name: 'data-status',
    type: 'String',
    description: 'Sets the milestone status used to render its indicator.',
  },
] as const;

export const milestoneParts = [
  { name: 'milestone-intro', description: 'Slot for the milestone introduction or heading.' },
  { name: 'milestone-task-wrap', description: 'Container populated with tasks for the milestone.' },
  { name: 'milestone-wrap', description: 'Outer panel for the milestone status, introduction and tasks.' },
  { name: 'status', description: 'Status label generated when data-status is supplied.' },
] as const;
