/** Attribute reference for this component. */
export const doughnutchartAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'chart--horizontal', description: 'Uses the horizontal chart layout.' },
      { name: 'chart--lg', description: 'Uses the large doughnut chart size.' },
      { name: 'chart--show-totals', description: 'Displays each segment value in the horizontal chart key.' },
      { name: 'chart--sm', description: 'Uses the small doughnut chart size.' },
      { name: 'chart--stacked', description: 'Stacks series within each chart category.' },
      { name: 'chart-colour--danger', description: 'Uses the danger colour for chart data.' },
      { name: 'chart-colour--success', description: 'Uses the success colour for chart data.' },
      { name: 'chart-colour--warning', description: 'Uses the warning colour for chart data.' },
    ],
  },
  {
    name: 'css',
    type: 'String',
    description: "URL of an additional stylesheet imported into the component's shadow DOM.",
  },
  {
    name: 'data-guidelines',
    type: 'String',
    description: 'Comma-separated axis values at which to draw guide lines.',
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
    name: 'data-xaxis',
    type: 'String',
    description: 'Comma-separated values for the horizontal axis labels.',
  },
  {
    name: 'data-yaxis',
    type: 'String',
    description: 'Comma-separated values for the vertical axis labels.',
  },
] as const;

export const doughnutchartParts = [
  { name: 'chart', description: 'Container used to render the doughnut plot.' },
  { name: 'chart-key', description: 'Legend that contains the dataset controls.' },
  { name: 'group', description: 'Table row for a group of data used to render the chart.' },
  { name: 'guidelines', description: 'Container reserved for plot guides in the shared chart layout.' },
  { name: 'key', description: 'Label for a dataset in the chart legend.' },
  { name: 'key-checked', description: 'Legend label while its dataset is visible.' },
  { name: 'key-unchecked', description: 'Legend label while its dataset is hidden.' },
  { name: 'outer', description: 'Outer layout containing the legend and plot.' },
  { name: 'popover', description: 'Data-value text used in chart popovers.' },
  { name: 'spacer', description: 'Spacer element beneath the plot in the shared chart layout.' },
  { name: 'value', description: 'Table cell containing a plotted data value.' },
  { name: 'wrapper', description: 'Layout wrapper around the doughnut graphic.' },
  { name: 'xaxis-label', description: 'Label cell for a category on the chart axis.' },
  { name: 'yaxis', description: 'Axis container in the shared chart layout, which is hidden in the doughnut view.' },
] as const;
