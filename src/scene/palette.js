// RGB colors from 0 to 1, ready to be sent to the shaders.
export const PALETTE = {
  champagne: [1, 0.84, 0.62],
  rose: [0.95, 0.5, 0.62],
  ice: [0.66, 0.88, 0.95],
  snow: [0.95, 0.95, 1],
  jade: [0.16, 0.62, 0.47],
  pine: [0.06, 0.36, 0.3],
};

export function mixColors(from, to, amount) {
  return from.map((channel, index) => channel + (to[index] - channel) * amount);
}
