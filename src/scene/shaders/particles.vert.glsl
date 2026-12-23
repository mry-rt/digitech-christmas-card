attribute vec3 aTarget;
attribute vec3 aColor;
attribute vec3 aTargetColor;
attribute vec4 aRandom;

uniform float uTime;
uniform float uProgress;
uniform float uBurst;
uniform float uSize;
uniform float uMirror; // 1.0 above the lake, -1.0 for the reflection

varying vec3 vColor;

const float PI = 3.14159265;

mat2 rotate(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat2(c, -s, s, c);
}

void main() {
  // Each particle leaves at its own moment, so the shape dissolves little by little.
  float progress = clamp(uProgress * 1.7 - aRandom.x * 0.7, 0.0, 1.0);
  float eased = progress * progress * (3.0 - 2.0 * progress);
  float travel = sin(progress * PI);

  vec3 point = mix(position, aTarget, eased);

  // Whirlwind on the way to the next shape
  point.xz = rotate(travel * (1.4 + aRandom.y * 2.6)) * point.xz * (1.0 + travel * (0.5 + aRandom.z));
  point.y += travel * (aRandom.w - 0.35) * 2.4;
  point += travel * 0.35 * sin(point.yzx * 2.5 + uTime * 1.5 + aRandom.xyz * 6.0);

  // Breathing while still, and the push when the scene is tapped
  point += 0.022 * sin(uTime * (0.7 + aRandom.xyz) + aRandom.yzw * 40.0);
  point += normalize(point - vec3(0.0, 2.3, 0.0) + (aRandom.xyz - 0.5)) * uBurst * (0.3 + aRandom.w * 2.6);
  point.y = max(point.y, 0.02);

  vec4 world = modelMatrix * vec4(point, 1.0);
  float isReflection = step(uMirror, 0.0);
  world.x += isReflection * sin(world.y * 7.0 + uTime * 1.8) * 0.05 * (0.4 + world.y * 0.4);
  world.y *= uMirror;

  vec4 view = viewMatrix * world;
  gl_Position = projectionMatrix * view;

  float twinkle = 0.72 + 0.28 * sin(uTime * (1.0 + aRandom.y * 3.0) + aRandom.z * 40.0);
  float isBright = step(0.965, aRandom.w);
  gl_PointSize = uSize * (0.55 + aRandom.z * 0.75 + isBright * 2.4) / -view.z;

  vColor = mix(aColor, aTargetColor, eased) * twinkle * (1.0 + travel * 0.5);
  vColor *= mix(1.0, 0.3 * exp(-abs(world.y) * 0.3), isReflection);
}
