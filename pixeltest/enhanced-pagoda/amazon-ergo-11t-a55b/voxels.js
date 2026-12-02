import * as THREE from 'three';

const unitBox = new THREE.BoxGeometry(1, 1, 1);
const Y_AXIS = new THREE.Vector3(0, 1, 0);

export const palette = {
  grass: ['#52705a', '#5d7b60', '#688568', '#486753', '#789071'],
  moss: ['#587451', '#668358', '#789264'],
  stone: ['#778086', '#858b8b', '#6c777e', '#96958b'],
  darkStone: ['#3c4a57', '#465461', '#53606b'],
  rock: ['#394756', '#43515f', '#4e5c69', '#5a6470', '#34414f'],
  plaster: ['#d8c9ab', '#cdbb99', '#e0d2b5'],
  timber: ['#2a2022', '#352526', '#422b28'],
  redTimber: ['#8e3c2b', '#a4472e', '#b35231'],
  roof: ['#121b2a', '#172235', '#1b283b', '#202e42'],
  roofEdge: ['#29394c', '#314459', '#3a4e61'],
  orangeLeaves: ['#c6532c', '#d8642d', '#e67b32', '#f0933c', '#a94129', '#efad45'],
  greenLeaves: ['#254c46', '#2f5d4d', '#3b6b53', '#47765a'],
  bamboo: ['#527653', '#63855a', '#749465']
};

function standard(color, options = {}) {
  return new THREE.MeshStandardMaterial({
    color, roughness: .86, metalness: .01, ...options
  });
}

export const materials = {
  grass: standard(0xffffff),
  moss: standard(0xffffff),
  stone: standard(0xffffff, { roughness: .96 }),
  darkStone: standard(0xffffff, { roughness: .94 }),
  rock: standard(0xffffff, { roughness: 1 }),
  soil: standard(0xffffff),
  plaster: standard(0xffffff, { roughness: .94 }),
  timber: standard(0xffffff, { roughness: .82 }),
  redTimber: standard(0xffffff, { roughness: .78 }),
  roof: standard(0xffffff, { roughness: .68, metalness: .16 }),
  roofEdge: standard(0xffffff, { roughness: .64, metalness: .2 }),
  orangeLeaves: standard(0xffffff, { roughness: .93 }),
  greenLeaves: standard(0xffffff, { roughness: .95 }),
  bamboo: standard(0xffffff, { roughness: .88 }),
  sand: standard(0xffffff, { roughness: 1 }),
  gold: standard(0xd8a24b, { roughness: .42, metalness: .72 }),
  charcoal: standard(0x17191d, { roughness: .72, metalness: .18 }),
  window: standard(0xffd394, {
    emissive: 0xff8a32, emissiveIntensity: 2.8, roughness: .6
  }),
  amber: standard(0xffc06a, {
    emissive: 0xff7b24, emissiveIntensity: 4.2, roughness: .45
  }),
  path: standard(0xe2a65e, {
    emissive: 0xb95720, emissiveIntensity: .72, roughness: .9
  }),
  cyan: standard(0x9de9ef, {
    emissive: 0x49c8d8, emissiveIntensity: 3.4, roughness: .35
  }),
  whiteGlow: standard(0xe9fbff, {
    emissive: 0xa4e8ff, emissiveIntensity: 2.6, roughness: .4
  }),
  foam: standard(0xd9f3ef, {
    emissive: 0x77b9c2, emissiveIntensity: .45, roughness: .72
  })
};

export function pick(list, random = Math.random) {
  return list[Math.floor(random() * list.length)];
}

export function seededRandom(seed = 1234567) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export class VoxelBatch {
  constructor() {
    this.buckets = new Map();
  }

  add(material, x, y, z, sx = 1, sy = 1, sz = 1, options = {}) {
    if (!this.buckets.has(material)) this.buckets.set(material, []);
    this.buckets.get(material).push({ x, y, z, sx, sy, sz, ...options });
    return this;
  }

  beam(material, a, b, width = .18, depth = .18, options = {}) {
    const start = new THREE.Vector3(...a);
    const end = new THREE.Vector3(...b);
    const direction = end.clone().sub(start);
    const length = direction.length();
    const q = new THREE.Quaternion().setFromUnitVectors(Y_AXIS, direction.normalize());
    return this.add(material, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2,
      width, length, depth, { ...options, quaternion: q });
  }

  build({ shadows = true, receive = true } = {}) {
    const group = new THREE.Group();
    group.name = 'Batched voxel architecture';
    const matrix = new THREE.Matrix4();
    const position = new THREE.Vector3();
    const scale = new THREE.Vector3();
    const quaternion = new THREE.Quaternion();
    const euler = new THREE.Euler();
    const color = new THREE.Color();

    for (const [key, items] of this.buckets) {
      const material = materials[key];
      if (!material) throw new Error(`Unknown voxel material: ${key}`);
      const mesh = new THREE.InstancedMesh(unitBox, material, items.length);
      mesh.name = `voxels:${key}`;
      for (let i = 0; i < items.length; i++) {
        const v = items[i];
        position.set(v.x, v.y, v.z);
        scale.set(v.sx, v.sy, v.sz);
        if (v.quaternion) quaternion.copy(v.quaternion);
        else quaternion.setFromEuler(euler.set(v.rx || 0, v.ry || 0, v.rz || 0));
        matrix.compose(position, quaternion, scale);
        mesh.setMatrixAt(i, matrix);
        if (v.color) mesh.setColorAt(i, color.set(v.color));
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.castShadow = shadows && !['amber', 'cyan', 'whiteGlow', 'foam'].includes(key);
      mesh.receiveShadow = receive;
      mesh.computeBoundingSphere();
      group.add(mesh);
    }
    return group;
  }
}

export function radialTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, inner);
  gradient.addColorStop(.22, inner);
  gradient.addColorStop(1, outer);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
