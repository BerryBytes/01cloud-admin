export default (palette) => ({
  root: {
    margin: '0 4px',
    borderRadius: 6,
    fontSize: 14,
    '&:hover': {
      backgroundColor: palette.background.hover,
    },
    '&$selected, &$selected:hover': {
      backgroundColor: palette.background.hover,
      fontWeight: 600,
    },
  },
});
