import { BufferAttribute, BufferGeometry, Group, MathUtils } from 'three';
import { createReflectedPoints } from './createGlowPoints';
import vertexShader from './shaders/particles.vert.glsl?raw';

const smoothstep = (value) => value * value * (3 - 2 * value);

function createRandomAttribute(count) {
  return new BufferAttribute(Float32Array.from({ length: count * 4 }, Math.random), 4);
}

/** Cloud of particles that can turn from one shape into another. */
export function createParticles(count, sharedUniforms) {
  const geometry = new BufferGeometry();
  const progress = { value: 1 };
  const attributes = {
    position: new BufferAttribute(new Float32Array(count * 3), 3),
    aTarget: new BufferAttribute(new Float32Array(count * 3), 3),
    aColor: new BufferAttribute(new Float32Array(count * 3), 3),
    aTargetColor: new BufferAttribute(new Float32Array(count * 3), 3),
    aRandom: createRandomAttribute(count),
  };
  Object.entries(attributes).forEach(([name, attribute]) => geometry.setAttribute(name, attribute));

  const group = new Group();
  group.add(...createReflectedPoints(geometry, vertexShader, { ...sharedUniforms, uProgress: progress }));

  /** Saves where each particle is now, so a new trip can start halfway through another. */
  const saveCurrentState = (current, target) => {
    for (let index = 0; index < count; index += 1) {
      const delay = attributes.aRandom.array[index * 4];
      const amount = smoothstep(MathUtils.clamp(progress.value * 1.7 - delay * 0.7, 0, 1));
      for (let axis = index * 3; axis < index * 3 + 3; axis += 1) {
        current.array[axis] = MathUtils.lerp(current.array[axis], target.array[axis], amount);
      }
    }
    current.needsUpdate = true;
  };

  const morphTo = ({ positions, colors }) => {
    saveCurrentState(attributes.position, attributes.aTarget);
    saveCurrentState(attributes.aColor, attributes.aTargetColor);
    attributes.aTarget.array.set(positions);
    attributes.aTargetColor.array.set(colors);
    attributes.aTarget.needsUpdate = true;
    attributes.aTargetColor.needsUpdate = true;
    progress.value = 0;
  };

  return { group, progress, morphTo };
}
