export default (palette, typography) => ({
  root: {
    ...typography.body1,
    borderBottom: `1px dashed ${palette.divider}`,
  },
  head: {
    color: palette.text.secondary,
    fontWeight: 600,
  },
  stickyHeader: {
    backgroundColor: palette.background.tableHead,
  },
});
