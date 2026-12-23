import { mixColors, PALETTE } from '../palette';
import { randomAngle, randomBetween } from './random';

const CENTER_Y = 2.6;
const RADIUS = 1.5;
const THICKNESS = 0.42;
const BERRY_COUNT = 14;
const BERRY_SIZE = 0.1;
// Many points overlap here: with full brightness, the added light would turn them white.
const LEAF_BRIGHTNESS = 0.6;
const BERRY_BRIGHTNESS = 0.4;

const dim = (color, brightness) => color.map((channel) => channel * brightness);

function createLeafPoint() {
  const angle = randomAngle();
  const tubeAngle = randomAngle();
  // Small waves on the edge, so it looks like branches and not like a ring.
  const thickness = THICKNESS * Math.sqrt(Math.random()) * (0.8 + 0.3 * Math.sin(angle * 23 + tubeAngle * 2));
  const radius = RADIUS + Math.cos(tubeAngle) * thickness;
  return {
    position: [Math.cos(angle) * radius, CENTER_Y + Math.sin(angle) * radius, Math.sin(tubeAngle) * thickness],
    color: dim(mixColors(PALETTE.pine, PALETTE.jade, Math.random()), LEAF_BRIGHTNESS),
  };
}

function createBerryPoint() {
  const berry = Math.floor(Math.random() * BERRY_COUNT);
  const angle = (berry / BERRY_COUNT) * Math.PI * 2;
  const radius = RADIUS + (berry % 2 ? 0.16 : -0.14);
  return {
    position: [
      Math.cos(angle) * radius + randomBetween(-BERRY_SIZE, BERRY_SIZE),
      CENTER_Y + Math.sin(angle) * radius + randomBetween(-BERRY_SIZE, BERRY_SIZE),
      THICKNESS + randomBetween(-BERRY_SIZE, BERRY_SIZE),
    ],
    color: dim(berry % 2 ? PALETTE.rose : PALETTE.champagne, BERRY_BRIGHTNESS),
  };
}

export function createWreathShape() {
  return () => (Math.random() < 0.88 ? createLeafPoint() : createBerryPoint());
}
