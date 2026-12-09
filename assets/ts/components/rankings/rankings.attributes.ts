/** Attribute reference for this component. */
export const rankingsAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'hide-leaderboard', description: 'Hides the leaderboard.' },
      { name: 'hide-podium', description: 'Hides the podium.' },
      { name: 'hide-progress', description: 'Hides the progress bars in the leaderboard.' },
      { name: 'hide-value', description: 'Hides the displayed values in the leaderboard.' },
      { name: 'leaderboard-scroll', description: 'Makes the leaderboard scrollable.' },
      { name: 'stick-highlighted', description: 'Keeps the highlighted row near the top as the leaderboard scrolls.' },
    ],
  },
  {
    name: 'data-max',
    type: 'String',
    description: 'Sets the upper scale bound used to size positions in the rankings display.',
  },
] as const;

export const rankingsParts = [
  { name: 'leaderboard', description: 'Scrollable container that holds the slotted leaderboard content.' },
] as const;
