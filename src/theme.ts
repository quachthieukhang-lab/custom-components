import { createTheme, type MantineColorsTuple } from '@mantine/core';

/** Green-F88 50–900 trong F88 DS - OLD / Backup */
const greenF88: MantineColorsTuple = [
  '#edfaf7',
  '#daf2ed',
  '#a8e0d1',
  '#7ccfb6',
  '#32a87d',
  '#00844a',
  '#007840',
  '#006332',
  '#004f24',
  '#003b18',
];

export const theme = createTheme({
  fontFamily: 'Inter, sans-serif',
  primaryColor: 'f88',
  primaryShade: 5,
  colors: { f88: greenF88 },
});
