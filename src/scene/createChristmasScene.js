import { AmbientLight, Group, MathUtils, PerspectiveCamera, PointLight, Scene, WebGLRenderer } from 'three';
import { createComets } from './createComets';
import { createCrystals } from './createCrystals';
import { createParticles } from './createParticles';
import { createSky } from './createSky';
import { createSnow } from './createSnow';
import { buildShape } from './shapes';

const PARTICLE_COUNT = { small: 13000, large: 21000 };
const SMALL_SCREEN_WIDTH = 700;
const MAX_PIXEL_RATIO = 1.75;
const MORPH_SECONDS = 2.8;
const MAX_FRAME_SECONDS = 0.05;
const CAMERA = { fieldOfView: 40, height: 1.05, targetHeight: 1.75, minDistance: 12, visibleWidth: 4.7 };
// On wide screens the shape moves to the right and leaves room for the text.
const WIDE_LAYOUT = { minAspect: 1.25, shift: 0.2 };
const POINT_SIZE = 0.075;
const TREE_SHAPE = 'tree';

function addLights(scene) {
  scene.add(new AmbientLight(0xffe6f0, 1.4));
  [
    [0xffd9a8, 90, [4, 6, 6]],
    [0xff7fa6, 60, [-5, 2, 4]],
    [0x9ff0ff, 60, [0, 5, -5]],
  ].forEach(([color, intensity, position]) => {
    const light = new PointLight(color, intensity);
    light.position.set(...position);
    scene.add(light);
  });
}

function disposeObject({ geometry, material }) {
  geometry?.dispose();
  material?.dispose();
}

/** Builds the 3D world and returns the few actions the interface needs. */
export function createChristmasScene(canvas, { isMotionReduced }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const scene = new Scene();
  const camera = new PerspectiveCamera(CAMERA.fieldOfView, 1, 0.1, 60);
  const particleCount = window.innerWidth < SMALL_SCREEN_WIDTH ? PARTICLE_COUNT.small : PARTICLE_COUNT.large;
  const uniforms = {
    uTime: { value: 0 },
    uSize: { value: 1 },
    uBurst: { value: 0 },
    uTree: { value: 0 },
    uAspect: { value: 1 },
    uHorizon: { value: 0 },
    uYaw: { value: 0 },
  };

  const particles = createParticles(particleCount, uniforms);
  const crystals = createCrystals();
  const shapeGroup = new Group();
  shapeGroup.add(particles.group, crystals.group);
  scene.add(createSky(uniforms), shapeGroup, createComets(uniforms), createSnow(uniforms));
  addLights(scene);

  const shapeCache = new Map();
  let currentShape = null;
  let dragYaw = 0;
  let treeSpin = 0;
  let previousTime = 0;

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const pixelRatio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
    const halfHeight = Math.tan(MathUtils.degToRad(CAMERA.fieldOfView / 2));
    const aspect = width / height;
    const distance = Math.max(CAMERA.minDistance, CAMERA.visibleWidth / (2 * halfHeight * aspect));

    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    camera.aspect = aspect;
    camera.position.set(0, CAMERA.height, distance);
    camera.lookAt(0, CAMERA.targetHeight, 0);
    const shift = aspect > WIDE_LAYOUT.minAspect ? width * WIDE_LAYOUT.shift : 0;
    camera.setViewOffset(width, height, -shift, 0, width, height);

    uniforms.uAspect.value = aspect;
    uniforms.uHorizon.value = -(CAMERA.targetHeight - CAMERA.height) / distance / halfHeight;
    // World size of a point converted to pixels
    uniforms.uSize.value = (POINT_SIZE * height * pixelRatio) / (2 * halfHeight);
  };

  const updateRotation = (seconds) => {
    const isTree = currentShape === TREE_SHAPE;
    treeSpin = isTree ? treeSpin + seconds * 0.28 : MathUtils.damp(treeSpin, 0, 2, seconds);
    // Symbols swing in front of the viewer and return after a drag; the tree keeps turning.
    if (!isTree) dragYaw = MathUtils.damp(dragYaw, 0, 0.7, seconds);
    const swing = isTree ? 0 : Math.sin(uniforms.uTime.value * 0.6) * 0.5;
    const targetYaw = dragYaw + treeSpin + swing;
    shapeGroup.rotation.y = MathUtils.damp(shapeGroup.rotation.y, targetYaw, 5, seconds);
    uniforms.uYaw.value = MathUtils.damp(uniforms.uYaw.value, dragYaw + swing * 0.4, 3, seconds);
  };

  const render = (milliseconds) => {
    const now = milliseconds / 1000;
    const seconds = Math.min(now - previousTime, MAX_FRAME_SECONDS);
    previousTime = now;

    if (!isMotionReduced) uniforms.uTime.value += seconds;
    const morphStep = isMotionReduced ? 1 : seconds / MORPH_SECONDS;
    particles.progress.value = Math.min(particles.progress.value + morphStep, 1);
    uniforms.uBurst.value = MathUtils.damp(uniforms.uBurst.value, 0, 2.6, seconds);
    uniforms.uTree.value = MathUtils.damp(uniforms.uTree.value, currentShape === TREE_SHAPE ? 1 : 0, 1.3, seconds);

    updateRotation(seconds);
    crystals.update(uniforms.uTime.value, uniforms.uTree.value);
    renderer.render(scene, camera);
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();
  renderer.setAnimationLoop(render);

  return {
    showShape(name) {
      if (name === currentShape) return;
      currentShape = name;
      if (!shapeCache.has(name)) shapeCache.set(name, buildShape(name, particleCount));
      particles.morphTo(shapeCache.get(name));
    },
    turn(radians) {
      dragYaw += radians;
    },
    burst() {
      if (!isMotionReduced) uniforms.uBurst.value = 1;
    },
    dispose() {
      resizeObserver.disconnect();
      renderer.setAnimationLoop(null);
      scene.traverse(disposeObject);
      renderer.dispose();
    },
  };
}
