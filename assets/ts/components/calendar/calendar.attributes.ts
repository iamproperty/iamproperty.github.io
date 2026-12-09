/** Attribute reference for this component. */
export const calendarAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      {
        name: 'calendar--multi',
        description: 'Styles calendar events by their calendar rather than by their event type.',
      },
    ],
  },
  {
    name: 'css',
    type: 'String',
    description: "URL of an additional stylesheet imported into the component's shadow DOM.",
  },
  {
    name: 'data-calendars',
    type: 'String',
    description: 'Comma-separated names of the calendars displayed in the calendar.',
    onChange: 'Rebuilds the calendar list and refreshes the displayed calendar.',
  },
  {
    name: 'data-end-time',
    type: 'String',
    description: "Sets the end time for the calendar's working-hours setting.",
  },
  {
    name: 'data-hide-weekends',
    type: 'Presence',
    description: 'Hides weekend days in views that support the weekend setting.',
  },
  {
    name: 'data-start-time',
    type: 'String',
    description: "Sets the start time for the calendar's working-hours setting.",
  },
  {
    name: 'data-sunday-first',
    type: 'Presence',
    description: 'Starts the calendar week on Sunday.',
  },
  {
    name: 'data-time',
    type: 'String',
    description: 'Sets the hour and minute used to position the current-time indicator.',
  },
  {
    name: 'data-view',
    type: 'String',
    description: 'Sets the active calendar view, such as month.',
    onChange: 'Switches the view picker to the new value and refreshes the displayed view.',
  },
  {
    name: 'data-views',
    type: 'String',
    description: 'Controls the available options passed to the calendar view picker.',
  },
] as const;

export const calendarParts = [
  { name: 'calendar', description: 'Month view container that holds the calendar grid.' },
] as const;
