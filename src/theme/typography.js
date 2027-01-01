import defaultPalette from './palette';

export const fontFamily = '"Public Sans", "Roboto", "Helvetica", "Arial", sans-serif';

export function createTypography(palette = defaultPalette) {
  const primary = palette.text.primary;
  const secondary = palette.text.secondary;
  return {
    fontFamily,
    h1: { color: primary, fontWeight: 700, fontSize: '35px', letterSpacing: '-0.24px', lineHeight: '44px' },
    h2: { color: primary, fontWeight: 700, fontSize: '29px', letterSpacing: '-0.24px', lineHeight: '36px' },
    h3: { color: primary, fontWeight: 700, fontSize: '24px', letterSpacing: '-0.06px', lineHeight: '32px' },
    h4: { color: primary, fontWeight: 700, fontSize: '20px', letterSpacing: '-0.06px', lineHeight: '28px' },
    h5: { color: primary, fontWeight: 600, fontSize: '16px', letterSpacing: '-0.05px', lineHeight: '24px' },
    // h6 stays white as in the old theme: existing screens use it on
    // coloured bars and rely on that.
    h6: { color: palette.white, fontWeight: 600, fontSize: '14px', letterSpacing: '-0.05px', lineHeight: '22px' },
    subtitle1: { color: primary, fontSize: '16px', fontWeight: 600, letterSpacing: '-0.05px', lineHeight: '24px' },
    subtitle2: { color: secondary, fontWeight: 500, fontSize: '14px', letterSpacing: '-0.05px', lineHeight: '22px' },
    body1: { color: primary, fontSize: '14px', letterSpacing: '-0.05px', lineHeight: '22px' },
    body2: { color: secondary, fontSize: '12px', letterSpacing: '-0.04px', lineHeight: '18px' },
    button: { fontWeight: 700, fontSize: '14px', lineHeight: '24px' },
    caption: { color: secondary, fontSize: '12px', letterSpacing: '0.33px', lineHeight: '18px' },
    overline: { color: secondary, fontSize: '12px', fontWeight: 700, letterSpacing: '0.33px', lineHeight: '18px', textTransform: 'uppercase' },
  };
}

export default createTypography();
