import { Mesh, PlaneGeometry, ShaderMaterial } from 'three';
import fragmentShader from './shaders/sky.frag.glsl?raw';
import vertexShader from './shaders/sky.vert.glsl?raw';

/** Aurora, mountains and frozen lake, painted on a plane that fills the screen. */
export function createSky(sharedUniforms) {
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: sharedUniforms,
    depthTest: false,
    depthWrite: false,
  });
  const sky = new Mesh(new PlaneGeometry(2, 2), material);
  sky.frustumCulled = false;
  sky.renderOrder = -1;
  return sky;
}
