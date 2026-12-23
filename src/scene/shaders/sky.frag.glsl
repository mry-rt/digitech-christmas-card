uniform float uTime;
uniform float uAspect;
uniform float uHorizon;
uniform float uYaw;
uniform float uTree;

varying vec2 vScreen;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 cell = floor(p);
  vec2 local = fract(p);
  local = local * local * (3.0 - 2.0 * local);
  return mix(
    mix(hash(cell), hash(cell + vec2(1.0, 0.0)), local.x),
    mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), local.x),
    local.y
  );
}

float fbm(vec2 p) {
  return noise(p) * 0.55 + noise(p * 2.1 + 7.0) * 0.3 + noise(p * 4.3 + 19.0) * 0.15;
}

// One curtain of light: sharp lower edge, soft top and vertical rays
float auroraCurtain(vec2 p, float base, float speed) {
  float fold = fbm(vec2(p.x * 0.9 + uTime * speed, uTime * 0.05 + base * 9.0));
  float height = p.y - base - (fold - 0.5) * 0.75;
  float rays = 0.45 + 0.75 * noise(vec2(p.x * 9.0 + fold * 9.0 + uTime * 0.25, base * 5.0));
  return smoothstep(-0.03, 0.07, height) * exp(-max(height, 0.0) * 3.4) * rays;
}

vec3 getSky(vec2 p) {
  vec3 color = mix(vec3(0.36, 0.15, 0.27), vec3(0.10, 0.06, 0.16), smoothstep(0.0, 0.45, p.y));
  color = mix(color, vec3(0.035, 0.03, 0.075), smoothstep(0.35, 1.3, p.y));

  vec2 starCell = floor(p * 70.0);
  float star = step(0.985, hash(starCell)) * smoothstep(0.35, 0.0, length(fract(p * 70.0) - 0.5));
  color += star * smoothstep(0.1, 0.5, p.y) * (0.5 + 0.5 * sin(uTime * 2.0 + hash(starCell + 3.0) * 40.0));

  float strength = 0.75 + uTree * 0.35;
  color += auroraCurtain(p, 0.42, 0.045) * vec3(0.12, 0.62, 0.5) * strength;
  color += auroraCurtain(p + vec2(4.0, 0.0), 0.68, -0.035) * vec3(0.62, 0.2, 0.46) * strength;

  // Two ranges of snowy mountains; the near one moves faster when turning
  float farRidge = 0.09 + 0.2 * fbm(vec2(p.x * 1.7 + 3.0, 1.0)) + 0.025 * noise(vec2(p.x * 14.0, 4.0));
  float nearRidge = 0.0 + 0.17 * fbm(vec2((p.x + uYaw * 0.12) * 2.3 + 11.0, 5.0)) + 0.014 * noise(vec2(p.x * 22.0, 8.0));
  float snow = noise(vec2(p.x * 16.0 + p.y * 22.0, p.y * 34.0));
  vec3 farColor = mix(vec3(0.24, 0.14, 0.26), vec3(0.62, 0.46, 0.58), snow * smoothstep(farRidge - 0.13, farRidge, p.y));
  color = mix(color, farColor, smoothstep(0.004, -0.004, p.y - farRidge));
  color = mix(color, vec3(0.085, 0.05, 0.12), smoothstep(0.004, -0.004, p.y - nearRidge));
  // Mist over the ice
  return color + vec3(0.42, 0.2, 0.3) * exp(-p.y * 20.0) * 0.55;
}

void main() {
  vec2 p = vec2(vScreen.x * uAspect + uYaw * 0.22, vScreen.y - uHorizon);

  if (p.y >= 0.0) {
    gl_FragColor = vec4(getSky(p), 1.0);
    return;
  }

  // The lake repeats the sky upside down, bent by the ripples
  float depth = -p.y;
  float ripple = noise(vec2(p.x * 5.0, 3.0 / (depth + 0.06) + uTime * 0.7)) - 0.5;
  vec2 reflected = vec2(p.x + ripple * 0.07, depth * 0.95 + ripple * 0.05 * smoothstep(0.0, 0.2, depth));
  vec3 color = getSky(max(reflected, vec2(-99.0, 0.0))) * mix(0.62, 0.2, smoothstep(0.0, 0.65, depth));
  gl_FragColor = vec4(color, 1.0);
}
