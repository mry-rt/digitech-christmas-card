import { BufferAttribute, BufferGeometry, Group } from 'three';
import { createReflectedPoints } from './createGlowPoints';
import { PALETTE } from './palette';
import vertexShader from './shaders/comets.vert.glsl?raw';

const POINTS_PER_COMET = 420;
const COMET_COLORS = [PALETTE.champagne, PALETTE.rose, PALETTE.ice];

/** Trails of light that orbit the shape. Their path is calculated in the shader. */
export function createComets(sharedUniforms) {
  const trails = [];
  const phases = [];
  const colors = [];

  COMET_COLORS.forEach((color, cometIndex) => {
    const phase = (cometIndex / COMET_COLORS.length) * Math.PI * 2;
    for (let index = 0; index < POINTS_PER_COMET; index += 1) {
      trails.push(index / POINTS_PER_COMET);
      phases.push(phase);
      colors.push(...color);
    }
  });

  const geometry = new BufferGeometry();
  // Three.js uses "position" to know how many points to draw.
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(trails.length * 3), 3));
  geometry.setAttribute('aTrail', new BufferAttribute(new Float32Array(trails), 1));
  geometry.setAttribute('aPhase', new BufferAttribute(new Float32Array(phases), 1));
  geometry.setAttribute('aColor', new BufferAttribute(new Float32Array(colors), 3));

  const group = new Group();
  group.add(...createReflectedPoints(geometry, vertexShader, sharedUniforms));
  return group;
}
