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

export const barchartEvents = [
  {
    name: 'view-change',
    description: 'The user toggles a dataset in the chart key.',
    detail: 'data-dataset: the dataset identifier. label: its label. checked: whether it is visible.',
    tracking: true,
    trackingDetail:
      'event, element and target. data-dataset: the dataset identifier. label: its label. checked: whether it is visible.',
  },
] as const;

export const barchartCssVariables = [
  { name: '--chart-bar-alignment', description: 'Aligns the bars within their plot cells.' },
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
  { name: '--chart-colour-danger', description: 'Sets the series colour used by the danger variant.' },
  { name: '--chart-colour-success', description: 'Sets the series colour used by the success variant.' },
  { name: '--chart-colour-warning', description: 'Sets the series colour used by the warning variant.' },
  { name: '--chart-details-bg', description: 'Sets the background of the chart details popover.' },
  { name: '--chart-details-shadow', description: 'Sets the shadow of the chart details popover.' },
  { name: '--chart-font-weight', description: 'Sets the default font weight of chart text.' },
  {
    name: '--chart-height',
    description: 'Sets the plot height in the smaller layout. On iam-barchart, set it on the outer CSS part.',
    manual: true,
  },
  {
    name: '--chart-height-lg',
    description: 'Sets the plot height in the larger layout. On iam-barchart, set it on the outer CSS part.',
    manual: true,
  },
  { name: '--chart-text-color', description: 'Sets the default colour of chart text.' },
  { name: '--chart-yaxis-fs', description: 'Sets the font size of vertical axis labels.' },
  { name: '--chart-yaxis-fw', description: 'Sets the font weight of vertical axis labels.' },
  { name: '--fc-group-width', description: 'Sets the space reserved beside group labels in a fit-content bar chart.' },
  { name: '--fc-value-width', description: 'Sets the width of value cells in a fit-content bar chart.' },
  {
    name: '--single-key-display',
    description:
      'Set to flex to show the legend when it has only one dataset. The legend is normally hidden in that case.',
    manual: true,
  },
  {
    name: '--yaxis-display',
    description: 'Controls whether the vertical axis is displayed. The chart layout also sets this value when needed.',
  },
] as const;
