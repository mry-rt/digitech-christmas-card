import { createTextShape } from './createTextShape';
import { createTreeShape } from './createTreeShape';
import { createWreathShape } from './createWreathShape';

const SHAPE_FACTORIES = {
  wreath: createWreathShape,
  cursor: () => createTextShape('>_'),
  question: () => createTextShape('?'),
  laugh: () => createTextShape('XD'),
  face: () => createTextShape('o_O'),
  sleep: () => createTextShape('zZz'),
  braces: () => createTextShape('{}'),
  heart: () => createTextShape('<3'),
  tree: createTreeShape,
};

/** Fills the position and color buffers of a shape. */
export function buildShape(name, particleCount) {
  const createPoint = SHAPE_FACTORIES[name]();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  for (let index = 0; index < particleCount; index += 1) {
    const { position, color } = createPoint();
    positions.set(position, index * 3);
    colors.set(color, index * 3);
  }

  return { positions, colors };
}
