import { mixColors, PALETTE } from '../palette';
import { randomAngle, randomBetween } from './random';

export const TREE = { bottom: 0.45, height: 4.3, radius: 1.75 };

const TIER_COUNT = 10;
const BRANCHES_PER_TIER = 13;
const GARLAND_TURNS = 6.5;

/** Point on the spiral that goes around the tree, with progress from 0 (base) to 1 (top). */
export function getGarlandPoint(progress) {
  const angle = progress * GARLAND_TURNS * Math.PI * 2;
  const radius = (1 - progress) * TREE.radius + 0.06;
  return [Math.cos(angle) * radius, TREE.bottom + 0.12 + progress * (TREE.height - 0.15), Math.sin(angle) * radius];
}

function createBranchPoint() {
  const tier = Math.floor((1 - Math.sqrt(Math.random())) * TIER_COUNT);
  const tierProgress = tier / TIER_COUNT;
  const branch = Math.floor(Math.random() * BRANCHES_PER_TIER);
  const reach = Math.random() ** 0.6;
  const length = (1 - tierProgress) * TREE.radius;
  // Branches curve down with their weight and rise slightly at the tip.
  const droop = -1.05 * reach + 0.3 * reach ** 3;
  const spread = 0.34 * (1 - reach * 0.75);
  const angle = (branch / BRANCHES_PER_TIER) * Math.PI * 2 + tier * 0.45 + randomBetween(-spread, spread);
  const isSnow = reach > 0.72 && Math.random() < 0.4;

  return {
    position: [
      Math.cos(angle) * reach * length,
      TREE.bottom + 0.72 + tierProgress * (TREE.height - 0.35) + droop * (1 - tierProgress * 0.65) + randomBetween(-0.16, 0.08),
      Math.sin(angle) * reach * length,
    ],
    color: isSnow ? PALETTE.snow : mixColors(PALETTE.pine, PALETTE.jade, reach),
  };
}

function createGarlandPoint() {
  const [x, y, z] = getGarlandPoint(Math.random());
  const spread = 0.035;
  return {
    position: [x + randomBetween(-spread, spread), y + randomBetween(-spread, spread), z + randomBetween(-spread, spread)],
    color: PALETTE.champagne,
  };
}

function createGroundPoint() {
  const angle = randomAngle();
  const radius = 0.3 + Math.random() ** 1.5 * 3.4;
  return {
    position: [Math.cos(angle) * radius, 0.03 + Math.random() * 0.05, Math.sin(angle) * radius],
    color: mixColors(PALETTE.ice, PALETTE.rose, Math.random()),
  };
}

export function createTreeShape() {
  return () => {
    const part = Math.random();
    if (part < 0.74) return createBranchPoint();
    if (part < 0.9) return createGarlandPoint();
    return createGroundPoint();
  };
}
