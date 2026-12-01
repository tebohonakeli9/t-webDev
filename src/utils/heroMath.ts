export const CODE_PALETTE = [
  '#2563EB', // electric blue
  '#06B6D4', // cyan highlight
  '#7C3AED', // violet
  '#EC4899', // pink
  '#F59E0B', // orange
] as const;

export const HEADLINE_WORDS: readonly { text: string; gradient?: boolean }[] = [
  { text: 'I' },
  { text: 'build' },
  { text: 'websites', gradient: true },
  { text: 'that' },
  { text: 'bring' },
  { text: 'your' },
  { text: 'business' },
  { text: 'online.', gradient: true },
];

export const CODE_WORD_POOL = [
  '<div>',
  '</>',
  '{ }',
  'const',
  'function()',
  'return',
  'flex',
  'grid',
  'href',
  'async',
  '<html>',
  'css',
  'JS',
  ';',
  '=>',
  '[ ]',
  '<main>',
  'margin',
  'padding',
  'border',
  'export',
  'await',
  '100%',
  'class=',
  '<span>',
  '</section>',
  'true',
  'let',
  ':hover',
  '@media',
  'display:',
  'rem',
  'auto',
  'fetch()',
  'import',
  'style',
  '<title>',
  '<meta>',
  '<nav>',
  '<footer>',
  '<button>',
  '<form>',
  '<input>',
  'rgb()',
  'ease',
  'transform',
  'opacity',
  'z-index',
  'gap:',
  'align',
  'justify',
  'clamp()',
  'rgba()',
  '0px',
  'src=',
  'alt=',
] as const;

export interface CodeTokenSpec {
  id: number;
  label: string;
  color: string;
  xPercent: number;
  yPercent: number;
  fontSizePx: number;
  rotationDeg: number;
  floatAmpX: number;
  floatAmpY: number;
  floatSpeed: number;
  floatPhase: number;
  baseOpacity: number;
}

export interface HeadlineScatterSpec {
  index: number;
  startX: number;
  startY: number;
  startRotation: number;
  startScale: number;
  scatterColor: string;
  floatAmpX: number;
  floatAmpY: number;
  floatPhase: number;
}

export function clamp(value: number, min: number, max: number): number {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

export function easeOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

/**
 * Deterministic pseudo-random generator (Mulberry32) so SSR/unit tests
 * and browser renders get consistent, well-spaced word distributions.
 */
export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Computes normalized scroll progress [0..1] across a tall sticky container.
 */
export function computeScrollProgress(
  scrollY: number,
  sectionTop: number,
  sectionHeight: number,
  viewportHeight: number
): number {
  const scrollableDistance = sectionHeight - viewportHeight;
  if (scrollableDistance <= 0) return 1;
  return clamp((scrollY - sectionTop) / scrollableDistance, 0, 1);
}

/**
 * Computes staggered eased interpolation [0..1] for each headline word.
 * All words complete assembly by globalProgress = 0.78 so the subtitle,
 * brand label, and action buttons have clean room to settle from 0.78..1.0.
 */
export function computeWordProgress(
  globalProgress: number,
  wordIndex: number,
  totalWords: number
): number {
  const assemblyEnd = 0.76;
  const maxStagger = 0.24;
  const step = totalWords > 1 ? maxStagger / (totalWords - 1) : 0;
  const start = wordIndex * step;
  const end = assemblyEnd - maxStagger + start;
  const span = Math.max(0.15, end - start);
  const raw = (globalProgress - start) / span;
  return easeOutCubic(raw);
}

export function getHeadlineScatterColor(index: number): string {
  return CODE_PALETTE[(index * 2 + 1) % CODE_PALETTE.length];
}

const DESKTOP_HEADLINE_ZONES: ReadonlyArray<readonly [number, number]> = [
  [0.18, 0.22], // I
  [0.76, 0.20], // build
  [0.24, 0.66], // websites
  [0.50, 0.18], // that
  [0.82, 0.50], // bring
  [0.16, 0.44], // your
  [0.64, 0.72], // business
  [0.42, 0.75], // online.
];

const MOBILE_HEADLINE_ZONES: ReadonlyArray<readonly [number, number]> = [
  [0.20, 0.19], // I
  [0.74, 0.17], // build
  [0.28, 0.64], // websites
  [0.48, 0.12], // that
  [0.76, 0.49], // bring
  [0.20, 0.39], // your
  [0.72, 0.72], // business
  [0.26, 0.76], // online.
];

function isTooCloseToProtectedZone(
  xPercent: number,
  yPercent: number,
  zones: ReadonlyArray<readonly [number, number]>,
  minDistPct: number
): boolean {
  // Keep bottom-center scroll hint + Skip intro button clear
  if (xPercent > 36 && xPercent < 64 && yPercent > 79) {
    return true;
  }
  for (const [zx, zy] of zones) {
    const dx = xPercent - zx * 100;
    const dy = yPercent - zy * 100;
    if (Math.hypot(dx, dy) < minDistPct) {
      return true;
    }
  }
  return false;
}

/**
 * Generates scattered decorative code words (~25 on mobile, ~56 on desktop).
 * Uses a jittered grid across the viewport and steers clear of headline anchors
 * and the bottom scroll hint.
 */
export function generateCodeTokens(isMobile: boolean): CodeTokenSpec[] {
  const targetCount = isMobile ? 25 : 56;
  const cols = isMobile ? 6 : 9;
  const rows = Math.ceil((targetCount + 8) / cols);
  const rng = createSeededRng(isMobile ? 104729 : 224737);
  const protectedZones = isMobile ? MOBILE_HEADLINE_ZONES : DESKTOP_HEADLINE_ZONES;
  const minDistPct = isMobile ? 13 : 9;

  const tokens: CodeTokenSpec[] = [];
  let cellIndex = 0;

  while (tokens.length < targetCount && cellIndex < cols * rows * 2) {
    const col = cellIndex % cols;
    const row = Math.floor(cellIndex / cols) % rows;
    cellIndex++;

    const cellW = 88 / cols;
    const cellH = 82 / rows;

    const xPercent = clamp(6 + col * cellW + rng() * cellW * 0.8, 5, 94);
    const yPercent = clamp(7 + row * cellH + rng() * cellH * 0.8, 6, 89);

    if (isTooCloseToProtectedZone(xPercent, yPercent, protectedZones, minDistPct)) {
      continue;
    }

    const idx = tokens.length;
    const sizeMin = isMobile ? 11 : 13;
    const sizeMax = isMobile ? 17 : 22;
    const fontSizePx = Math.round(sizeMin + rng() * (sizeMax - sizeMin));

    tokens.push({
      id: idx,
      label: CODE_WORD_POOL[idx % CODE_WORD_POOL.length],
      color: CODE_PALETTE[idx % CODE_PALETTE.length],
      xPercent,
      yPercent,
      fontSizePx,
      rotationDeg: Math.round((rng() - 0.5) * 30),
      floatAmpX: 4 + rng() * 9,
      floatAmpY: 5 + rng() * 11,
      floatSpeed: 0.65 + rng() * 0.85,
      floatPhase: rng() * Math.PI * 2,
      baseOpacity: 0.6 + rng() * 0.34,
    });
  }

  return tokens;
}

/**
 * Computes scattered starting viewport coordinates for the 8 headline words
 * so they appear naturally mixed among the floating code words at scroll = 0.
 */
export function generateHeadlineScatterSpecs(
  wordCount: number,
  viewportWidth: number,
  viewportHeight: number
): HeadlineScatterSpec[] {
  const rng = createSeededRng(88137);
  const isSmallScreen = viewportWidth < 768;
  const anchorZones = isSmallScreen ? MOBILE_HEADLINE_ZONES : DESKTOP_HEADLINE_ZONES;
  const specs: HeadlineScatterSpec[] = [];

  for (let i = 0; i < wordCount; i++) {
    const zone = anchorZones[i % anchorZones.length];
    const jitterX = (rng() - 0.5) * (isSmallScreen ? 0.03 : 0.06);
    const jitterY = (rng() - 0.5) * (isSmallScreen ? 0.03 : 0.05);

    const startX = clamp(zone[0] + jitterX, 0.14, 0.86) * viewportWidth;
    const startY = clamp(zone[1] + jitterY, 0.12, 0.78) * viewportHeight;

    specs.push({
      index: i,
      startX,
      startY,
      startRotation: Math.round((rng() - 0.5) * 20),
      startScale: isSmallScreen ? 0.56 + rng() * 0.18 : 0.54 + rng() * 0.24,
      scatterColor: getHeadlineScatterColor(i),
      floatAmpX: 4 + rng() * 6,
      floatAmpY: 5 + rng() * 7,
      floatPhase: rng() * Math.PI * 2,
    });
  }

  return specs;
}
