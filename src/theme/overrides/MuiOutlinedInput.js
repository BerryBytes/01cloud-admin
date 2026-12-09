export default (palette) => ({
  root: {
    borderRadius: 8,
    '& $notchedOutline': {
      borderColor: palette.divider,
    },
    '&:hover:not($focused):not($error) $notchedOutline': {
      borderColor: palette.text.secondary,
    },
  },
});
