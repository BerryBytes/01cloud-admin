import { createMuiTheme } from '@material-ui/core';

import { createPalette } from './palette';
import { createTypography } from './typography';
import createOverrides from './overrides';

export function createAppTheme(mode = 'light') {
  const palette = createPalette(mode);
  const typography = createTypography(palette);
  return createMuiTheme({
    palette,
    typography,
    overrides: createOverrides(palette, typography),
    shape: {
      borderRadius: 8,
    },
    zIndex: {
      appBar: 1200,
      drawer: 1100,
    },
  });
}

// Default export kept for modules that still import the theme directly.
export default createAppTheme('light');
