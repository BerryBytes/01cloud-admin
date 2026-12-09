export default (palette) => ({
  textColorInherit: {
    color: palette.text.secondary,
    opacity: 1,
    fontWeight: 500,
    '&$selected': {
      color: palette.text.primary,
      fontWeight: 600,
    },
  },
});
