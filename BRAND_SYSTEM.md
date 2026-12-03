# VOOO LABS — Locked Brand Identity, Color Codes & Logo Specification

This document is the permanent repository reference for **VOOO LABS** (`vooolabs.in`) visual identity, locked color hex codes, gradient tokens, and official `VOOOLABS` wordmark assets.

> **Do not alter approved core hex values without updating [`src/content/brandTokens.ts`](src/content/brandTokens.ts) and [`src/index.css`](src/index.css) together.**

---

## 1. Official Approved Brand Logo (`VOOOLABS`)

- **Approved Option:** **Palette #1 — Website Brand Match (`Blue -> AI Violet -> Tech Orange`)**
- **Style:** Continuous connected 8-letter `VOOOLABS` 3D folded ribbon monogram (`O-O-O` infinity chain)
- **Inline Production Vector Component:** `src/components/shared/VoooolabsLogo.tsx` (`viewBox="0 0 1188 184"`, infinite-sharp 3D folded ribbons + Gaussian overlap depth, tuned `light`/`dark` surface adaptation)
- **Web Retina Fallback PNG:** `public/images/vooolabs-logo.png` (`1782 x 276 px`, alpha-transparent PNG rendered natively from vector master)
- **Master Transparent PNG:** `vooolabs-logo-master-transparent.png` (`1782 x 276 px`, archived in session brain artifacts)
- **Source Render:** `vooolabs_palette_1_brand_1796189083107.jpg`
- **Safe Usage Surfaces:**
  - Light header & cards: `#FFFFFF`, `#F8F9FC`
  - Dark footer & closing CTA band: `#05070E`, `#0A0F1E`

### Exact Measured Wordmark Letter Hex Stops (Palette #1 Core Solid Pixels)

| Region / Letter | Color Role | Hex Code |
| :--- | :--- | :--- |
| `V` Left Fold | Deep Brand Blue | `#2172E7` |
| `V` Top Highlight | Sky Cyan Highlight | `#38ABF9` |
| `O1` Chain Loop | Cobalt Blue | `#0D5ADA` |
| `O2` Chain Bridge | Indigo Lavender | `#4161E3` |
| `O3` Chain Loop | AI Violet | `#742CE4` |
| `L` Stem Fold | Deep Indigo Violet | `#4519A4` |
| `A` Outer Arch | Royal Violet | `#7240DB` |
| `A` Inner Core Triangle | Tech Orange Accent | `#F57011` |
| `B` Folded Ribbon | Royal Blue | `#0C46CE` |
| `S` Lower Body | Cobalt Blue | `#1755E0` |
| `S` Top & Bottom Tips | Amber Tech Orange | `#CC6C0E` |

**Palette #1 Full Left-to-Right Ribbon Gradient Scan (8 Stops):**
`#2579F2` · `#1F79E1` · `#475BEC` · `#742BEB` · `#3B1598` · `#E6705A` · `#0A45D1` · `#D66213`

---

## 2. Official Website UI Color & Typography Tokens

Defined in `src/index.css` and typed in `src/content/brandTokens.ts`:

### Surfaces & Borders

| Token | CSS Variable / Usage | Hex / RGBA |
| :--- | :--- | :--- |
| Primary Background | `--bg` | `#FFFFFF` |
| Secondary Card Surface | `--bg-2` | `#F8F9FC` |
| Dark Conversion Band | `/about` Closing Band | `#0A0F1E` |
| Dark Footer Surface | `Footer.tsx` | `#05070E` |
| Hairline Border | `--border` | `rgba(0, 0, 0, 0.08)` |

### Typography Ink Scale

| Token | CSS Variable / Usage | Hex |
| :--- | :--- | :--- |
| Primary Heading Ink | `--text-1` | `#0A0F1E` |
| Body Copy Ink | `body` (`index.css`) | `#1E293B` |
| Secondary Label Ink | `--text-2` | `#4A5568` |
| Paragraph Copy Ink | `p` (`index.css`) | `#475569` |
| Muted / Caption Ink | `--text-3` | `#94A3B8` |

### Core Brand & Product Accents

| Token | CSS Variable | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Electric Blue | `--blue` | `#4285F4` | Primary UI actions, Files hero, engineering badges |
| Files Deep Blue | `--gradient-files` end | `#1A73E8` | Deep blue gradient stop |
| AI Violet | `--purple` | `#7C3AED` | AI capabilities, SmaranAI gradient start |
| Tech Orange | `--orange` | `#F97316` | High-energy CTA accents, SmaranAI & logo highlights |
| Emerald Green | `--green` | `#10B981` | CallMind & verified status badges |
| Emerald Deep | `--gradient-callmind` end | `#059669` | CallMind deep green gradient stop |

### Locked CSS Gradients

- `--gradient-brand`: `linear-gradient(135deg, #4285F4 0%, #7C3AED 50%, #F97316 100%)`
- `.shimmer-text`: `linear-gradient(90deg, #4285F4 0%, #7C3AED 25%, #F97316 50%, #7C3AED 75%, #4285F4 100%)`
- `--gradient-files`: `linear-gradient(135deg, #4285F4, #1a73e8)`
- `--gradient-smaran`: `linear-gradient(135deg, #7C3AED, #F97316)`
- `--gradient-callmind`: `linear-gradient(135deg, #10B981, #059669)`
- `.animated-gradient-bg`: `linear-gradient(135deg, #4285F4, #7C3AED, #F97316, #10B981)`

---

## 3. Brand Typography & Core Tagline

- **Hero Statement:** `Better Software. Smarter Web. Built Around Your Business.`
- **Display Font:** `CrazyBlocks` (`public/fonts/crazy-blocks/crazyblocks.otf`), UI Sans: `Inter`, Code Mono: `JetBrains Mono`
- **Verified Official Links:**
  - Website: `https://vooolabs.in`
  - Email: `mailto:hello@vooolabs.in`
  - Company LinkedIn: `https://linkedin.com/company/vooolabs`
  - Founder Portfolio: `https://vrushabhshinde-portfolio.netlify.app/`
  - Founder LinkedIn: `https://www.linkedin.com/in/vrushabh-shinde-43338125b/`
  - Instagram: `https://www.instagram.com/vrushyxx/`
  - WhatsApp: `https://wa.me/917620236178`
