export const palette = {
  gumLeaf: '#315A42',
  eucalyptus: '#A8CDBE',
  paper: '#F4EFE6',
  wattle: '#D8A15D',
  clay: '#A86238',
  harbour: '#3B7EA1',
  ink: '#172018',
  white: '#FFFFFF',
};

export const brand = {
  name: 'zpoints',
  byline: 'by Recipie',
  positioning: 'A local dining network, not another points app.',
  route: 'Fresh, earthy, approachable',
  palette,
};

export const colors = {
  background: palette.paper,
  surface: '#FFFDF8',
  surfaceRaised: palette.white,
  surfaceMuted: '#E8F0EA',
  surfaceWarm: '#F1E7D8',
  text: palette.ink,
  muted: '#5F6C62',
  primary: palette.gumLeaf,
  primaryDark: '#254734',
  primarySoft: '#DCE9DE',
  accent: palette.wattle,
  accentSoft: '#F2DEC0',
  clay: palette.clay,
  claySoft: '#F1DCD0',
  harbour: palette.harbour,
  harbourSoft: '#D7E8EF',
  eucalyptus: palette.eucalyptus,
  gold: palette.wattle,
  border: '#DED2C1',
  tabBar: '#FFFDF8',
  danger: '#A84B38',
  success: palette.gumLeaf,
  barcode: palette.ink,
  barcodeBackground: palette.white,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const radius = {
  sm: 6,
  md: 8,
  lg: 8,
  pill: 999,
};

export const typography = {
  pageTitle: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '900' as const,
  },
  display: {
    fontSize: 42,
    lineHeight: 48,
    fontWeight: '900' as const,
  },
  sectionTitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '900' as const,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700' as const,
  },
};

export const shadows = {
  card: {
    shadowColor: palette.ink,
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 18,
    elevation: 3,
  },
  subtle: {
    shadowColor: palette.ink,
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 2,
  },
};
