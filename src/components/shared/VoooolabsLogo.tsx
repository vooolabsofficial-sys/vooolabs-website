import { useId } from 'react';
import { BRAND_LOGO } from '../../content/brandTokens';

export interface VoooolabsLogoProps {
  /** Light surface: LABS in navy. Dark surface: LABS in white. */
  surface?: 'light' | 'dark';
  /** Full brand wordmark, or a faint silhouette watermark for dark surfaces. */
  variant?: 'brand' | 'watermark';
  /** Tailwind height/sizing classes; width scales via the intrinsic viewBox. */
  className?: string;
  /** Keep true when wrapped inside a labelled link (`aria-label="VOOO LABS Home"`), or set false when standalone. */
  decorative?: boolean;
}

/**
 * The real VOOO LABS wordmark (chunky letters, space before LABS).
 * Letter colours are locked: V #4285F4, O #5B5BD6, O #7C3AED, O #F97316,
 * LABS navy #0A0F1E on light / white on dark. Rendered as SVG text in the
 * CrazyBlocks face already self-hosted at /fonts/crazy-blocks/ so it stays
 * crisp at any size without shipping a raster logo.
 */
export default function VoooolabsLogo({
  surface = 'light',
  variant = 'brand',
  className = 'h-7 w-auto',
  decorative = true,
}: VoooolabsLogoProps) {
  const rawId = useId();
  const uid = `vlab-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const isDark = surface === 'dark';
  const labsFill = isDark ? '#FFFFFF' : '#0A0F1E';

  if (variant === 'watermark') {
    return (
      <svg
        viewBox="-4 0 764 150"
        width={BRAND_LOGO.width}
        height={BRAND_LOGO.height}
        xmlns="http://www.w3.org/2000/svg"
        data-brand-watermark="vooo-labs"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-wm`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.09" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <text
          x="0"
          y="134"
          fontFamily="'CrazyBlocks', sans-serif"
          fontSize="160"
          letterSpacing="4"
          fill={`url(#${uid}-wm)`}
        >
          VOOO
          <tspan dx="24">LABS</tspan>
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="-4 0 764 150"
      width={BRAND_LOGO.width}
      height={BRAND_LOGO.height}
      xmlns="http://www.w3.org/2000/svg"
      data-brand-logo="vooo-labs"
      data-logo-surface={surface}
      className={className}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : BRAND_LOGO.alt}
      aria-hidden={decorative ? true : undefined}
    >
      <text
        x="0"
        y="134"
        fontFamily="'CrazyBlocks', sans-serif"
        fontSize="160"
        letterSpacing="4"
      >
        <tspan fill="#4285F4">V</tspan>
        <tspan fill="#5B5BD6">O</tspan>
        <tspan fill="#7C3AED">O</tspan>
        <tspan fill="#F97316">O</tspan>
        <tspan fill={labsFill} dx="24">
          LABS
        </tspan>
      </text>
    </svg>
  );
}
