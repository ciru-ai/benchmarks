import * as THREE from 'three';
import { VoxelBatch, materials, palette, pick, seededRandom, radialTexture } from './voxels.js';

const rand = seededRandom(20261201);
const TAU = Math.PI * 2;
const unitBox = new THREE.BoxGeometry(1, 1, 1);

function pondAt(x, z) {
  const dx = (x - 8) / 5.2;
  const dz = (z - 6) / 4.15;
  const wobble = .055 * Math.sin(x * 2.17 + z * .83) + .035 * Math.cos(z * 3.1 - x);
  return dx * dx + dz * dz + wobble < 1;
}

function islandAt(x, z) {
  const angle = Math.atan2(z, x);
  const edge = 1 + .045 * Math.sin(angle * 5 + .8) + .025 * Math.cos(angle * 9);
  return (x * x) / (18.5 * 18.5) + (z * z) / (16.5 * 16.5) < edge;
}

function createPlaque(text, width = 256, height = 128) {
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#18202b'; ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = '#b78342'; ctx.lineWidth = 8; ctx.strokeRect(7, 7, width - 14, height - 14);
  ctx.fillStyle = '#e6b866';
  ctx.font = `${Math.floor(height * .61)}px serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height / 2 + 3);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createWorld(scene) {
  const root = new THREE.Group();
  root.name = 'The Cloud Pagoda';
  scene.add(root);

  const batch = new VoxelBatch();
  const b = (material, x, y, z, sx = 1, sy = 1, sz = 1, options) =>
    batch.add(material, x, y, z, sx, sy, sz, options);

  // --- Floating island: a walkable voxel crust over a tapered heart of rock. ---
  for (let x = -19; x <= 19; x++) {
    for (let z = -18; z <= 18; z++) {
      if (!islandAt(x, z)) continue;
      const pond = pondAt(x, z);
      const nearPond = !pond && (pondAt(x + 1, z) || pondAt(x - 1, z) || pondAt(x, z + 1) || pondAt(x, z - 1));
      if (pond) {
        b('sand', x, -.73, z, 1, .46, 1, { color: pick(['#68858a', '#728c8d', '#5c7a82'], rand) });
      } else {
        const material = nearPond ? 'stone' : 'grass';
        const colors = nearPond ? palette.stone : palette.grass;
        b(material, x, -.5, z, 1, 1, 1, { color: pick(colors, rand) });
        if (!nearPond && rand() < .19) {
          b('moss', x + (rand() - .5) * .45, .035, z + (rand() - .5) * .45,
            .35 + rand() * .45, .07, .3 + rand() * .4, { color: pick(palette.moss, rand), ry: rand() * TAU });
        }
      }
      const radial = Math.sqrt((x * x) / 342 + (z * z) / 272);
      const depth = Math.max(1, Math.floor((1 - radial) * 11 + rand() * 2.4));
      for (let y = -1; y >= -depth; y--) {
        const edge = Math.abs(x) > 16 || Math.abs(z) > 14 || y < -depth + 2;
        if (!edge && x % 2 === 0 && z % 2 === 0 && y < -2) continue;
        b('rock', x, y - .5, z, 1, 1, 1, { color: pick(palette.rock, rand) });
      }
    }
  }

  // Deep, faceted roots below the island.
  for (let i = 0; i < 30; i++) {
    const x = Math.floor((rand() - .5) * 22);
    const z = Math.floor((rand() - .5) * 19);
    if (!islandAt(x, z)) continue;
    const length = 2 + Math.floor(rand() * 7 * (1 - Math.abs(x) / 24));
    for (let j = 0; j < length; j++) {
      b('darkStone', x, -10 - j - rand() * 3, z, 1 - j / (length + 3), 1, 1 - j / (length + 3),
        { color: pick(palette.darkStone, rand) });
    }
  }

  // --- Terraced sanctuary platform. ---
  b('stone', 0, .25, -3, 12, .5, 10, { color: '#737d83' });
  b('stone', 0, .62, -3, 11, .26, 9, { color: '#8d918b' });
  for (let x = -5.5; x <= 5.5; x += 1) {
    b('darkStone', x, .765, -3, .035, .025, 8.8, { color: '#626d72' });
  }
  for (let z = -7; z <= 1; z += 1) {
    b('darkStone', 0, .77, z, 10.8, .025, .035, { color: '#626d72' });
  }

  // --- Five-story pagoda. ---
  const widths = [8, 7, 6, 5, 4];
  const depths = [7, 6, 5, 4, 4];
  let baseY = .78;
  let topRoofY = 0;

  function railing(w, d, y, centerY = -3) {
    const railColor = '#8e432e';
    for (const side of [-1, 1]) {
      b('redTimber', 0, y + .62, centerY + side * d / 2, w, .1, .1, { color: railColor });
      b('redTimber', side * w / 2, y + .62, centerY, .1, .1, d, { color: railColor });
      for (let x = -w / 2; x <= w / 2 + .01; x += .8) {
        b('redTimber', x, y + .32, centerY + side * d / 2, .09, .65, .09, { color: railColor });
      }
      for (let z = -d / 2; z <= d / 2 + .01; z += .8) {
        b('redTimber', side * w / 2, y + .32, centerY + z, .09, .65, .09, { color: railColor });
      }
    }
  }

  for (let i = 0; i < 5; i++) {
    const w = widths[i], d = depths[i];
    const y = baseY;
    const bodyH = 2.35;
    const roofY = y + bodyH;

    b('timber', 0, y + .1, -3, w + .7, .2, d + .7, { color: '#302326' });
    b('plaster', 0, y + 1.22, -3, w - 1.1, 2.15, d - 1.1,
      { color: palette.plaster[i % palette.plaster.length] });

    // Timber frame and deep, readable balconies.
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      b('timber', sx * w / 2, y + 1.2, -3 + sz * d / 2, .3, 2.45, .3, { color: '#302224' });
      b('redTimber', sx * (w / 2 - .18), y + 1.2, -3 + sz * (d / 2 + .02), .1, 2.1, .12,
        { color: '#a34a30' });
    }
    for (const sy of [.25, 2.35]) {
      b('timber', 0, y + sy, -3, w + .18, .17, d + .18, { color: '#2a2023' });
    }

    // Shoji windows: warm paper, dark mullions, a finer inner lattice.
    const count = w >= 7 ? 3 : 2;
    for (const side of [-1, 1]) {
      for (let k = 0; k < count; k++) {
        const x = (k - (count - 1) / 2) * 1.45;
        const wz = -3 + side * (d / 2 - .52);
        b('window', x, y + 1.28, wz, .96, 1.25, .07);
        b('timber', x, y + 1.28, wz + side * .045, .055, 1.35, .09, { color: '#2b2021' });
        for (const yy of [-.42, 0, .42]) {
          b('timber', x, y + 1.28 + yy, wz + side * .06, .98, .045, .08, { color: '#4a3027' });
        }
      }
      const sideX = side * (w / 2 - .52);
      for (let k = 0; k < Math.max(1, count - 1); k++) {
        const z = -3 + (k - (count - 2) / 2) * 1.35;
        b('window', sideX, y + 1.28, z, .07, 1.25, .9);
        for (const yy of [-.42, 0, .42]) {
          b('timber', side * (w / 2 - .47), y + 1.28 + yy, z, .08, .045, .92, { color: '#4a3027' });
        }
      }
    }

    if (i > 0) {
      b('timber', 0, y + .02, -3 - d / 2 - .45, w + 2.3, .16, .9);
      b('timber', 0, y + .02, -3 + d / 2 + .45, w + 2.3, .16, .9);
      b('timber', -w / 2 - .45, y + .02, -3, .9, .16, d + 2.3);
      b('timber', w / 2 + .45, y + .02, -3, .9, .16, d + 2.3);
      railing(w + 2.2, d + 2.2, y, -3);
    }

    // Five stepped courses make each hip roof curve upward at the eaves.
    const eavesW = w + 4, eavesD = d + 4;
    for (let level = 0; level < 5; level++) {
      const rw = eavesW - level * .92;
      const rd = eavesD - level * .82;
      b('roof', 0, roofY + level * .21, -3, rw, .22, rd,
        { color: palette.roof[(level + i) % palette.roof.length] });
      const ribs = Math.floor(rw / .82);
      for (let r = 0; r <= ribs; r++) {
        const x = -rw / 2 + .25 + r * (rw - .5) / Math.max(1, ribs);
        b('roofEdge', x, roofY + level * .21 + .135, -3, .055, .07, rd - .08,
          { color: palette.roofEdge[(r + level) % palette.roofEdge.length] });
      }
    }
    for (const side of [-1, 1]) {
      b('roofEdge', 0, roofY + .08, -3 + side * eavesD / 2, eavesW, .16, .16, { color: '#33465a' });
      b('roofEdge', side * eavesW / 2, roofY + .08, -3, .16, .16, eavesD, { color: '#33465a' });
      for (const sx of [-1, 1]) {
        b('roofEdge', sx * (eavesW / 2 - .2), roofY + .3, -3 + side * (eavesD / 2 - .25),
          .55, .18, .55, { color: '#3b5064' });
        b('roofEdge', sx * (eavesW / 2 - .02), roofY + .52, -3 + side * (eavesD / 2 - .02),
          .32, .18, .32, { color: '#435a6e' });
        b('gold', sx * (eavesW / 2 + .05), roofY + .72, -3 + side * (eavesD / 2 + .05), .12, .28, .12);
      }
    }
    b('roofEdge', 0, roofY + 1.08, -3, w + .8, .22, .34, { color: '#263a4d' });
    for (const side of [-1, 1]) {
      b('gold', side * (w / 2 + .45), roofY + 1.18, -3, .18, .38, .38);
      b('amber', side * (eavesW / 2 - .7), roofY - .02, -3 + d / 2 + .55, .16, .16, .16);
    }
    topRoofY = roofY + 1.2;
    baseY += 3.58;
  }

  // Sōrin finial.
  b('gold', 0, topRoofY + 1.15, -3, .18, 2.5, .18);
  for (let i = 0; i < 6; i++) {
    const width = .78 - i * .075;
    b('gold', 0, topRoofY + .35 + i * .31, -3, width, .07, width);
  }
  b('amber', 0, topRoofY + 2.5, -3, .3, .3, .3, { ry: Math.PI / 4 });
  b('gold', 0, topRoofY + 2.85, -3, .09, .5, .09);

  // Entrance canopy, split curtain and offering box.
  b('roof', 0, 3.3, 1.05, 4.2, .22, 1.5, { color: '#172235' });
  b('roofEdge', 0, 3.46, 1.45, 4.4, .1, .15, { color: '#34495d' });
  for (const x of [-1.45, -.48, .48, 1.45]) {
    b('redTimber', x, 2.55, .82, .09, 1.35, .08, { color: '#8f3e2c' });
  }
  b('charcoal', 0, 1.13, 1.5, 1.5, .65, .75);
  b('gold', 0, 1.48, 1.89, .5, .055, .03);

  // --- Ceremonial stairs and torii gate. ---
  for (let i = 0; i < 12; i++) {
    b('stone', 0, .07 + i * .07, 13 - i * .95, 4.3, .14 + i * .015, 1.05,
      { color: palette.stone[(i + 1) % palette.stone.length] });
    if (i % 2 === 0) {
      b('moss', -1.75, .17 + i * .07, 13 - i * .95, .42, .06, .8, { color: pick(palette.moss, rand) });
      b('moss', 1.82, .17 + i * .07, 13 - i * .95, .35, .06, .7, { color: pick(palette.moss, rand) });
    }
  }

  function torii(x, z, scale = 1) {
    const s = scale;
    for (const side of [-1, 1]) {
      b('darkStone', x + side * 2.35 * s, .25 * s, z, .85 * s, .5 * s, .85 * s, { color: '#505b63' });
      b('redTimber', x + side * 2.35 * s, 2.35 * s, z, .34 * s, 4.4 * s, .34 * s, { color: '#a8442d' });
      b('charcoal', x + side * 2.35 * s, .65 * s, z, .42 * s, .25 * s, .42 * s);
    }
    b('redTimber', x, 3.6 * s, z, 5.7 * s, .28 * s, .38 * s, { color: '#b34c30' });
    b('redTimber', x, 4.55 * s, z, 6.5 * s, .3 * s, .46 * s, { color: '#9f402c' });
    b('roof', x, 4.82 * s, z, 7.1 * s, .2 * s, .72 * s, { color: '#182234' });
    for (const side of [-1, 1]) {
      b('roof', x + side * 3.55 * s, 5.02 * s, z, .65 * s, .18 * s, .74 * s, { color: '#1d2a3d' });
      b('roofEdge', x + side * 3.82 * s, 5.22 * s, z, .25 * s, .16 * s, .7 * s, { color: '#314458' });
    }
    b('gold', x, 4.12 * s, z + .24 * s, .65 * s, .65 * s, .12 * s);
  }
  torii(0, 14.5, 1);

  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(.72, .72),
    new THREE.MeshBasicMaterial({ map: createPlaque('雲', 256, 256), toneMapped: false })
  );
  plaque.position.set(0, 4.16, 14.79);
  root.add(plaque);

  // --- The Amazon-smile walk: a quiet curve, an arrow at its eastern end. ---
  const smile = [];
  for (let i = 0; i <= 64; i++) {
    const t = i / 64;
    const u = 1 - t;
    const x = u * u * -11 + 2 * u * t * -1 + t * t * 10;
    const z = u * u * 9 + 2 * u * t * 16 + t * t * 9;
    smile.push(new THREE.Vector2(x, z));
    const tx = 2 * u * 10 + 2 * t * 11;
    const tz = 2 * u * 7 + 2 * t * -7;
    const angle = Math.atan2(tx, tz);
    b(i % 6 === 0 ? 'path' : 'stone', x, .065, z, .78, .11, .54,
      { color: i % 6 === 0 ? '#e5a458' : pick(['#a49376', '#b1a083', '#968b78'], rand), ry: angle });
    if (i % 8 === 0) b('amber', x, .18, z, .13, .13, .13);
  }
  const end = smile[smile.length - 1];
  const before = smile[smile.length - 3];
  const direction = end.clone().sub(before).normalize();
  const normal = new THREE.Vector2(-direction.y, direction.x);
  for (const side of [-1, 1]) {
    for (let j = 1; j <= 6; j++) {
      const p = end.clone().sub(direction.clone().multiplyScalar(j * .52))
        .add(normal.clone().multiplyScalar(side * j * .38));
      b(j % 3 === 0 ? 'path' : 'stone', p.x, .07, p.y, .62, .12, .48,
        { color: j % 3 === 0 ? '#e5a458' : '#aa9879', ry: Math.atan2(direction.x, direction.y) });
    }
  }

  // --- Arched garden bridge over the koi pond. ---
  const bridgeY = t => .62 + Math.sin(t * Math.PI) * 1.5;
  for (let i = 0; i <= 18; i++) {
    const t = i / 18, x = 3.4 + t * 9.2, y = bridgeY(t);
    b('redTimber', x, y, 6, .48, .18, 1.8, { color: i % 2 ? '#9f4931' : '#ad5234' });
    if (i % 2 === 0) {
      for (const side of [-1, 1]) {
        b('timber', x, y + .68, 6 + side * .88, .12, 1.4, .12, { color: '#3a2927' });
        b('gold', x, y + 1.42, 6 + side * .88, .18, .12, .18);
      }
    }
    if (i > 0) {
      const px = 3.4 + (i - 1) / 18 * 9.2, py = bridgeY((i - 1) / 18);
      for (const side of [-1, 1]) {
        batch.beam('redTimber', [px, py + 1.25, 6 + side * .88], [x, y + 1.25, 6 + side * .88],
          .11, .11, { color: '#a74c32' });
      }
    }
  }
  for (const x of [3.5, 12.5]) for (const z of [5.2, 6.8]) {
    b('darkStone', x, .15, z, .55, .3, .55, { color: '#56636b' });
  }

  // --- Stone lanterns, path lights and tiny signs of habitation. ---
  const glowTexture = radialTexture('rgba(255,220,155,1)', 'rgba(255,145,45,0)');
  const lanternLights = [];
  const glowSprites = [];
  function lantern(x, z, scale = 1, realLight = false) {
    const s = scale;
    b('stone', x, .12 * s, z, .85 * s, .24 * s, .85 * s, { color: '#68747a' });
    b('stone', x, .65 * s, z, .28 * s, .9 * s, .28 * s, { color: '#7e8785' });
    b('stone', x, 1.08 * s, z, .75 * s, .16 * s, .75 * s, { color: '#8b8d82' });
    b('amber', x, 1.42 * s, z, .4 * s, .45 * s, .4 * s);
    for (const side of [-1, 1]) b('darkStone', x + side * .29 * s, 1.42 * s, z, .1 * s, .55 * s, .48 * s);
    b('roof', x, 1.78 * s, z, 1.05 * s, .18 * s, 1.05 * s, { color: '#263648' });
    b('roofEdge', x, 1.96 * s, z, .68 * s, .16 * s, .68 * s, { color: '#354a5d' });
    b('gold', x, 2.12 * s, z, .12 * s, .22 * s, .12 * s);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture, color: 0xffa43b, transparent: true, opacity: .28,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false
    }));
    sprite.position.set(x, 1.45 * s, z);
    sprite.scale.setScalar(2.4 * s);
    root.add(sprite); glowSprites.push(sprite);
    if (realLight) {
      const light = new THREE.PointLight(0xff9d45, 11, 10, 2);
      light.position.set(x, 1.55 * s, z);
      root.add(light); lanternLights.push(light);
    }
  }
  [[-3.4, 12.4, 1, true], [3.4, 12.4, 1, false], [-3.3, 8.2, .85, false],
   [3.3, 8.2, .85, false], [-4.4, 14.3, .9, false], [4.4, 14.3, .9, false],
   [3.2, 2.2, .85, true], [13.2, 10.2, .8, false], [-7.2, 11.2, .75, false]
  ].forEach(args => lantern(...args));

  // A bamboo water fountain and offering shelf.
  b('timber', -4.8, .45, 4.4, 1.5, .25, .8, { color: '#50392b' });
  for (const x of [-5.35, -4.25]) b('timber', x, .2, 4.4, .15, .45, .15);
  b('bamboo', -4.8, 1.05, 4.3, 1.3, .18, .35, { color: '#71855a', rz: Math.PI / 2 });
  b('bamboo', -4.1, 1.45, 4.3, .15, 1.1, .15, { color: '#617a50', rz: -.25 });
  for (let i = 0; i < 3; i++) b('amber', -6 + i * .5, 1.25 + i * .15, 2.4, .28, .34, .08);

  // --- Waterfall, pond and its living details. ---
  const waterUniforms = {
    uTime: { value: 0 },
    uDeep: { value: new THREE.Color('#102f4b') },
    uShallow: { value: new THREE.Color('#3c8b96') },
    uSky: { value: new THREE.Color('#7185ad') },
    uStrength: { value: 1 }
  };
  const waterMaterial = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    transparent: true, depthWrite: false,
    vertexShader: `
      uniform float uTime;
      varying vec3 vWorld;
      void main() {
        vec3 p = position;
        p.y += sin(p.x * 2.7 + uTime * .8) * .018 + cos(p.z * 3.4 - uTime * .65) * .014;
        vec4 world = modelMatrix * vec4(p, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uSky;
      uniform float uStrength;
      varying vec3 vWorld;
      void main() {
        vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
        if (n.y < 0.0) n = -n;
        vec3 viewDir = normalize(cameraPosition - vWorld);
        float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 2.6);
        float ripple = sin(vWorld.x * 3.8 + uTime * .8) * sin(vWorld.z * 4.6 - uTime * .63);
        float fine = sin((vWorld.x + vWorld.z) * 11.0 + uTime * 1.4) * .5 + .5;
        vec3 color = mix(uDeep, uShallow, .3 + ripple * .1 * uStrength);
        color = mix(color, uSky, fresnel * .62);
        float lanternTrack = exp(-abs(vWorld.x - 8.0) * 1.8) * (.5 + .5 * sin(vWorld.z * 5.0 - uTime));
        color += vec3(1.0, .46, .12) * lanternTrack * .09;
        color += vec3(.75, .9, 1.0) * pow(fine, 10.0) * .12 * uStrength;
        gl_FragColor = vec4(color, .76);
      }
    `
  });

  const waterCells = [];
  for (let x = 2; x <= 14; x++) for (let z = 1; z <= 11; z++) if (pondAt(x, z)) waterCells.push([x, z]);
  const positions = [], uvs = [], indices = [];
  waterCells.forEach(([x, z], i) => {
    positions.push(x - .5, .08, z - .5, x + .5, .08, z - .5, x + .5, .08, z + .5, x - .5, .08, z + .5);
    uvs.push(0, 0, 1, 0, 1, 1, 0, 1);
    const k = i * 4; indices.push(k, k + 2, k + 1, k, k + 3, k + 2);
  });
  const waterGeometry = new THREE.BufferGeometry();
  waterGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  waterGeometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  waterGeometry.setIndex(indices); waterGeometry.computeVertexNormals();
  const water = new THREE.Mesh(waterGeometry, waterMaterial);
  water.name = 'Koi pond — animated voxel water';
  water.renderOrder = 3;
  root.add(water);

  // Rock steps around the waterfall.
  for (let i = 0; i < 34; i++) {
    const x = 10 + rand() * 5;
    const z = -6 + rand() * 7;
    const height = Math.max(1, 7 - (z + 6) * .65) * (.65 + rand() * .55);
    b('rock', x, height / 2 - .2, z, .8 + rand() * 1.4, height, .8 + rand() * 1.3,
      { color: pick(palette.rock, rand), ry: (rand() - .5) * .35 });
    if (rand() < .45) b('moss', x, height - .12, z, .7, .15, .65, { color: pick(palette.moss, rand) });
  }
  b('stone', 12, 6.5, -4.4, 4.8, .5, 2.8, { color: '#526673' });

  function waterfall(x, y, z, width, height, horizontal = false) {
    const material = new THREE.ShaderMaterial({
      uniforms: { uTime: waterUniforms.uTime },
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: `varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `
        uniform float uTime; varying vec2 vUv;
        void main(){
          float edge = smoothstep(0.,.13,vUv.x)*smoothstep(0.,.13,1.-vUv.x);
          float stream = sin(vUv.x*46. + sin(vUv.y*8.-uTime*2.)*.8);
          float streak = smoothstep(.05,.85,stream*.5+.5);
          float flow = fract(vUv.y*3.5 + uTime*.65 + sin(vUv.x*13.)*.08);
          float thread = smoothstep(.7,1.,flow) * smoothstep(.15,.8,streak);
          vec3 color = mix(vec3(.19,.48,.65),vec3(.74,.93,.98),streak*.55+thread*.45);
          gl_FragColor = vec4(color, edge*(.48+thread*.38));
        }`
    });
    const geometry = horizontal ? new THREE.PlaneGeometry(width, height) : new THREE.PlaneGeometry(width, height);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    if (horizontal) mesh.rotation.x = -Math.PI / 2;
    mesh.renderOrder = 4;
    root.add(mesh);
    return mesh;
  }
  waterfall(12, 5.25, -2.75, 3.4, 2.3);
  waterfall(11.3, 5.27, -2.71, .34, 2.25);
  waterfall(12, 3.35, -.65, 3.1, 2.0);
  waterfall(12.85, 3.37, -.61, .28, 1.95);
  waterfall(12, 1.65, 1.15, 2.8, 1.8);
  waterfall(11.25, 1.67, 1.19, .3, 1.75);
  waterfall(11.8, .16, 2.8, 2.2, 2.7, true);
  for (let i = 0; i < 22; i++) {
    const level = i % 3;
    const y = level === 0 ? 4.12 : level === 1 ? 2.37 : .32;
    const z = level === 0 ? -2.65 : level === 1 ? -.55 : 1.35;
    b('foam', 10.7 + rand() * 2.7, y + rand() * .16, z + (rand() - .5) * .65,
      .12 + rand() * .28, .08 + rand() * .12, .12 + rand() * .25, { ry: rand() * TAU });
  }

  const foamCount = 48;
  const foamPositions = new Float32Array(foamCount * 3);
  const foamSeeds = Array.from({ length: foamCount }, () => ({
    x: 10.7 + rand() * 2.7, z: 1.1 + rand() * 1.4, p: rand() * TAU, s: .4 + rand()
  }));
  const foamGeometry = new THREE.BufferGeometry();
  foamGeometry.setAttribute('position', new THREE.BufferAttribute(foamPositions, 3));
  const foam = new THREE.Points(foamGeometry, new THREE.PointsMaterial({
    color: 0xc8eff2, size: .2, transparent: true, opacity: .78, depthWrite: false,
    blending: THREE.AdditiveBlending, sizeAttenuation: true
  }));
  root.add(foam);
  const mistTexture = radialTexture('rgba(210,240,245,.65)', 'rgba(160,210,230,0)');
  const mists = [];
  for (let i = 0; i < 6; i++) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: mistTexture, color: 0xb8dbe2, transparent: true, opacity: .13,
      depthWrite: false, blending: THREE.AdditiveBlending
    }));
    sprite.position.set(10.8 + rand() * 2.7, .6 + rand() * 1.2, 1.3 + rand());
    sprite.scale.set(3 + rand() * 2, 1.5 + rand(), 1);
    sprite.userData.baseX = sprite.position.x;
    root.add(sprite); mists.push(sprite);
  }

  // Koi are tiny articulated voxel models, visible through the pond surface.
  const koi = [];
  const koiOrange = new THREE.MeshStandardMaterial({
    color: 0xff7f32, emissive: 0x5a1608, emissiveIntensity: .35, roughness: .62
  });
  const koiWhite = new THREE.MeshStandardMaterial({
    color: 0xffe3b5, emissive: 0x5a3b1d, emissiveIntensity: .18, roughness: .7
  });
  const koiDark = new THREE.MeshStandardMaterial({ color: 0xb64228, roughness: .7 });
  for (let i = 0; i < 10; i++) {
    const fish = new THREE.Group();
    const body = new THREE.Mesh(unitBox, i % 3 === 0 ? koiWhite : koiOrange);
    body.scale.set(.82, .14, .3); fish.add(body);
    const patch = new THREE.Mesh(unitBox, i % 3 === 0 ? koiOrange : koiWhite);
    patch.position.set(.1, .075, 0); patch.scale.set(.26, .025, .305); fish.add(patch);
    const tail = new THREE.Group(); tail.position.x = -.49;
    const tailFin = new THREE.Mesh(unitBox, koiDark);
    tailFin.position.x = -.1; tailFin.scale.set(.26, .07, .36); tail.add(tailFin);
    fish.add(tail); fish.userData.tail = tail;
    fish.position.y = .1 + rand() * .04;
    fish.userData.baseY = fish.position.y;
    root.add(fish);
    koi.push({ fish, phase: rand() * TAU, speed: .17 + rand() * .12, radiusX: 1.2 + rand() * 2.4, radiusZ: .8 + rand() * 1.9 });
  }

  [[5.3, 4.1], [11.8, 7.8], [6.1, 9.1], [10.7, 3.4], [4.8, 7.2]].forEach(([x, z], i) => {
    const pad = new THREE.Group();
    const leaf = new THREE.Mesh(unitBox, new THREE.MeshStandardMaterial({
      color: i % 2 ? 0x4f7d55 : 0x5b8958, roughness: .9
    }));
    leaf.scale.set(.75, .045, .52); pad.add(leaf);
    if (i < 3) {
      const flower = new THREE.Mesh(unitBox, new THREE.MeshStandardMaterial({
        color: 0xffb4a0, emissive: 0x8a2d30, emissiveIntensity: .25
      }));
      flower.position.set(-.1, .15, 0); flower.scale.set(.18, .16, .18); pad.add(flower);
    }
    pad.position.set(x, .17, z); pad.rotation.y = rand() * TAU;
    root.add(pad);
  });

  const ripples = [];
  for (let i = 0; i < 5; i++) {
    const ripple = new THREE.Mesh(new THREE.RingGeometry(.35, .39, 32), new THREE.MeshBasicMaterial({
      color: i === 0 ? 0xc8f1f1 : 0x8fc7d2, transparent: true, opacity: .35,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    ripple.rotation.x = -Math.PI / 2;
    ripple.position.set(i === 0 ? 12 : 5 + rand() * 7, .2, i === 0 ? 2 : 3 + rand() * 6);
    root.add(ripple); ripples.push(ripple);
  }

  // --- Sculptural maples, pines and a bamboo grove. ---
  function maple(x, z, scale = 1) {
    const h = 5.5 * scale;
    b('timber', x, h / 2, z, .55 * scale, h, .55 * scale, { color: '#49342d', rz: -.05 });
    const branches = [
      [[x, h * .45, z], [x - 2.2 * scale, h * .8, z + .4 * scale]],
      [[x, h * .55, z], [x + 2.1 * scale, h * .9, z - .6 * scale]],
      [[x, h * .65, z], [x + .4 * scale, h * .95, z + 1.8 * scale]],
      [[x, h * .5, z], [x - .8 * scale, h * .75, z - 1.8 * scale]]
    ];
    branches.forEach(([a, c]) => batch.beam('timber', a, c, .28 * scale, .28 * scale, { color: '#51362d' }));
    const crowns = [
      [x - 2 * scale, h * .82, z + .3 * scale, 2.2], [x + 1.9 * scale, h * .91, z - .5 * scale, 2],
      [x, h * 1.04, z + .4 * scale, 2.3], [x + .3 * scale, h * .85, z + 1.7 * scale, 1.8],
      [x - .7 * scale, h * .78, z - 1.6 * scale, 1.65]
    ];
    for (const [cx, cy, cz, radius] of crowns) {
      const r = radius * scale;
      for (let ix = -2; ix <= 2; ix++) for (let iy = -1; iy <= 2; iy++) for (let iz = -2; iz <= 2; iz++) {
        const px = ix * .65 * scale, py = iy * .55 * scale, pz = iz * .65 * scale;
        if (px * px + py * py + pz * pz > r * r * .8 || rand() < .18) continue;
        b('orangeLeaves', cx + px, cy + py, cz + pz,
          (.7 + rand() * .45) * scale, (.55 + rand() * .4) * scale, (.7 + rand() * .45) * scale,
          { color: pick(palette.orangeLeaves, rand), ry: rand() * TAU });
      }
    }
    for (let i = 0; i < 18; i++) {
      const a = rand() * TAU, r = rand() * 3.4 * scale;
      b('orangeLeaves', x + Math.cos(a) * r, .04, z + Math.sin(a) * r,
        .18 + rand() * .2, .035, .14 + rand() * .16, { color: pick(palette.orangeLeaves, rand), ry: a });
    }
  }
  maple(-9, .2, 1.12);
  maple(-12, 7.6, .62);
  maple(8.8, -11.2, .72);

  function pine(x, z, scale = 1) {
    b('timber', x, 2.7 * scale, z, .42 * scale, 5.4 * scale, .42 * scale, { color: '#4b3b31' });
    for (let level = 0; level < 6; level++) {
      const y = (2.3 + level * .85) * scale;
      const radius = (3.1 - level * .4) * scale;
      for (let ix = -3; ix <= 3; ix++) for (let iz = -3; iz <= 3; iz++) {
        if (Math.abs(ix) + Math.abs(iz) > radius / scale * 1.35 || rand() < .25) continue;
        b('greenLeaves', x + ix * .65 * scale, y + (rand() - .5) * .3, z + iz * .65 * scale,
          .85 * scale, .48 * scale, .85 * scale, { color: pick(palette.greenLeaves, rand) });
      }
    }
  }
  pine(7.8, -11.7, 1.05);
  pine(-5.5, -12.3, .72);

  // Bamboo grove with segmented culms and blade-like leaves.
  for (let i = 0; i < 19; i++) {
    const x = -14 + rand() * 5.5, z = -9 + rand() * 6;
    if (!islandAt(x, z)) continue;
    const h = 3.8 + rand() * 3.8;
    const segments = Math.floor(h / .65);
    for (let j = 0; j < segments; j++) {
      b('bamboo', x, .3 + j * .65, z, .16, .58, .16, { color: pick(palette.bamboo, rand) });
      b('greenLeaves', x, .61 + j * .65, z, .23, .055, .23, { color: '#819466' });
    }
    for (let j = 0; j < 5; j++) {
      const a = rand() * TAU;
      b('greenLeaves', x + Math.cos(a) * .55, h * (.55 + rand() * .4), z + Math.sin(a) * .55,
        .85, .09, .22, { color: pick(palette.greenLeaves, rand), ry: -a });
    }
  }

  // Grass, tiny flowers, and garden stones.
  for (let i = 0; i < 220; i++) {
    const x = (rand() - .5) * 34, z = (rand() - .5) * 30;
    if (!islandAt(x, z) || pondAt(x, z) || (Math.abs(x) < 7 && z > -9 && z < 3)) continue;
    if (Math.abs(x) < 3 && z > 3) continue;
    const h = .15 + rand() * .32;
    b('greenLeaves', x, h / 2, z, .055, h, .07, { color: pick(palette.greenLeaves, rand), rz: (rand() - .5) * .35 });
    if (i % 13 === 0) b('amber', x, h + .06, z, .1, .1, .1);
  }
  for (let i = 0; i < 26; i++) {
    const a = rand() * TAU, r = 13 + rand() * 3;
    const x = Math.cos(a) * r, z = Math.sin(a) * r * .8;
    if (!islandAt(x, z) || pondAt(x, z)) continue;
    b('rock', x, .25, z, .5 + rand() * .9, .4 + rand() * .55, .5 + rand() * .7,
      { color: pick(palette.rock, rand), ry: rand() * TAU });
  }

  // Raked gravel garden, a quiet counterpoint to the busy roofline.
  for (let ring = 1; ring <= 4; ring++) {
    const count = ring * 10;
    for (let i = 0; i < count; i++) {
      const a = i / count * TAU;
      b('sand', -8 + Math.cos(a) * ring * .48, .035, -7 + Math.sin(a) * ring * .32,
        .38, .055, .12, { color: ring % 2 ? '#a7a393' : '#b5ad98', ry: -a });
    }
  }

  root.add(batch.build());

  // --- Layered voxel clouds and distant floating dependencies. ---
  const cloudGroups = [];
  const cloudMaterial = new THREE.MeshStandardMaterial({
    color: 0xd6deed, transparent: true, opacity: .58, roughness: 1, depthWrite: false
  });
  const cloudMaterialFar = new THREE.MeshStandardMaterial({
    color: 0x9baac4, transparent: true, opacity: .34, roughness: 1, depthWrite: false
  });
  function cloudLayer(y, count, spread, scale, material, speed, phase) {
    const mesh = new THREE.InstancedMesh(unitBox, material, count);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      dummy.position.set((rand() - .5) * spread, y + (rand() - .5) * 2.2, (rand() - .5) * spread * .7);
      dummy.scale.set((3 + rand() * 7) * scale, (.45 + rand() * 1.1) * scale, (2 + rand() * 4) * scale);
      dummy.rotation.y = (rand() - .5) * .4;
      dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.receiveShadow = false; mesh.castShadow = false;
    root.add(mesh); cloudGroups.push({ mesh, speed, phase });
  }
  cloudLayer(-7, 66, 105, 1.25, cloudMaterial, .11, rand() * TAU);
  cloudLayer(-3.8, 38, 72, .72, cloudMaterial, .19, rand() * TAU);
  cloudLayer(3, 23, 115, .65, cloudMaterialFar, .08, rand() * TAU);
  const banks = [
    [-20, -4.8, 14, 10, 1.2, 4], [20, -5.7, 15, 11, 1.3, 4.5],
    [0, -8.3, 25, 13, 1.4, 4.5], [-24, -6.2, -5, 8, 1.1, 5],
    [24, -5.2, -12, 10, 1.3, 4], [4, -10, 31, 15, 1.5, 5]
  ];
  const bankClouds = new THREE.InstancedMesh(unitBox, cloudMaterial, banks.length * 3);
  const bankDummy = new THREE.Object3D();
  banks.forEach((bank, i) => {
    for (let j = 0; j < 3; j++) {
      const [x, y, z, sx, sy, sz] = bank;
      bankDummy.position.set(x + (j - 1) * sx * .48, y + (j % 2) * .35, z + (j - 1) * sz * .28);
      bankDummy.scale.set(sx * (j === 1 ? .72 : .5), sy * (j === 1 ? 1.25 : .8), sz * (j === 1 ? .8 : .55));
      bankDummy.rotation.y = (i % 3 - 1) * .12;
      bankDummy.updateMatrix();
      bankClouds.setMatrixAt(i * 3 + j, bankDummy.matrix);
    }
  });
  bankClouds.instanceMatrix.needsUpdate = true;
  bankClouds.castShadow = bankClouds.receiveShadow = false;
  root.add(bankClouds);
  cloudGroups.push({ mesh: bankClouds, speed: .075, phase: 1.7 });

  const islandBatch = new VoxelBatch();
  function distantIsland(x, y, z, s = 1, beacon = false) {
    for (let ix = -2; ix <= 2; ix++) for (let iz = -2; iz <= 2; iz++) {
      if (Math.abs(ix) + Math.abs(iz) > 3) continue;
      islandBatch.add('rock', x + ix * s, y - s, z + iz * s, s, s * 1.4, s,
        { color: pick(palette.rock, rand) });
      if (Math.abs(ix) + Math.abs(iz) < 3) {
        islandBatch.add('grass', x + ix * s, y + .05 * s, z + iz * s, s, .35 * s, s,
          { color: pick(palette.grass, rand) });
      }
    }
    islandBatch.add('timber', x, y + 1.4 * s, z, .22 * s, 2.8 * s, .22 * s);
    islandBatch.add('orangeLeaves', x, y + 3 * s, z, 2.3 * s, 1.4 * s, 2.1 * s,
      { color: beacon ? '#d97836' : '#4b7558' });
    if (beacon) {
      islandBatch.add('cyan', x, y + 1.1 * s, z + 2 * s, .28 * s, .8 * s, .28 * s);
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTexture, color: 0x75dbe8, transparent: true, opacity: .25,
        blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false
      }));
      sprite.position.set(x, y + 1.5 * s, z + 2 * s);
      sprite.scale.setScalar(3.5 * s);
      root.add(sprite); glowSprites.push(sprite);
    }
  }
  distantIsland(-26, -1, -22, 1.25, true);
  distantIsland(25, 2, -29, 1.5, false);
  distantIsland(-22, -5, 20, .85, false);
  distantIsland(29, -4, 15, .7, true);
  root.add(islandBatch.build({ shadows: false, receive: false }));

  // Sparse luminous packets travel between islands: cloud infrastructure, quietly implied.
  const packets = [];
  const packetGeometry = new THREE.BoxGeometry(.15, .15, .15);
  const packetMaterial = new THREE.MeshBasicMaterial({ color: 0xffc46b, toneMapped: false });
  [
    [new THREE.Vector3(-15, 0, -9), new THREE.Vector3(-26, 0, -22)],
    [new THREE.Vector3(15, 1, -11), new THREE.Vector3(25, 3, -29)],
    [new THREE.Vector3(16, -1, 10), new THREE.Vector3(29, -3, 15)]
  ].forEach(([end, start], index) => {
    const curve = new THREE.QuadraticBezierCurve3(start, start.clone().lerp(end, .5).add(new THREE.Vector3(0, 5 + index, 0)), end);
    const points = curve.getPoints(60);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineDashedMaterial({ color: index === 1 ? 0x7bc7d5 : 0xe6a65c, transparent: true, opacity: .15, dashSize: .3, gapSize: .65 }));
    line.computeLineDistances(); root.add(line);
    for (let j = 0; j < 3; j++) {
      const packet = new THREE.Mesh(packetGeometry, packetMaterial.clone());
      packet.material.color.set(index === 1 ? 0x8de8ef : 0xffb454);
      root.add(packet); packets.push({ mesh: packet, curve, offset: j / 3 + index * .17, speed: .025 + index * .004 });
    }
  });

  // --- Animated autumn leaves. ---
  const leafCount = 64;
  const leafMesh = new THREE.InstancedMesh(unitBox,
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .9, side: THREE.DoubleSide }), leafCount);
  leafMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const leafData = [];
  const leafColor = new THREE.Color();
  for (let i = 0; i < leafCount; i++) {
    leafData.push({ x: -12 + rand() * 10, y: rand() * 11, z: -3 + rand() * 12,
      speed: .28 + rand() * .55, phase: rand() * TAU, spin: .4 + rand() * 1.8 });
    leafMesh.setColorAt(i, leafColor.set(pick(palette.orangeLeaves, rand)));
  }
  leafMesh.castShadow = false;
  root.add(leafMesh);

  // Fireflies use GPU-side drifting so the garden remains inexpensive.
  const fireflyCount = 46;
  const fireflyPositions = new Float32Array(fireflyCount * 3);
  const fireflySeeds = new Float32Array(fireflyCount * 2);
  for (let i = 0; i < fireflyCount; i++) {
    fireflyPositions[i * 3] = (rand() - .5) * 29;
    fireflyPositions[i * 3 + 1] = .5 + rand() * 4.5;
    fireflyPositions[i * 3 + 2] = (rand() - .5) * 24;
    fireflySeeds[i * 2] = rand() * TAU;
    fireflySeeds[i * 2 + 1] = .6 + rand() * 1.4;
  }
  const fireflyGeometry = new THREE.BufferGeometry();
  fireflyGeometry.setAttribute('position', new THREE.BufferAttribute(fireflyPositions, 3));
  fireflyGeometry.setAttribute('aSeed', new THREE.BufferAttribute(fireflySeeds, 2));
  const fireflyMaterial = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uOpacity: { value: 1 } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec2 aSeed; uniform float uTime;
      varying float vAlpha;
      void main(){
        vec3 p=position;
        p.x += sin(uTime*.37+aSeed.x)*aSeed.y;
        p.y += sin(uTime*.61+aSeed.x*1.7)*.45;
        p.z += cos(uTime*.29+aSeed.x)*.8;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(24./-mv.z,1.5,6.5);
        vAlpha=.35+.65*pow(sin(uTime*1.8+aSeed.x)*.5+.5,2.);
      }
    `,
    fragmentShader: `
      uniform float uOpacity; varying float vAlpha;
      void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d)*vAlpha*uOpacity;
      gl_FragColor=vec4(1.,.64,.19,a);}
    `
  });
  const fireflies = new THREE.Points(fireflyGeometry, fireflyMaterial);
  root.add(fireflies);
  const dummy = new THREE.Object3D();
  function update(time, delta) {
    waterUniforms.uTime.value = time;
    fireflyMaterial.uniforms.uTime.value = time;

    koi.forEach((k, i) => {
      const a = time * k.speed + k.phase;
      const x = 8 + Math.cos(a) * k.radiusX;
      const z = 6 + Math.sin(a * .91) * k.radiusZ;
      const dx = -Math.sin(a) * k.radiusX;
      const dz = Math.cos(a * .91) * k.radiusZ * .91;
      k.fish.position.x = x; k.fish.position.z = z;
      k.fish.rotation.y = Math.atan2(-dz, dx);
      k.fish.userData.tail.rotation.y = Math.sin(time * 4.2 + i) * .42;
      k.fish.position.y = k.fish.userData.baseY + Math.sin(time * 1.2 + i) * .025;
    });

    for (let i = 0; i < leafCount; i++) {
      const leaf = leafData[i];
      const y = ((leaf.y - time * leaf.speed) % 12 + 12) % 12;
      dummy.position.set(
        leaf.x + Math.sin(time * .35 + leaf.phase) * (1.1 + y * .05),
        y + .25,
        leaf.z + Math.cos(time * .27 + leaf.phase) * .8
      );
      dummy.rotation.set(time * leaf.spin + leaf.phase, time * .43 + leaf.phase, Math.sin(time + leaf.phase) * .7);
      const s = .75 + (i % 5) * .07;
      dummy.scale.set(.2 * s, .055 * s, .3 * s);
      dummy.updateMatrix(); leafMesh.setMatrixAt(i, dummy.matrix);
    }
    leafMesh.instanceMatrix.needsUpdate = true;

    cloudGroups.forEach((cloud, i) => {
      cloud.mesh.position.x = Math.sin(time * cloud.speed + cloud.phase) * (3 + i * 1.4);
      cloud.mesh.position.z = Math.cos(time * cloud.speed * .63 + cloud.phase) * 1.8;
    });

    glowSprites.forEach((sprite, i) => {
      const base = sprite.userData.baseOpacity ?? .28;
      sprite.material.opacity = Math.max(0, base + Math.sin(time * 2.1 + i * 1.7) * .025 + Math.sin(time * 5.7 + i) * .01);
    });
    lanternLights.forEach((light, i) => {
      const base = light.userData.baseIntensity ?? 11;
      light.intensity = base + Math.sin(time * 2.4 + i) * base * .055;
    });
    mists.forEach((mist, i) => {
      mist.position.x = mist.userData.baseX + Math.sin(time * .3 + i) * .28;
      const base = mist.userData.baseOpacity ?? .13;
      mist.material.opacity = Math.max(0, base + Math.sin(time * .45 + i * 1.3) * .02);
    });

    ripples.forEach((ripple, i) => {
      const t = (time * (.24 + i * .018) + i * .21) % 1;
      ripple.scale.setScalar(.65 + t * (i === 0 ? 4.3 : 2.1));
      ripple.material.opacity = (1 - t) * .34;
    });

    for (let i = 0; i < foamCount; i++) {
      const seed = foamSeeds[i];
      const life = (time * (.35 + seed.s * .22) + seed.p) % 1;
      foamPositions[i * 3] = seed.x + Math.sin(seed.p + time) * .35;
      foamPositions[i * 3 + 1] = .25 + life * 1.25;
      foamPositions[i * 3 + 2] = seed.z + Math.cos(seed.p + time * .8) * .25;
    }
    foamGeometry.attributes.position.needsUpdate = true;

    packets.forEach(packet => {
      const t = (time * packet.speed + packet.offset) % 1;
      packet.mesh.position.copy(packet.curve.getPoint(t));
      packet.mesh.rotation.set(t * 4, t * 5, 0);
      const pulse = .7 + Math.sin(t * Math.PI) * .8;
      packet.mesh.scale.setScalar(pulse);
    });
  }

  function setPreset(name) {
    const settings = {
      day: {
        deep: '#245b72', shallow: '#68aeb0', sky: '#b8d5dc', strength: .55,
        fireflies: .05, glow: .08, light: 3, cloud: '#eef3f4', cloudOpacity: .78,
        farCloud: '#d2dfe4', farOpacity: .5, mist: .08
      },
      golden: {
        deep: '#244457', shallow: '#7a8f88', sky: '#e6a071', strength: .8,
        fireflies: .35, glow: .22, light: 8, cloud: '#e0c4ba', cloudOpacity: .66,
        farCloud: '#c0a5b2', farOpacity: .42, mist: .14
      },
      blue: {
        deep: '#102f4b', shallow: '#3c8b96', sky: '#7185ad', strength: 1,
        fireflies: 1, glow: .28, light: 11, cloud: '#b7c5dc', cloudOpacity: .64,
        farCloud: '#93a7c8', farOpacity: .42, mist: .2
      }
    }[name];
    waterUniforms.uDeep.value.set(settings.deep);
    waterUniforms.uShallow.value.set(settings.shallow);
    waterUniforms.uSky.value.set(settings.sky);
    waterUniforms.uStrength.value = settings.strength;
    fireflyMaterial.uniforms.uOpacity.value = settings.fireflies;
    glowSprites.forEach(sprite => { sprite.userData.baseOpacity = settings.glow; });
    lanternLights.forEach(light => { light.userData.baseIntensity = settings.light; });
    mists.forEach(mist => { mist.userData.baseOpacity = settings.mist; });
    cloudMaterial.color.set(settings.cloud);
    cloudMaterial.opacity = settings.cloudOpacity;
    cloudMaterialFar.color.set(settings.farCloud);
    cloudMaterialFar.opacity = settings.farOpacity;
  }

  return { root, update, setPreset, waterMaterial, glowSprites };
}
