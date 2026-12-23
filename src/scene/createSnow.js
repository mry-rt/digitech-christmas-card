import { BufferAttribute, BufferGeometry } from 'three';
import { createGlowPoints } from './createGlowPoints';
import vertexShader from './shaders/snow.vert.glsl?raw';
import { randomBetween } from './shapes/random';

const FLAKE_COUNT = 650;

export function createSnow(sharedUniforms) {
  const positions = Array.from({ length: FLAKE_COUNT }, () => [
    randomBetween(-8, 8),
    randomBetween(0, 9),
    randomBetween(-8, 10),
  ]).flat();

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(positions), 3));
  geometry.setAttribute(
    'aRandom',
    new BufferAttribute(Float32Array.from({ length: FLAKE_COUNT * 4 }, Math.random), 4),
  );
  return createGlowPoints(geometry, vertexShader, sharedUniforms);
}
