attribute float aTrail; // 0.0 at the head, 1.0 at the end of the tail
attribute float aPhase;
attribute vec3 aColor;

uniform float uTime;
uniform float uTree;
uniform float uSize;
uniform float uMirror;

varying vec3 vColor;

void main() {
  float time = uTime - aTrail * 1.5;
  float height = 2.4 + 2.0 * sin(time * 0.55 + aPhase);
  float treeRadius = (1.0 - height / 5.0) * 1.9 + 0.35;
  float radius = mix(2.35 + 0.3 * sin(time * 0.9 + aPhase), treeRadius, uTree);
  float angle = time * 1.7 + aPhase;
  float scatter = aTrail * 0.09;

  vec3 point = vec3(cos(angle) * radius, height, sin(angle) * radius);
  point += scatter * sin(vec3(9137.0, 5711.0, 7333.0) * aTrail + aPhase);
  point.y *= uMirror;

  vec4 view = viewMatrix * vec4(point, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = uSize * mix(3.4, 0.5, sqrt(aTrail)) / -view.z;
  vColor = aColor * pow(1.0 - aTrail, 1.6) * mix(0.18, 0.9, step(0.0, uMirror));
}
