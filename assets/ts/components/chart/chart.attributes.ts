/** Attribute reference for this component. */
export const chartAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'chart--display-data', description: 'Shows values next to the corresponding bars.' },
      { name: 'chart--no-animate', description: "Disables the chart's entrance animation." },
      { name: 'chart--show-totals', description: 'Displays chart totals.' },
      { name: 'chart--value-order', description: 'Orders chart values from highest to lowest.' },
    ],
  },
  {
    name: 'css',
    type: 'String',
    description: "URL of an additional stylesheet imported into the component's shadow DOM.",
  },
  {
    name: 'data-currency',
    type: 'String',
    description: 'Formats the chart total as currency for supported values such as GBP.',
  },
  {
    name: 'data-end',
    type: 'String',
    description: 'Sets the end value used when generating incremented chart positions.',
  },
  {
    name: 'data-events',
    type: 'String',
    description: 'JSON configuration for event markers on the chart.',
  },
  {
    name: 'data-guidelines',
    type: 'String',
    description: 'Comma-separated axis values at which to draw guide lines.',
  },
  {
    name: 'data-increment',
    type: 'String',
    description: 'Sets the spacing between generated chart positions.',
  },
  {
    name: 'data-max',
    type: 'String',
    description: 'Upper bound of the chart scale.',
  },
  {
    name: 'data-min',
    type: 'String',
    description: 'Lower bound of the chart scale.',
  },
  {
    name: 'data-series',
    type: 'Presence',
    description: 'Disables the automatic chart data observer when series data is managed separately.',
  },
  {
    name: 'data-slope',
    type: 'String',
    description: 'Enables a trend line and supplies its slope.',
  },
  {
    name: 'data-start',
    type: 'String',
    description: 'Sets the start value used when generating incremented chart positions.',
  },
  {
    name: 'data-targets',
    type: 'String',
    description: 'JSON configuration for chart target markers.',
  },
  {
    name: 'data-total',
    type: 'String',
    description: 'Stores the aggregate total used in the chart summary. The chart can recalculate this value.',
  },
  {
    name: 'data-total-format',
    type: 'String',
    description: 'Formats the chart total using a template where {i} represents the value.',
  },
  {
    name: 'data-type',
    type: 'String',
    description: 'Selects the initial chart type.',
  },
  {
    name: 'data-types',
    type: 'String',
    description: 'Comma-separated chart types offered by the chart view selector.',
  },
  {
    name: 'data-xaxis',
    type: 'String',
    description: 'Comma-separated values for the horizontal axis labels.',
  },
  {
    name: 'data-yaxis',
    type: 'String',
    description: 'Comma-separated values for the vertical axis labels.',
  },
  {
    name: 'data-yint',
    type: 'String',
    description: 'Sets the y-intercept of the trend line.',
  },
] as const;

export const chartCssVariables = [
  { name: '--chart-colour-1', description: 'Sets palette colour 1 for the data series or categories that use it.' },
  { name: '--chart-colour-10', description: 'Sets palette colour 10 for the data series or categories that use it.' },
  { name: '--chart-colour-2', description: 'Sets palette colour 2 for the data series or categories that use it.' },
  { name: '--chart-colour-3', description: 'Sets palette colour 3 for the data series or categories that use it.' },
  { name: '--chart-colour-4', description: 'Sets palette colour 4 for the data series or categories that use it.' },
  { name: '--chart-colour-5', description: 'Sets palette colour 5 for the data series or categories that use it.' },
  { name: '--chart-colour-6', description: 'Sets palette colour 6 for the data series or categories that use it.' },
  { name: '--chart-colour-7', description: 'Sets palette colour 7 for the data series or categories that use it.' },
  { name: '--chart-colour-8', description: 'Sets palette colour 8 for the data series or categories that use it.' },
  { name: '--chart-colour-9', description: 'Sets palette colour 9 for the data series or categories that use it.' },
  { name: '--chart-height', description: 'Sets the default plot height.' },
  { name: '--chart-height-lg', description: 'Sets the plot height in the wider layout.' },
] as const;
