import { useId } from 'react';
import { BRAND_LOGO } from '../../content/brandTokens';

export interface VoooolabsLogoProps {
  /** Surface context tunes deep indigo/cobalt fold midtones so ribbons stay crisp on OLED dark footers as well as white headers. */
  surface?: 'light' | 'dark';
  /** Render full brand spectrum ribbons or a faint vertical-fade silhouette watermark for dark surfaces. */
  variant?: 'brand' | 'watermark';
  /** Tailwind height/sizing classes; width scales automatically via the intrinsic 1188:184 viewBox. */
  className?: string;
  /** Keep true when wrapped inside a labelled link (`aria-label="VOOO LABS Home"`), or set false when standalone. */
  decorative?: boolean;
}

const PATHS = {
  vLeft:
    'M 12 12 L 75 12 L 135 126 C 143 142 135 170 118 170 C 106 170 97 162 89 148 Z',
  vRight:
    'M 101 150 C 108 164 116 170 128 170 C 141 170 148 161 154 150 L 232 19 C 235 14 232 12 226 12 L 168 12 C 162 12 158 15 154 22 L 114 96 C 108 107 95 137 101 150 Z',
  oUnder:
    'M 262 12 C 316 12 332 42 356 80 C 377 114 391 134 414 134 L 414 171 C 356 171 336 135 314 98 C 295 66 284 49 262 49 Z M 402 12 C 456 12 472 42 496 80 C 517 114 531 134 554 134 L 554 171 C 496 171 476 135 454 98 C 435 66 424 49 402 49 Z',
  oOver:
    'M 268 12 C 224.1 12 188.5 47.6 188.5 91.5 C 188.5 135.4 224.1 171 268 171 C 322 171 340 135 362 98 C 381 66 391 49 408 49 L 408 12 C 358 12 337 42 315 80 C 296 113 286 134 268 134 C 245.5 134 227 115 227 91.5 C 227 68 245.5 49 268 49 Z M 408 171 C 462 171 480 135 502 98 C 521 66 531 49 548 49 C 570.5 49 589 68 589 91.5 C 589 115 570.5 134 548 134 L 548 171 C 591.9 171 627.5 135.4 627.5 91.5 C 627.5 47.6 591.9 12 548 12 C 498 12 477 42 455 80 C 436 113 426 134 408 134 Z',
  laLeft:
    'M 657 12 L 668 12 L 668 133.5 L 716 133.5 C 724 133.5 729 130 733 122 L 782 28 C 790 15 801 12 812 12 C 824 12 835 19 843 37 C 829 36 818 45 809 62 L 764 146 C 754 163 743 170 723 170 L 662 170 C 640 170 630 159 630 138 L 630 39 C 630 28 643 12 657 12 Z',
  aRight:
    'M 795 16 C 813 10 831 16 843 37 L 897 132 C 903 142 911 142 942 142 L 942 170 L 876 170 C 864 170 855 163 848 150 L 783 36 Z',
  aInnerTri:
    'M 800 94 C 804 87 812 87 816 94 L 848 156 C 851 163 847 170 839 170 L 777 170 C 769 170 765 163 768 156 Z',
  bBody:
    'M 889 90 C 889 82.5 895 76.5 906 76.5 L 977 76.5 C 990 76.5 997 69.5 997 60 C 997 50.5 990 44 977 44 L 892 44 L 864 12 L 976 12 C 1014 12 1034 32 1034 57 C 1034 73 1024 85 1010 90.5 C 1027 96 1040 110 1040 128 C 1040 153 1018 170 982 170 L 890 170 L 890 136 L 983 136 C 997 136 1004 128 1004 119 C 1004 110 997 103.5 983 103.5 L 906 103.5 C 895 103.5 889 97 889 90 Z M 889 90 L 926 102 L 926 146 L 889 146 Z',
  sTopOrange:
    'M 1074 12 L 1168 12 C 1175 12 1178 16 1174 23 L 1161 42 C 1158 46 1153 48 1146 48 L 1074 48 Z',
  sBotOrange:
    'M 1046 132 L 1146 132 L 1126 170 L 1030 170 C 1023 170 1020 166 1024 159 L 1036 139 C 1039 134 1042 132 1046 132 Z',
  sBlue:
    'M 1068 12 L 1094 12 C 1078 21 1074 32 1077 41 C 1081 51 1092 56 1114 60 L 1138 65 C 1166 71 1178 90 1178 120 C 1178 148 1159 170 1126 170 L 1106 170 C 1123 162 1136 147 1136 130 C 1136 114 1123 106 1100 102 L 1076 97 C 1046 91 1034 72 1034 48 C 1034 27 1047 12 1068 12 Z',
} as const;

/**
 * Precision 3D folded-ribbon vector mark for VOOOLABS (Palette #1 locked stops).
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

  if (variant === 'watermark') {
    const wmPaths = [
      PATHS.vLeft,
      PATHS.vRight,
      PATHS.oUnder,
      PATHS.oOver,
      PATHS.laLeft,
      PATHS.aRight,
      PATHS.aInnerTri,
      PATHS.bBody,
      PATHS.sTopOrange,
      PATHS.sBotOrange,
      PATHS.sBlue,
    ];
    return (
      <svg
        viewBox="0 0 1188 184"
        width={BRAND_LOGO.width}
        height={BRAND_LOGO.height}
        xmlns="http://www.w3.org/2000/svg"
        shapeRendering="geometricPrecision"
        data-brand-watermark="vooolabs"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={`${uid}-wm`}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="12"
            x2="0"
            y2="176"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0.025" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        {wmPaths.map((d, idx) => (
          <path key={idx} d={d} fill={`url(#${uid}-wm)`} />
        ))}
      </svg>
    );
  }

  const lDeep = isDark ? '#4C20CC' : '#32118E';
  const lMid = isDark ? '#6835EB' : '#4E1FC8';
  const bDeep = isDark ? '#155EF0' : '#0B43C7';
  const bMid = isDark ? '#2A7BFF' : '#185EE6';

  return (
    <svg
      viewBox="0 0 1188 184"
      width={BRAND_LOGO.width}
      height={BRAND_LOGO.height}
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="geometricPrecision"
      data-brand-logo="vooolabs"
      data-logo-surface={surface}
      className={className}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : BRAND_LOGO.alt}
      aria-hidden={decorative ? true : undefined}
    >
      <defs>
        <filter id={`${uid}-blur-sm`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={`${uid}-blur-md`} x="-45%" y="-45%" width="190%" height="190%">
          <feGaussianBlur stdDeviation="7.5" />
        </filter>

        <linearGradient id={`${uid}-v-left`} x1="15%" y1="5%" x2="80%" y2="95%">
          <stop offset="0%" stopColor="#2286FF" />
          <stop offset="55%" stopColor="#1462E6" />
          <stop offset="100%" stopColor="#0942B8" />
        </linearGradient>
        <linearGradient id={`${uid}-v-right`} x1="20%" y1="95%" x2="85%" y2="5%">
          <stop offset="0%" stopColor="#1462E8" />
          <stop offset="50%" stopColor="#2894FA" />
          <stop offset="100%" stopColor="#44C3FF" />
        </linearGradient>

        <linearGradient
          id={`${uid}-ooo-master`}
          gradientUnits="userSpaceOnUse"
          x1="188"
          y1="92"
          x2="628"
          y2="92"
        >
          <stop offset="0%" stopColor="#1064E8" />
          <stop offset="22%" stopColor="#258BFB" />
          <stop offset="46%" stopColor="#3574F3" />
          <stop offset="70%" stopColor="#5B4AE8" />
          <stop offset="88%" stopColor="#7030EA" />
          <stop offset="100%" stopColor="#7D2CE8" />
        </linearGradient>

        <linearGradient
          id={`${uid}-la-left`}
          gradientUnits="userSpaceOnUse"
          x1="630"
          y1="150"
          x2="825"
          y2="25"
        >
          <stop offset="0%" stopColor={lDeep} />
          <stop offset="35%" stopColor={lMid} />
          <stop offset="72%" stopColor="#6835EC" />
          <stop offset="100%" stopColor="#8B56FA" />
        </linearGradient>
        <linearGradient
          id={`${uid}-a-right`}
          gradientUnits="userSpaceOnUse"
          x1="805"
          y1="0"
          x2="942"
          y2="0"
        >
          <stop offset="0%" stopColor="#753EE8" stopOpacity="1" />
          <stop offset="46%" stopColor="#5322C8" stopOpacity="1" />
          <stop offset="72%" stopColor="#3536D4" stopOpacity="1" />
          <stop offset="100%" stopColor={bMid} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-a-inner-tri`} x1="25%" y1="5%" x2="75%" y2="95%">
          <stop offset="0%" stopColor="#FF9826" />
          <stop offset="54%" stopColor="#F76B0B" />
          <stop offset="100%" stopColor="#D94F04" />
        </linearGradient>

        <linearGradient
          id={`${uid}-b-low`}
          gradientUnits="userSpaceOnUse"
          x1="864"
          y1="18"
          x2="1038"
          y2="165"
        >
          <stop offset="0%" stopColor="#2E86FF" />
          <stop offset="35%" stopColor={bMid} />
          <stop offset="70%" stopColor={bDeep} />
          <stop offset="100%" stopColor="#093BB8" />
        </linearGradient>
        <linearGradient
          id={`${uid}-b-top`}
          gradientUnits="userSpaceOnUse"
          x1="864"
          y1="12"
          x2="1034"
          y2="85"
        >
          <stop offset="0%" stopColor="#2C85FF" />
          <stop offset="45%" stopColor={bMid} />
          <stop offset="100%" stopColor={bDeep} />
        </linearGradient>

        <linearGradient id={`${uid}-s-top-orange`} x1="0%" y1="30%" x2="100%" y2="70%">
          <stop offset="0%" stopColor="#D64C02" />
          <stop offset="32%" stopColor="#F56D0D" />
          <stop offset="100%" stopColor="#FF9426" />
        </linearGradient>
        <linearGradient id={`${uid}-s-bot-orange`} x1="0%" y1="60%" x2="100%" y2="40%">
          <stop offset="0%" stopColor="#FA7914" />
          <stop offset="68%" stopColor="#EA5D06" />
          <stop offset="100%" stopColor="#BA4002" />
        </linearGradient>
        <linearGradient id={`${uid}-s-blue`} x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#3594FF" />
          <stop offset="38%" stopColor="#1963EE" />
          <stop offset="75%" stopColor="#1049CD" />
          <stop offset="100%" stopColor="#0A37AC" />
        </linearGradient>

        <clipPath id={`${uid}-clip-v-left`}>
          <path d={PATHS.vLeft} />
        </clipPath>
        <clipPath id={`${uid}-clip-ooo-under`}>
          <path d={PATHS.oUnder} />
        </clipPath>
        <clipPath id={`${uid}-clip-a-right`}>
          <path d={PATHS.aRight} />
        </clipPath>
        <clipPath id={`${uid}-clip-b-body`}>
          <path d={PATHS.bBody} />
        </clipPath>
        <clipPath id={`${uid}-clip-s-top-or`}>
          <path d={PATHS.sTopOrange} />
        </clipPath>
        <clipPath id={`${uid}-clip-s-bot-or`}>
          <path d={PATHS.sBotOrange} />
        </clipPath>
      </defs>

      {/* V left leg tucked behind apex fold */}
      <g clipPath={`url(#${uid}-clip-v-left)`}>
        <path d={PATHS.vLeft} fill={`url(#${uid}-v-left)`} />
        <path
          d="M 13 13 L 93 153"
          stroke="#7CC0FF"
          strokeOpacity="0.38"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M 116 92 L 152 152 L 116 178 L 96 156 Z"
          fill="#03164F"
          fillOpacity="0.48"
          filter={`url(#${uid}-blur-md)`}
        />
      </g>

      {/* O-O-O descending underpass strands with localized crossover depth shadows */}
      <g clipPath={`url(#${uid}-clip-ooo-under)`}>
        <rect x="255" y="8" width="305" height="168" fill={`url(#${uid}-ooo-master)`} />
        <path
          d="M 304 122 L 360 54 L 376 66 L 320 134 Z"
          fill="#03144D"
          fillOpacity="0.52"
          filter={`url(#${uid}-blur-md)`}
        />
        <path
          d="M 444 122 L 500 54 L 516 66 L 460 134 Z"
          fill="#0A0D4A"
          fillOpacity="0.48"
          filter={`url(#${uid}-blur-md)`}
        />
      </g>

      {/* S upper and lower folded orange ends */}
      <g clipPath={`url(#${uid}-clip-s-top-or)`}>
        <rect x="1070" y="8" width="112" height="44" fill={`url(#${uid}-s-top-orange)`} />
        <line
          x1="1076"
          y1="13.4"
          x2="1172"
          y2="13.4"
          stroke="#FFD699"
          strokeOpacity="0.65"
          strokeWidth="2.2"
        />
        <ellipse
          cx="1074"
          cy="30"
          rx="22"
          ry="28"
          fill="#5E1D00"
          fillOpacity="0.58"
          filter={`url(#${uid}-blur-md)`}
        />
      </g>
      <g clipPath={`url(#${uid}-clip-s-bot-or)`}>
        <rect x="1018" y="128" width="132" height="46" fill={`url(#${uid}-s-bot-orange)`} />
        <line
          x1="1040"
          y1="133.4"
          x2="1136"
          y2="133.4"
          stroke="#FFCB82"
          strokeOpacity="0.48"
          strokeWidth="2"
        />
        <ellipse
          cx="1142"
          cy="151"
          rx="26"
          ry="28"
          fill="#5E1D00"
          fillOpacity="0.60"
          filter={`url(#${uid}-blur-md)`}
        />
      </g>

      {/* V ascending cyan ribbon */}
      <path d={PATHS.vRight} fill={`url(#${uid}-v-right)`} />
      <path
        d="M 164 13.5 L 228 13.5 M 160 17 L 114 99"
        stroke="#A8E5FF"
        strokeOpacity="0.58"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* O-O-O continuous ascending overpass ribbon */}
      <path d={PATHS.oOver} fill={`url(#${uid}-ooo-master)`} />
      <path
        d="M 224 34 C 236 20 251 13.5 268 13.5 C 282 13.5 294 17 305 25"
        stroke="#85CEFF"
        strokeOpacity="0.42"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 381 22 C 390 15.5 399 13.5 408 13.5 C 422 13.5 434 17 445 25"
        stroke="#A6B8FF"
        strokeOpacity="0.40"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 521 22 C 530 15.5 539 13.5 548 13.5 C 567 13.5 583 19.5 596 32"
        stroke="#C29EFF"
        strokeOpacity="0.42"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* B sculpted 3D cobalt ribbon */}
      <g clipPath={`url(#${uid}-clip-b-body)`}>
        <rect x="860" y="10" width="184" height="162" fill={`url(#${uid}-b-low)`} />
        <path
          d="M 860 10 L 1044 10 L 1044 92 L 966 80 L 890 46 Z"
          fill={`url(#${uid}-b-top)`}
          opacity="0.92"
        />
        <ellipse
          cx="998"
          cy="91"
          rx="32"
          ry="14"
          transform="rotate(-12 998 91)"
          fill="#04195C"
          fillOpacity="0.34"
          filter={`url(#${uid}-blur-md)`}
        />
        <ellipse
          cx="905"
          cy="116"
          rx="16"
          ry="14"
          fill="#04195C"
          fillOpacity="0.16"
          filter={`url(#${uid}-blur-sm)`}
        />
      </g>
      <path
        d="M 867 13.5 L 976 13.5 C 1008 13.5 1027 28 1031 50"
        stroke="#85CAFF"
        strokeOpacity="0.54"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 894 82 C 899 79 904 78.5 914 78.5 L 975 78.5"
        stroke="#85CAFF"
        strokeOpacity="0.40"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* A descending leg blending seamlessly into B baseline */}
      <g clipPath={`url(#${uid}-clip-a-right)`}>
        <rect x="780" y="8" width="168" height="164" fill={`url(#${uid}-a-right)`} />
        <ellipse
          cx="815"
          cy="39"
          rx="26"
          ry="22"
          transform="rotate(-24 815 39)"
          fill="#150442"
          fillOpacity="0.50"
          filter={`url(#${uid}-blur-md)`}
        />
      </g>

      {/* L-A ascending leg + smooth folded apex */}
      <path d={PATHS.laLeft} fill={`url(#${uid}-la-left)`} />
      <path
        d="M 632 39 L 632 138 C 632 157 641 168 662 168"
        stroke="#9B75FF"
        strokeOpacity="0.34"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M 735 123 L 784 29 C 791 17 801 13.5 812 13.5"
        stroke="#C7ADFF"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* A inner orange bevel chevron */}
      <path d={PATHS.aInnerTri} fill={`url(#${uid}-a-inner-tri)`} />
      <path
        d="M 771 157 L 801 96 C 804 90 811 90 814 96"
        stroke="#FFD08A"
        strokeOpacity="0.68"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* S central cobalt curve */}
      <path d={PATHS.sBlue} fill={`url(#${uid}-s-blue)`} />
      <path
        d="M 1036 48 C 1036 29 1049 14 1068 13.5 L 1086 13.5"
        stroke="#8AD2FF"
        strokeOpacity="0.56"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 1078 96 L 1102 100.5 C 1126 105 1138 115 1138 131"
        stroke="#64B2FF"
        strokeOpacity="0.38"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
