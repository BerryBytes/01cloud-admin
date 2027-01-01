export default (palette) => ({
  root: {
    borderRadius: 8,
  },
  contained: {
    boxShadow: 'none',
    // Default (no color prop) contained buttons were white in the old theme.
    backgroundColor: palette.background.paper,
    color: palette.text.primary,
    border: `1px solid ${palette.divider}`,
    '&:hover': {
      boxShadow: 'none',
      backgroundColor: palette.background.hover,
    },
  },
  containedPrimary: {
    border: 'none',
    '&:hover': {
      backgroundColor: palette.primary.dark,
    },
  },
  containedSecondary: {
    border: 'none',
  },
  outlined: {
    borderColor: palette.divider,
  },
});
