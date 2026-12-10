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

export const calendarSlots = [
  {
    name: '',
    description:
      'Calendar event elements with a datetime attribute. The component assigns them to the appropriate date cells automatically.',
  },
] as const;

export const calendarEvents = [
  {
    name: 'change-date',
    description: 'The date picker changes.',
    detail: 'date and view: the resulting calendar date and view.',
    tracking: true,
    trackingDetail: 'event, element and target. date and view: the resulting calendar date and view.',
  },
  {
    name: 'change-date-next',
    description: 'The user navigates to the next period.',
    detail: 'date and view: the resulting calendar date and view.',
    tracking: true,
    trackingDetail: 'event, element and target. date and view: the resulting calendar date and view.',
  },
  {
    name: 'change-date-previous',
    description: 'The user navigates to the previous period.',
    detail: 'date and view: the resulting calendar date and view.',
    tracking: true,
    trackingDetail: 'event, element and target. date and view: the resulting calendar date and view.',
  },
  {
    name: 'change-date-today',
    description: 'The user navigates to today.',
    detail: 'date and view: the resulting calendar date and view.',
    tracking: true,
    trackingDetail: 'event, element and target. date and view: the resulting calendar date and view.',
  },
  {
    name: 'change-view',
    description: 'The user switches calendar views.',
    detail: 'view and date: the resulting calendar view and date.',
    tracking: true,
    trackingDetail: 'event, element and target. view and date: the resulting calendar view and date.',
  },
  { name: 'close-settings', description: 'The calendar settings dialog closes.' },
  { name: 'open-filters', description: 'The user opens the calendar filters.' },
  { name: 'open-settings', description: 'The calendar settings dialog opens.' },
  {
    name: 'right-click',
    description: 'The user opens the context menu for a calendar cell.',
    detail: 'clientX, clientY, element and datetime identify the clicked position and date.',
  },
  { name: 'save-settings', description: 'The user saves the calendar settings.' },
] as const;

export const calendarCssVariables = [
  { name: '--alldayHeight', description: 'Sets the height reserved for the all-day event row.' },
  { name: '--columnHeadingFontSide', description: 'Sets the font size of calendar column headings.' },
  { name: '--columnHeadingFontWeight', description: 'Sets the font weight of calendar column headings.' },
  {
    name: '--columnHeadingLineHeight',
    description: 'Sets the line height and reserved height of calendar column headings.',
  },
  { name: '--event-colour-1', description: 'Sets the colour of calendar events assigned to palette position 1.' },
  { name: '--event-colour-2', description: 'Sets the colour of calendar events assigned to palette position 2.' },
  { name: '--event-colour-3', description: 'Sets the colour of calendar events assigned to palette position 3.' },
  { name: '--event-colour-4', description: 'Sets the colour of calendar events assigned to palette position 4.' },
  { name: '--event-colour-5', description: 'Sets the colour of calendar events assigned to palette position 5.' },
  { name: '--event-colour-6', description: 'Sets the colour of calendar events assigned to palette position 6.' },
  { name: '--event-colour-7', description: 'Sets the colour of calendar events assigned to palette position 7.' },
  { name: '--event-colour-8', description: 'Sets the colour of calendar events assigned to palette position 8.' },
  { name: '--event-colour-9', description: 'Sets the colour of calendar events assigned to palette position 9.' },
] as const;
