const cardShadow = '0 0 2px 0 rgba(145, 158, 171, 0.2), 0px 12px 24px -4px rgba(145, 158, 171, 0.12)';

export default (palette) => ({
  root: {
    backgroundImage: 'none',
  },
  rounded: {
    borderRadius: 12,
  },
  elevation1: {
    boxShadow: palette.type === 'dark' ? `0 0 0 1px ${palette.divider}` : cardShadow,
  },
});
