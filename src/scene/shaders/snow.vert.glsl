attribute vec4 aRandom;

uniform float uTime;
uniform float uSize;

varying vec3 vColor;

const float CEILING = 9.0;

void main() {
  vec3 point = position;
  point.y = mod(position.y - uTime * (0.35 + aRandom.x * 0.5), CEILING) - 0.4;
  point.x += sin(uTime * (0.3 + aRandom.y * 0.5) + aRandom.z * 6.28) * 0.5;
  point.z += cos(uTime * 0.4 + aRandom.w * 6.28) * 0.3;

  vec4 view = viewMatrix * vec4(point, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = min(uSize * (0.8 + aRandom.y * 1.1) / -view.z, uSize * 0.7);
  // Flakes next to the camera are large and soft, like an out-of-focus lens.
  vColor = vec3(0.86, 0.86, 1.0) * mix(0.22, 0.6, smoothstep(2.0, 9.0, -view.z));
}
