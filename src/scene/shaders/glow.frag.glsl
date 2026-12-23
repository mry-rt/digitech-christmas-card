varying vec3 vColor;

void main() {
  float distanceToCenter = length(gl_PointCoord - 0.5) * 2.0;
  float core = smoothstep(0.42, 0.0, distanceToCenter);
  float halo = pow(max(1.0 - distanceToCenter, 0.0), 2.5) * 0.42;
  gl_FragColor = vec4(vColor * (core * 0.8 + halo), 1.0);
}
