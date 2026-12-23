import { AdditiveBlending, Points, ShaderMaterial } from 'three';
import fragmentShader from './shaders/glow.frag.glsl?raw';

/** Points of light that add up where they overlap. */
export function createGlowPoints(geometry, vertexShader, uniforms) {
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    blending: AdditiveBlending,
    depthWrite: false,
    transparent: true,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  return points;
}

/** The same points twice: above the lake and reflected in it. */
export function createReflectedPoints(geometry, vertexShader, uniforms) {
  return [1, -1].map((mirror) =>
    createGlowPoints(geometry, vertexShader, { ...uniforms, uMirror: { value: mirror } }),
  );
}
