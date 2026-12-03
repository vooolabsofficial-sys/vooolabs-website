/**
 * VOOO LABS — Locked Brand Design Tokens & Wordmark Specification
 *
 * Single source of truth for approved UI colors, gradients, and wordmark dimensions.
 *
 * Approved Official Brand Logo Palette: Website Brand Match (Electric Blue -> AI Violet -> Tech Orange).
 */

export const BRAND_LOGO = {
  wordmark: 'VOOOLABS',
  brandDisplayName: 'VOOO LABS',
  alt: 'VOOOLABS',
  componentPath: 'src/components/shared/VoooolabsLogo.tsx',
  svgViewBox: '0 0 1188 184',
  webPath: '/images/vooolabs-logo.png',
  width: 1188,
  height: 184,
  masterDimensions: {
    width: 1782,
    height: 276,
  },
  paletteId: 'palette-1-website-brand-match',
  paletteName: 'Website Brand Match (Electric Blue -> AI Violet -> Tech Orange)',
  horizontalStopsHex: [
    '#2579F2',
    '#1F79E1',
    '#475BEC',
    '#742BEB',
    '#3B1598',
    '#E6705A',
    '#0A45D1',
    '#D66213',
  ],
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
 * Exact RGBA alpha=255 pixel hex stops sampled directly from the locked
 * Palette 1 connected VOOOLABS 3D folded ribbon master render.
 */
export const PALETTE_1_LOGO_LETTER_STOPS = {
  V_left_blue: '#2172E7',
  V_highlight_cyan: '#38ABF9',
  O1_cobalt_blue: '#0D5ADA',
  O2_lavender_violet: '#4161E3',
  O3_violet: '#742CE4',
  L_indigo_violet: '#4519A4',
  A_outer_purple: '#7240DB',
  A_inner_orange: '#F57011',
  B_royal_blue: '#0C46CE',
  S_cobalt_body: '#1755E0',
  S_amber_orange: '#CC6C0E',
} as const;

export const BRAND_TOKENS = {
  logo: BRAND_LOGO,
  ui: WEBSITE_UI_COLORS,
  logoLetterStops: PALETTE_1_LOGO_LETTER_STOPS,
} as const;
