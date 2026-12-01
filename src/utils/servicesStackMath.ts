import { clamp, easeOutCubic } from './heroMath';

export interface ServiceCardTarget {
  restTop: number;
  restBottom: number;
  restCenterX: number;
  restCenterY: number;
  width: number;
  height: number;
}

/**
 * Computes how far card 0 has settled from its centered stack position (0)
 * into its final slot in the list (1).
 */
export function computeFirstCardSettleProgress(globalProgress: number): number {
  return easeOutCubic(clamp(globalProgress / 0.16, 0, 1));
}

/**
 * Computes eased unfold progress [0..1] for cards 1..N-1.
 * Card 0 is always visible (returns 1).
 * Subsequent cards unfold one at a time with slight overlap/stagger and settle by progress = 0.90.
 */
export function computeServiceCardUnfold(
  globalProgress: number,
  cardIndex: number,
  totalCards: number
): number {
  if (cardIndex <= 0) return 1;
  const unfoldCount = Math.max(1, totalCards - 1);
  const startWindow = 0.05;
  const endWindow = 0.9;
  const totalSpan = endWindow - startWindow;
  const step = totalSpan / unfoldCount;
  // Small stagger overlap so the next card begins sliding out cleanly as the previous settles
  const cardDuration = step * 1.18;
  const cardStart = startWindow + (cardIndex - 1) * step;

  return easeOutCubic(clamp((globalProgress - cardStart) / cardDuration, 0, 1));
}

/**
 * Returns the current 1-based step count (e.g. 1..6) for the "X of 6" label.
 */
export function computeActiveServiceCount(
  globalProgress: number,
  totalCards: number
): number {
  let count = 1;
  for (let i = 1; i < totalCards; i++) {
    if (computeServiceCardUnfold(globalProgress, i, totalCards) >= 0.2) {
      count = i + 1;
    }
  }
  return count;
}

/**
 * Computes a gentle vertical translation (<= 0) for the list container so the
 * newest unfolded card stays comfortably visible inside the sticky viewport.
 */
export function computeServiceListShiftY(
  targets: ReadonlyArray<ServiceCardTarget>,
  viewportHeight: number,
  globalProgress: number
): number {
  if (targets.length === 0 || viewportHeight <= 0) return 0;

  const bottomPadding = 24;
  let desiredShift = 0;

  for (let i = 1; i < targets.length; i++) {
    const unfold = computeServiceCardUnfold(globalProgress, i, targets.length);
    if (unfold <= 0) continue;
    const neededShift = Math.max(0, targets[i].restBottom + bottomPadding - viewportHeight);
    desiredShift = Math.max(desiredShift, neededShift * unfold);
  }

  return desiredShift === 0 ? 0 : -desiredShift;
}
