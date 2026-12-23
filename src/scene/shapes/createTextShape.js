import { mixColors, PALETTE } from '../palette';
import { randomBetween } from './random';

const CANVAS_SIZE = 480;
const PIXEL_STEP = 2;
const MAX_WIDTH = 4;
const MAX_HEIGHT = 3;
const DEPTH = 0.7;
const CENTER_Y = 2.5;
// Letters are dense: with full brightness, the added light would turn them white.
const BRIGHTNESS = 0.5;

function getInkedPixels(text) {
  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_SIZE;
  canvas.height = CANVAS_SIZE;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.font = `700 ${CANVAS_SIZE / Math.max(text.length * 0.66, 1.3)}px "JetBrains Mono", Consolas, monospace`;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(text, CANVAS_SIZE / 2, CANVAS_SIZE / 2);

  const { data } = context.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
  const pixels = [];
  for (let y = 0; y < CANVAS_SIZE; y += PIXEL_STEP) {
    for (let x = 0; x < CANVAS_SIZE; x += PIXEL_STEP) {
      if (data[(y * CANVAS_SIZE + x) * 4 + 3] > 128) pixels.push({ x, y });
    }
  }
  return pixels;
}

function getBounds(pixels) {
  const xs = pixels.map(({ x }) => x);
  const ys = pixels.map(({ y }) => y);
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  return { centerX: (left + right) / 2, centerY: (top + bottom) / 2, width: right - left, height: bottom - top };
}

/** Draws a text on a hidden canvas and turns its pixels into a solid 3D shape. */
export function createTextShape(text) {
  const pixels = getInkedPixels(text);
  const { centerX, centerY, width, height } = getBounds(pixels);
  const scale = Math.min(MAX_WIDTH / width, MAX_HEIGHT / height);

  return () => {
    const pixel = pixels[Math.floor(Math.random() * pixels.length)];
    // Most points sit on the front and back faces, so the volume can be read.
    const depth = Math.random() < 0.7 ? Math.sign(Math.random() - 0.5) : randomBetween(-1, 1);
    const color = mixColors(PALETTE.rose, PALETTE.champagne, (depth + 1) / 2).map((channel) => channel * BRIGHTNESS);

    return {
      position: [
        (pixel.x - centerX + randomBetween(-1, 1)) * scale,
        CENTER_Y - (pixel.y - centerY + randomBetween(-1, 1)) * scale,
        (depth * DEPTH) / 2,
      ],
      color,
    };
  };
}
