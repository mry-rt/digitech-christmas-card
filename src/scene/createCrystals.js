import { Color, Group, Mesh, MeshStandardMaterial, OctahedronGeometry } from 'three';
import { PALETTE } from './palette';
import { getGarlandPoint, TREE } from './shapes/createTreeShape';

const ORNAMENT_COUNT = 30;
const ORNAMENT_COLORS = [PALETTE.rose, PALETTE.ice, PALETTE.champagne];
const TOP_CRYSTAL = { position: [0, TREE.bottom + TREE.height + 0.32, 0], size: 0.2, color: PALETTE.champagne };

function getOrnament(index) {
  const progress = (index + 0.5) / ORNAMENT_COUNT;
  const [x, y, z] = getGarlandPoint(progress * 0.93);
  return {
    position: [x * 1.04, y - 0.08, z * 1.04],
    size: 0.095 - progress * 0.035,
    color: ORNAMENT_COLORS[index % ORNAMENT_COLORS.length],
  };
}

function createMaterial(color, isReflection) {
  const surface = new Color(...color);
  return new MeshStandardMaterial({
    color: surface,
    emissive: surface,
    emissiveIntensity: 0.08,
    roughness: 0.18,
    metalness: 0.25,
    flatShading: true,
    transparent: isReflection,
    opacity: isReflection ? 0.22 : 1,
  });
}

/** Faceted ornaments and the crystal at the top. They grow when the tree appears. */
export function createCrystals() {
  const group = new Group();
  const geometry = new OctahedronGeometry(1);
  const ornaments = [TOP_CRYSTAL, ...Array.from({ length: ORNAMENT_COUNT }, (_, index) => getOrnament(index))];

  const crystals = [false, true].flatMap((isReflection) => {
    const side = new Group();
    side.scale.y = isReflection ? -1 : 1;
    group.add(side);

    return ornaments.map(({ position, size, color }, index) => {
      const crystal = new Mesh(geometry, createMaterial(color, isReflection));
      crystal.position.set(...position);
      side.add(crystal);
      return { crystal, size, delay: index / ornaments.length };
    });
  });

  const update = (time, treeAmount) => {
    group.visible = treeAmount > 0.01;
    crystals.forEach(({ crystal, size, delay }) => {
      const growth = Math.min(Math.max(treeAmount * 2 - delay, 0), 1);
      crystal.scale.set(size * growth, size * growth * 1.65, size * growth);
      crystal.rotation.y = time * 1.2 + delay * 20;
    });
  };

  return { group, update };
}
