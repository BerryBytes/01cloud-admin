import { colors } from '@material-ui/core';

const white = '#FFFFFF';
const black = '#000000';

// Grey scale shared with 01cloud-ui (#1C252E, #637381, #919EAB).
const grey = {
  50: '#FCFDFD',
  100: '#F9FAFB',
  200: '#F4F6F8',
  300: '#DFE3E8',
  400: '#C4CDD5',
  500: '#919EAB',
  600: '#637381',
  700: '#454F5B',
  800: '#1C252E',
  900: '#141A21',
};

const shared = {
  black,
  white,
  grey,
  primary: {
    contrastText: white,
    dark: colors.blue[900],
    main: colors.blue.A400,
    light: colors.blue[100],
  },
  secondary: {
    contrastText: white,
    dark: colors.pink[900],
    main: colors.pink.A400,
    light: colors.pink.A400,
  },
  success: {
    contrastText: white,
    dark: colors.green[900],
    main: colors.green[600],
    light: colors.green[400],
  },
  info: {
    contrastText: white,
    dark: colors.blue[900],
    main: colors.blue[600],
    light: colors.blue[400],
  },
  warning: {
    contrastText: white,
    dark: colors.orange[900],
    main: colors.orange[600],
    light: colors.orange[400],
  },
  error: {
    contrastText: white,
    dark: colors.red[900],
    main: colors.red[600],
    light: colors.red[400],
  },
};

const light = {
  ...shared,
  type: 'light',
  text: {
    primary: grey[800],
    secondary: grey[600],
    disabled: grey[500],
    link: colors.blue[600],
  },
  background: {
    default: grey[200],
    paper: white,
    // Solid dark surface used for primary actions, as in 01cloud-ui.
    primary: grey[800],
    neutral: 'rgba(145, 158, 171, 0.2)',
    hover: 'rgba(145, 158, 171, 0.08)',
    tableHead: grey[200],
    sidebar: white,
    appBar: 'rgba(255, 255, 255, 0.8)',
  },
  icon: grey[600],
  divider: 'rgba(145, 158, 171, 0.24)',
};

const dark = {
  ...shared,
  type: 'dark',
  primary: {
    ...shared.primary,
    main: colors.blue[400],
    light: 'rgba(66, 165, 245, 0.16)',
  },
  text: {
    primary: white,
    secondary: grey[500],
    disabled: grey[600],
    link: colors.blue[300],
  },
  background: {
    default: grey[900],
    paper: grey[800],
    primary: white,
    neutral: 'rgba(145, 158, 171, 0.16)',
    hover: 'rgba(145, 158, 171, 0.12)',
    tableHead: '#28323D',
    sidebar: grey[900],
    appBar: 'rgba(20, 26, 33, 0.8)',
  },
  icon: grey[500],
  divider: 'rgba(145, 158, 171, 0.2)',
};

export const THEME_MODES = ['light', 'dark'];

export function createPalette(mode = 'light') {
  return mode === 'dark' ? dark : light;
}

// Default export kept for modules that still import the palette directly.
export default light;
