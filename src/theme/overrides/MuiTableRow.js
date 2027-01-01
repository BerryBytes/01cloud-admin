export default (palette) => ({
  root: {
    '&$selected': {
      backgroundColor: palette.background.hover,
    },
    '&$hover': {
      '&:hover': {
        backgroundColor: palette.background.hover,
      },
    },
  },
});
