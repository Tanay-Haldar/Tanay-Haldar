/**
 * Pure UI/UX physics, transition math, and portfolio filtering logic.
 * Shared between browser runtime (main.js) and node:test unit suite.
 */

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * 3. Magnetic Button: computes container translation and amplified inner label parallax.
 */
export function calculateMagneticOffset(cursorX, cursorY, rect, maxShift = 10) {
  if (!rect || rect.width <= 0 || rect.height <= 0) {
    return { x: 0, y: 0, labelX: 0, labelY: 0 };
  }
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const normX = clamp((cursorX - centerX) / (rect.width / 2), -1, 1);
  const normY = clamp((cursorY - centerY) / (rect.height / 2), -1, 1);

  const x = Number((normX * maxShift).toFixed(2));
  const y = Number((normY * maxShift).toFixed(2));
  const labelX = Number((x * 0.45).toFixed(2));
  const labelY = Number((y * 0.45).toFixed(2));

  return { x, y, labelX, labelY };
}

/**
 * 4. Tap Pill Glide: calculates leading-edge-first stretch phase before settling on target tab.
 */
export function calculatePillGlide(fromRect, toRect, containerRect) {
  if (!toRect || !containerRect) {
    return {
      startLeft: 0,
      startWidth: 0,
      stretchLeft: 0,
      stretchWidth: 0,
      endLeft: 0,
      endWidth: 0,
      direction: 1
    };
  }

  const endLeft = toRect.left - containerRect.left;
  const endWidth = toRect.width;

  if (!fromRect) {
    return {
      startLeft: endLeft,
      startWidth: endWidth,
      stretchLeft: endLeft,
      stretchWidth: endWidth,
      endLeft,
      endWidth,
      direction: 1
    };
  }

  const startLeft = fromRect.left - containerRect.left;
  const startWidth = fromRect.width;
  const movingRight = endLeft >= startLeft;
  const direction = movingRight ? 1 : -1;

  // Leading edge reaches target quickly while trailing edge stretches and catches up
  const stretchLeft = movingRight ? startLeft + (endLeft - startLeft) * 0.18 : endLeft;
  const stretchRight = movingRight
    ? endLeft + endWidth
    : startLeft + startWidth - (startLeft + startWidth - (endLeft + endWidth)) * 0.18;

  const stretchWidth = Math.max(endWidth, stretchRight - stretchLeft);

  return {
    startLeft: Number(startLeft.toFixed(2)),
    startWidth: Number(startWidth.toFixed(2)),
    stretchLeft: Number(stretchLeft.toFixed(2)),
    stretchWidth: Number(stretchWidth.toFixed(2)),
    endLeft: Number(endLeft.toFixed(2)),
    endWidth: Number(endWidth.toFixed(2)),
    direction
  };
}

/**
 * 9. Velocity Tilt: maps pointer horizontal velocity (px/ms) to clamped bubble tilt degrees.
 */
export function calculateVelocityTilt(deltaX, deltaTimeMs, maxAngle = 15) {
  if (deltaTimeMs <= 0 || !Number.isFinite(deltaX) || !Number.isFinite(deltaTimeMs)) {
    return 0;
  }
  const velocityPxPerMs = deltaX / Math.max(deltaTimeMs, 8);
  const rawAngle = velocityPxPerMs * 11;
  return Number(clamp(rawAngle, -maxAngle, maxAngle).toFixed(2));
}

/**
 * Part 2 #4. Rubber-Band Past the Edge: progressive resistance curve for overscroll.
 * Standard iOS-inspired asymptotic damping: (x * d * c) / (d + c * |x|)
 */
export function calculateRubberBand(overscrollOffset, dimension = 320, resistance = 0.55) {
  if (overscrollOffset === 0 || dimension <= 0) return 0;
  const sign = overscrollOffset < 0 ? -1 : 1;
  const absOffset = Math.abs(overscrollOffset);
  const damped = (absOffset * dimension * resistance) / (dimension + resistance * absOffset);
  return Number((sign * damped).toFixed(2));
}

/**
 * 2. Hold to Confirm: computes progress ratio (0..1) and completion status.
 */
export function computeHoldProgress(elapsedMs, durationMs = 900) {
  if (durationMs <= 0) return { progress: 1, completed: true };
  const progress = clamp(elapsedMs / durationMs, 0, 1);
  return {
    progress: Number(progress.toFixed(4)),
    completed: progress >= 1
  };
}

/**
 * 7. Origin-Aware Menu: determines CSS transform-origin relative to trigger bounds and viewport.
 */
export function computeMenuOrigin(triggerRect, menuWidth = 220, viewportWidth = 1440) {
  if (!triggerRect) {
    return { alignRight: false, transformOrigin: 'top left', left: 0, top: 0 };
  }
  const overflowsRight = triggerRect.left + menuWidth > viewportWidth - 16;
  return {
    alignRight: overflowsRight,
    transformOrigin: overflowsRight ? 'top right' : 'top left',
    left: overflowsRight ? Math.max(16, triggerRect.right - menuWidth) : triggerRect.left,
    top: triggerRect.bottom + 8
  };
}

/**
 * Portfolio filtering logic (instant < 400ms Doherty Threshold response).
 */
export function filterPortfolioProjects(projects, filters = {}) {
  const {
    category = 'all',
    query = '',
    maxYear = 2026,
    favoritesOnly = false,
    favoriteIds = []
  } = filters;

  const normalizedQuery = String(query).trim().toLowerCase();
  const favSet = new Set(favoriteIds);

  return projects.filter((project) => {
    if (category !== 'all' && project.category !== category) {
      return false;
    }
    if (typeof project.year === 'number' && project.year > maxYear) {
      return false;
    }
    if (favoritesOnly && !favSet.has(project.id)) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = [
        project.title,
        project.subtitle,
        project.summary,
        project.architecture,
        project.outcome,
        project.identifier,
        ...(project.stack || [])
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}
