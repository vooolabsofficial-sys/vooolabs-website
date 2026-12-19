/**
 * VOOO LABS — Locked Brand Design Tokens & Wordmark Specification
 *
 * Single source of truth for approved UI colors, gradients, and wordmark dimensions.
 *
 * Approved Official Brand Logo: chunky VOOO LABS wordmark, locked letter colours.
 */

export const BRAND_LOGO = {
  wordmark: 'VOOO LABS',
  brandDisplayName: 'VOOO LABS',
  alt: 'VOOO LABS',
  componentPath: 'src/components/shared/VoooolabsLogo.tsx',
  svgViewBox: '-4 0 764 150',
  webPath: '/images/vooolabs-logo.png',
  width: 764,
  height: 150,
  masterDimensions: {
    width: 1203,
    height: 201,
  },
  paletteId: 'vooo-labs-chunky-wordmark',
  paletteName: 'VOOO LABS chunky wordmark (V blue, O indigo, O purple, O orange, LABS navy/white)',
  horizontalStopsHex: ['#4285F4', '#5B5BD6', '#7C3AED', '#F97316', '#0A0F1E'],
} as const;

export const WEBSITE_UI_COLORS = {
  surfaces: {
    primaryBackground: '#FFFFFF',
    secondarySurface: '#F8F9FC',
    darkFooterSurface: '#05070E',
    darkBandSurface: '#0A0F1E',
    subtleBorder: 'rgba(0, 0, 0, 0.08)',
  },
  typography: {
    headingInk: '#0A0F1E',
    bodyInk: '#1E293B',
    secondaryInk: '#4A5568',
    paragraphInk: '#475569',
    mutedInk: '#94A3B8',
  },
  coreAccents: {
    electricBlue: '#4285F4',
    filesDeepBlue: '#1A73E8',
    aiViolet: '#7C3AED',
    techOrange: '#F97316',
    emeraldGreen: '#10B981',
    emeraldDeepGreen: '#059669',
  },
  cssGradients: {
    brand: 'linear-gradient(135deg, #4285F4 0%, #7C3AED 50%, #F97316 100%)',
    shimmerText:
      'linear-gradient(90deg, #4285F4 0%, #7C3AED 25%, #F97316 50%, #7C3AED 75%, #4285F4 100%)',
    filesAccent: 'linear-gradient(135deg, #4285F4, #1a73e8)',
    smaranAccent: 'linear-gradient(135deg, #7C3AED, #F97316)',
    callmindAccent: 'linear-gradient(135deg, #10B981, #059669)',
    animatedMesh: 'linear-gradient(135deg, #4285F4, #7C3AED, #F97316, #10B981)',
  },
} as const;

/**
 * Locked letter colours of the real chunky VOOO LABS wordmark.
 */
export const PALETTE_1_LOGO_LETTER_STOPS = {
  V_blue: '#4285F4',
  O1_indigo: '#5B5BD6',
  O2_purple: '#7C3AED',
  O3_orange: '#F97316',
  LABS_navy: '#0A0F1E',
  LABS_white_on_dark: '#FFFFFF',
} as const;

export const BRAND_TOKENS = {
  logo: BRAND_LOGO,
  ui: WEBSITE_UI_COLORS,
  logoLetterStops: PALETTE_1_LOGO_LETTER_STOPS,
} as const;
