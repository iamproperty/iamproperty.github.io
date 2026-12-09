/** Attribute reference for this component. */
export const barchartAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'chart--display-data', description: 'Shows values next to the corresponding bars.' },
      {
        name: 'chart--fit-content',
        description:
          'Sizes a vertical bar chart to its contents. The component applies this automatically for charts with ten or fewer bars.',
      },
      { name: 'chart--horizontal', description: 'Uses the horizontal chart layout.' },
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

export const barchartParts = [
  { name: 'chart', description: 'Plot container that holds the rendered chart and its guides.' },
  { name: 'chart-key', description: 'Legend that contains the dataset controls.' },
  { name: 'group', description: 'Table row for a group of data used to render the chart.' },
  { name: 'guidelines', description: 'Container for the lines drawn across the plot.' },
  { name: 'key', description: 'Label for a dataset in the chart legend.' },
  { name: 'key-checked', description: 'Legend label while its dataset is visible.' },
  { name: 'key-unchecked', description: 'Legend label while its dataset is hidden.' },
  { name: 'outer', description: 'Outer layout containing the legend and plot.' },
  { name: 'popover', description: 'Data-value text used in chart popovers.' },
  { name: 'spacer', description: 'Spacer used to reserve room beneath the plot.' },
  {
    name: 'tooltip',
    description: 'Button created when a column heading or the first cell of a row has a title attribute.',
  },
  { name: 'tooltip__content', description: "Popover containing the chart heading's help text." },
  { name: 'value', description: 'Table cell containing a plotted data value.' },
  { name: 'wrapper', description: 'Plot layout that contains the chart and its vertical axis.' },
  { name: 'xaxis-label', description: 'Label cell for a category on the chart axis.' },
  { name: 'yaxis', description: 'Container for the vertical axis labels.' },
] as const;
