export interface CarouselCardPose {
  angleDeg: number;
  x: number;
  y: number;
  scale: number;
  rotateY: number;
  opacity: number;
  zIndex: number;
  isFront: boolean;
}

/**
 * Normalizes any angle in degrees to (-180, 180].
 */
export function normalizeSignedAngle(deg: number): number {
  let wrapped = ((deg % 360) + 360) % 360;
  if (wrapped > 180) {
    wrapped -= 360;
  }
  return wrapped === -0 ? 0 : wrapped;
}

/**
 * Maps vertical scroll progress [0..1] across a full 360° rotation,
 * plus any manual rotation offset from dragging or button clicks.
 */
export function computeWorkCarouselAngle(
  scrollProgress: number,
  manualOffsetDeg = 0
): number {
  const clamped = Math.max(0, Math.min(1, scrollProgress));
  return clamped * 360 + manualOffsetDeg;
}

/**
 * Computes which project index (0..total-1) is currently upfront.
 */
export function computeActiveProjectIndex(
  currentAngleDeg: number,
  totalProjects: number
): number {
  if (totalProjects <= 0) return 0;
  const stepDeg = 360 / totalProjects;
  const wrapped = ((currentAngleDeg % 360) + 360) % 360;
  return Math.round(wrapped / stepDeg) % totalProjects;
}

/**
 * Computes the shortest signed degree delta needed to rotate from
 * `currentAngleDeg` so that `targetIndex` becomes upfront.
 */
export function computeDeltaToProject(
  currentAngleDeg: number,
  targetIndex: number,
  totalProjects: number
): number {
  if (totalProjects <= 0) return 0;
  const stepDeg = 360 / totalProjects;
  const targetAngle = targetIndex * stepDeg;
  return normalizeSignedAngle(targetAngle - currentAngleDeg);
}

/**
 * Computes 3D stage coordinates and visual depth for a project card
 * on a 360° tilted carousel ring: 1 card upfront, rest visible behind.
 */
export function computeCarouselCardPose(
  index: number,
  totalProjects: number,
  currentAngleDeg: number,
  stageWidth: number
): CarouselCardPose {
  if (totalProjects <= 0) {
    return {
      angleDeg: 0,
      x: 0,
      y: 0,
      scale: 1,
      rotateY: 0,
      opacity: 1,
      zIndex: 100,
      isFront: true,
    };
  }

  const stepDeg = 360 / totalProjects;
  const angleDeg = normalizeSignedAngle(index * stepDeg - currentAngleDeg);
  const rad = (angleDeg * Math.PI) / 180;

  const sin = Math.sin(rad);
  const cos = Math.cos(rad);
  const depth = (cos + 1) / 2; // 1 = upfront, 0.5 = side, 0 = directly behind

  const isMobile = stageWidth < 640;
  const radiusX = isMobile
    ? Math.min(stageWidth * 0.16, 62)
    : Math.min(stageWidth * 0.27, 300);
  const baseOffsetY = isMobile ? 16 : 24;
  const backLiftY = isMobile ? 82 : 114;

  const x = sin * radiusX;
  const y = baseOffsetY - (1 - depth) * backLiftY;
  const scale = 0.72 + 0.28 * depth;
  const rotateY = 0;
  const opacity = 0.72 + 0.28 * depth;
  const zIndex = Math.round(depth * 100);
  const isFront = Math.abs(angleDeg) < stepDeg / 2;

  return {
    angleDeg,
    x: x === 0 ? 0 : x,
    y: y === 0 ? 0 : y,
    scale,
    rotateY,
    opacity,
    zIndex,
    isFront,
  };
}
