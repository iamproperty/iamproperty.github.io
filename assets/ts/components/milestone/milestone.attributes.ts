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

export const milestoneSlots = [
  { name: '', description: 'Task content for the milestone. The component can also render tasks from data-items.' },
  { name: 'milestone-intro', description: 'Title and summary content for the milestone.' },
] as const;

export const milestoneEvents = [
  {
    name: 'milestone-item-closed',
    description: 'A milestone task is collapsed.',
    detail: 'title: the task name.',
    manual: true,
    tracking: true,
    trackingDetail: 'event, element and target. title: the task name.',
  },
  {
    name: 'milestone-item-opened',
    description: 'A milestone task is expanded.',
    detail: 'title: the task name.',
    manual: true,
    tracking: true,
    trackingDetail: 'event, element and target. title: the task name.',
  },
] as const;

export const milestoneCssVariables = [
  { name: '--milestone-default-background', description: 'Sets the default background colour of the milestone panel.' },
  {
    name: '--milestone-divider-colour',
    description: 'Sets the colour of the line connecting successive milestones. Set it on the milestone elements.',
  },
  {
    name: '--milestone-future-background',
    description: 'Sets the background colour of milestone panels after the current one.',
  },
  { name: '--milestone-panel-border', description: 'Sets the border colour of the milestone panel.' },
] as const;
