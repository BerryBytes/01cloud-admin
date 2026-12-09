import { alpha } from '@material-ui/core/styles';

export default (palette, typography) => ({
  '@global': {
    // Palette as CSS custom properties, for the plain .css files.
    ':root': {
      colorScheme: palette.type,
      '--app-bg': palette.background.default,
      '--app-paper': palette.background.paper,
      '--app-surface-muted': palette.background.tableHead,
      '--app-hover': palette.background.hover,
      '--app-text': palette.text.primary,
      '--app-text-secondary': palette.text.secondary,
      '--app-text-disabled': palette.text.disabled,
      '--app-divider': palette.divider,
      '--app-primary': palette.primary.main,
      '--app-primary-dark': palette.primary.dark,
      '--app-primary-contrast': palette.primary.contrastText,
      '--app-primary-soft': alpha(palette.primary.main, 0.08),
      '--app-success': palette.success.main,
      '--app-warning': palette.warning.main,
      '--app-error': palette.error.main,
      '--app-info': palette.info.main,
    },
    // Material-UI applies typography.body2 (12px) to <body>; keep the
    // browser default size the admin had before CssBaseline was added.
    body: {
      backgroundColor: palette.background.default,
      color: palette.text.primary,
      fontFamily: typography.fontFamily,
      fontSize: '1rem',
      lineHeight: 1.5,
      letterSpacing: 'normal',
    },
    // Legacy utility classes from index.css that hard-code colours.
    '.textPrimary': {
      color: `${palette.primary.main} !important`,
    },
    '.greyTitle': {
      color: palette.text.secondary,
    },
    '.lightGreyTitle': {
      color: palette.text.disabled,
    },
    '::selection': {
      backgroundColor: palette.primary.light,
    },
  },
});
