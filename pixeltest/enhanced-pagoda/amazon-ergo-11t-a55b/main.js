import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';
import { CinematicPipeline } from './post.js';
import { createWorld } from './world.js';
import { materials, radialTexture, seededRandom } from './voxels.js';

const canvas = document.getElementById('scene');
function preferredPixelRatio() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
  return window.innerWidth * window.innerHeight > 1000000 ? Math.min(dpr, .7) : Math.min(dpr, 1);
}
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: false,
  alpha: false,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: true
});
renderer.setPixelRatio(preferredPixelRatio());
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x111a2e, .0105);

const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, .1, 350);
const HOME_POSITION = new THREE.Vector3(33, 24, 41);
const HOME_TARGET = new THREE.Vector3(0, 7, -.5);
camera.position.copy(HOME_POSITION);

const controls = new OrbitControls(camera, canvas);
controls.target.copy(HOME_TARGET);
controls.enableDamping = true;
controls.dampingFactor = .055;
controls.rotateSpeed = .55;
controls.panSpeed = .65;
controls.zoomSpeed = .8;
controls.minDistance = 10;
controls.maxDistance = 100;
controls.minPolarAngle = .12;
controls.maxPolarAngle = Math.PI * .495;
controls.autoRotateSpeed = .42;
controls.update();

// Gradient sky, with a restrained solar/lunar disc and atmospheric glow.
const skyUniforms = {
  uTop: { value: new THREE.Color('#04091a') },
  uHorizon: { value: new THREE.Color('#334260') },
  uBottom: { value: new THREE.Color('#11182b') },
  uSunColor: { value: new THREE.Color('#b7c8ff') },
  uSunDirection: { value: new THREE.Vector3(-.35, .55, -.75).normalize() },
  uDiscDirection: { value: new THREE.Vector3(-48, 54, -92).normalize() },
  uDisc: { value: 1 }
};
const sky = new THREE.Mesh(
  new THREE.SphereGeometry(175, 40, 24),
  new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: skyUniforms,
    vertexShader: `
      varying vec3 vWorld;
      void main(){ vec4 w=modelMatrix*vec4(position,1.); vWorld=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }
    `,
    fragmentShader: `
      uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uBottom;
      uniform vec3 uSunColor; uniform vec3 uSunDirection; uniform vec3 uDiscDirection; uniform float uDisc;
      varying vec3 vWorld;
      void main(){
        vec3 dir=normalize(vWorld);
        float h=dir.y;
        vec3 color=mix(uBottom,uHorizon,smoothstep(-.28,.08,h));
        color=mix(color,uTop,smoothstep(.02,.72,h));
        float sun=max(dot(dir,normalize(uSunDirection)),0.);
        color += uSunColor * sun * sun * sun * .045;
        float disc=max(dot(dir,normalize(uDiscDirection)),0.);
        color += uSunColor * smoothstep(.9993,.99985,disc) * 2.4 * uDisc;
        gl_FragColor=vec4(color,1.);
      }
    `
  })
);
sky.name = 'Atmospheric sky';
scene.add(sky);

const random = seededRandom(8128);
const starPositions = [];
for (let i = 0; i < 700; i++) {
  const theta = random() * Math.PI * 2;
  const phi = Math.acos(.08 + random() * .9);
  const radius = 125 + random() * 25;
  starPositions.push(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}
const starGeometry = new THREE.BufferGeometry();
starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
const starMaterial = new THREE.PointsMaterial({
  color: 0xd7e3ff, size: .25, transparent: true, opacity: .9,
  depthWrite: false, sizeAttenuation: true, fog: false
});
const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

const moon = new THREE.Mesh(
  new THREE.PlaneGeometry(3.4, 3.4),
  new THREE.MeshBasicMaterial({ color: 0xffe4b0, transparent: true, opacity: .95, fog: false, toneMapped: false })
);
moon.position.set(-48, 54, -92);
moon.lookAt(0, 0, 0);
scene.add(moon);
const moonGlow = new THREE.Sprite(new THREE.SpriteMaterial({
  map: radialTexture('rgba(255,230,185,.8)', 'rgba(255,190,110,0)'),
  color: 0xffdba0, transparent: true, opacity: .45, depthWrite: false,
  blending: THREE.AdditiveBlending, toneMapped: false, fog: false
}));
moonGlow.position.copy(moon.position);
moonGlow.scale.set(15, 15, 1);
scene.add(moonGlow);

const hemi = new THREE.HemisphereLight(0x7188ba, 0x171827, 1.35);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xa9beff, 2.2);
sun.position.set(-18, 32, 22);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -29;
sun.shadow.camera.right = 29;
sun.shadow.camera.top = 30;
sun.shadow.camera.bottom = -25;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 100;
sun.shadow.bias = -.00035;
sun.shadow.normalBias = .035;
sun.shadow.radius = 3;
sun.target.position.set(0, 2, -3);
scene.add(sun, sun.target);
const pagodaLight = new THREE.PointLight(0xff9648, 28, 27, 2);
pagodaLight.position.set(0, 8, -1);
scene.add(pagodaLight);

// Soft contact shadows anchor the architecture without the cost of full SSAO.
const contactTexture = radialTexture('rgba(255,255,255,.85)', 'rgba(255,255,255,0)');
function contactShadow(x, z, width, depth, opacity = .25) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), new THREE.MeshBasicMaterial({
    map: contactTexture, color: 0x071019, transparent: true, opacity,
    depthWrite: false, toneMapped: false
  }));
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, .025, z);
  mesh.renderOrder = 1;
  scene.add(mesh);
}
contactShadow(0, -3, 17, 14, .32);
contactShadow(-9, 0, 9, 8, .18);
contactShadow(8, -11, 8, 7, .16);

const world = createWorld(scene);
world.setPreset('blue');
const pipeline = new CinematicPipeline(renderer, scene, camera);
pipeline.setSize(window.innerWidth, window.innerHeight);

const presets = {
  day: {
    skyTop: '#4b8eb8', skyHorizon: '#d9d9c5', skyBottom: '#829aa0', fog: '#b6c7c6', fogDensity: .0065,
    hemiSky: '#dff3ff', hemiGround: '#667054', hemi: 1.85, sun: '#fff0ce', sunIntensity: 3.1,
    sunPosition: [-16, 35, 20], exposure: 1.04, bloom: .2, threshold: .86, vignette: .16,
    window: .55, amber: 1.3, path: .18, stars: 0, moon: .12, moonGlow: .08, pagodaLight: 4
  },
  golden: {
    skyTop: '#282c4c', skyHorizon: '#e68a5b', skyBottom: '#594c5c', fog: '#9c716c', fogDensity: .0085,
    hemiSky: '#d6a2ad', hemiGround: '#4a3534', hemi: 1.5, sun: '#ffae62', sunIntensity: 3.7,
    sunPosition: [-25, 18, 15], exposure: 1.12, bloom: .46, threshold: .76, vignette: .26,
    window: 1.9, amber: 3.1, path: .5, stars: .1, moon: .3, moonGlow: .15, pagodaLight: 18
  },
  blue: {
    skyTop: '#04091a', skyHorizon: '#334260', skyBottom: '#11182b', fog: '#111a2e', fogDensity: .0105,
    hemiSky: '#7188ba', hemiGround: '#171827', hemi: 1.35, sun: '#a9beff', sunIntensity: 2.2,
    sunPosition: [-18, 32, 22], exposure: 1.16, bloom: .68, threshold: .7, vignette: .34,
    window: 3, amber: 4.4, path: .9, stars: .95, moon: .95, moonGlow: .45, pagodaLight: 28
  }
};
const initial = presets.blue;
const current = {
  skyTop: new THREE.Color(initial.skyTop), skyHorizon: new THREE.Color(initial.skyHorizon),
  skyBottom: new THREE.Color(initial.skyBottom), fog: new THREE.Color(initial.fog),
  hemiSky: new THREE.Color(initial.hemiSky), hemiGround: new THREE.Color(initial.hemiGround),
  sun: new THREE.Color(initial.sun), sunPosition: new THREE.Vector3(...initial.sunPosition)
};
for (const key of ['fogDensity', 'hemi', 'sunIntensity', 'exposure', 'bloom', 'threshold', 'vignette',
  'window', 'amber', 'path', 'stars', 'moon', 'moonGlow', 'pagodaLight']) current[key] = initial[key];
let targetPreset = initial;
let shadowRefresh = 2;

const tempColor = new THREE.Color();
const tempVector = new THREE.Vector3();
function updateLighting(dt) {
  const t = 1 - Math.exp(-dt * 2.2);
  for (const key of ['skyTop', 'skyHorizon', 'skyBottom', 'fog', 'hemiSky', 'hemiGround', 'sun']) {
    current[key].lerp(tempColor.set(targetPreset[key]), t);
  }
  for (const key of ['fogDensity', 'hemi', 'sunIntensity', 'exposure', 'bloom', 'threshold', 'vignette',
    'window', 'amber', 'path', 'stars', 'moon', 'moonGlow', 'pagodaLight']) {
    current[key] += (targetPreset[key] - current[key]) * t;
  }
  current.sunPosition.lerp(tempVector.set(...targetPreset.sunPosition), t);

  skyUniforms.uTop.value.copy(current.skyTop);
  skyUniforms.uHorizon.value.copy(current.skyHorizon);
  skyUniforms.uBottom.value.copy(current.skyBottom);
  skyUniforms.uSunColor.value.copy(current.sun);
  skyUniforms.uSunDirection.value.copy(current.sunPosition).normalize();
  scene.fog.color.copy(current.fog);
  scene.fog.density = current.fogDensity;
  hemi.color.copy(current.hemiSky);
  hemi.groundColor.copy(current.hemiGround);
  hemi.intensity = current.hemi;
  sun.color.copy(current.sun);
  sun.intensity = current.sunIntensity;
  sun.position.copy(current.sunPosition);
  pagodaLight.intensity = current.pagodaLight;
  starMaterial.opacity = current.stars;
  moon.material.opacity = current.moon;
  moonGlow.material.opacity = current.moonGlow;
  materials.window.emissiveIntensity = current.window;
  materials.amber.emissiveIntensity = current.amber;
  materials.path.emissiveIntensity = current.path;
  pipeline.setLook({
    bloom: current.bloom, threshold: current.threshold,
    exposure: current.exposure, vignette: current.vignette
  });
}

function setPreset(name) {
  if (!presets[name]) return;
  targetPreset = presets[name];
  shadowRefresh = 2.5;
  world.setPreset(name);
  document.querySelectorAll('[data-preset]').forEach(button => {
    const active = button.dataset.preset === name;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelector('meta[name="theme-color"]').content = targetPreset.skyTop;
  canvas.dataset.lighting = name;
}

// Guided camera language: each move eases from the visitor's current viewpoint.
const shots = [
  { name: 'The sanctuary', position: [33, 24, 41], target: [0, 7, -.5], duration: 9 },
  { name: 'The five eaves', position: [15, 17, 20], target: [0, 12, -3], duration: 10 },
  { name: 'Koi crossing', position: [19, 8, 17], target: [8, 1.5, 6], duration: 10 },
  { name: 'The cloud spring', position: [22, 11, -1], target: [11, 3.5, -2], duration: 10 },
  { name: 'The smile path', position: [1, 33, 27], target: [0, 0, 7], duration: 11 },
  { name: 'Torii at dusk', position: [-12, 7, 24], target: [0, 3, 11], duration: 10 }
];
let tour = null;
let flight = null;
const cinematicButton = document.getElementById('cinematic');
const tourButton = document.getElementById('tour');
const tourLabel = document.getElementById('tourLabel');
const tourName = document.getElementById('tourName');

function updateModeButtons() {
  cinematicButton.classList.toggle('active', controls.autoRotate && !tour);
  cinematicButton.setAttribute('aria-pressed', String(controls.autoRotate && !tour));
  tourButton.classList.toggle('active', Boolean(tour));
  tourButton.setAttribute('aria-pressed', String(Boolean(tour)));
}

function stopTour() {
  tour = null;
  controls.enabled = true;
  tourLabel.classList.remove('visible');
  updateModeButtons();
}

function startTour() {
  controls.autoRotate = false;
  controls.enabled = false;
  flight = null;
  tour = { index: 0, elapsed: 0, fromPosition: camera.position.clone(), fromTarget: controls.target.clone() };
  tourLabel.classList.add('visible');
  setTourShot(0);
  updateModeButtons();
}

function setTourShot(index) {
  const shot = shots[index];
  tour.index = index;
  tour.elapsed = 0;
  tour.fromPosition = camera.position.clone();
  tour.fromTarget = controls.target.clone();
  tour.toPosition = new THREE.Vector3(...shot.position);
  tour.toTarget = new THREE.Vector3(...shot.target);
  tourLabel.querySelector('span').textContent = String(index + 1).padStart(2, '0');
  tourName.textContent = shot.name;
}

function flyHome() {
  stopTour();
  controls.autoRotate = false;
  controls.enabled = false;
  flight = {
    elapsed: 0, duration: 1.5,
    fromPosition: camera.position.clone(), fromTarget: controls.target.clone(),
    toPosition: HOME_POSITION.clone(), toTarget: HOME_TARGET.clone()
  };
  updateModeButtons();
}

function updateCamera(dt) {
  if (tour) {
    const shot = shots[tour.index];
    tour.elapsed += dt;
    const raw = Math.min(tour.elapsed / shot.duration, 1);
    const t = raw * raw * (3 - 2 * raw);
    camera.position.lerpVectors(tour.fromPosition, tour.toPosition, t);
    controls.target.lerpVectors(tour.fromTarget, tour.toTarget, t);
    if (raw >= 1) setTourShot((tour.index + 1) % shots.length);
  } else if (flight) {
    flight.elapsed += dt;
    const raw = Math.min(flight.elapsed / flight.duration, 1);
    const t = 1 - Math.pow(1 - raw, 3);
    camera.position.lerpVectors(flight.fromPosition, flight.toPosition, t);
    controls.target.lerpVectors(flight.fromTarget, flight.toTarget, t);
    if (raw >= 1) { flight = null; controls.enabled = true; }
  }
}

controls.addEventListener('start', () => {
  if (tour) stopTour();
  if (flight) { flight = null; controls.enabled = true; }
  document.getElementById('hint').style.opacity = '.25';
});

// Interface.
const toast = document.getElementById('toast');
let toastTimer;
function showToast(message, duration = 2200) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), duration);
}

document.querySelectorAll('[data-preset]').forEach(button => {
  button.addEventListener('click', () => setPreset(button.dataset.preset));
});
cinematicButton.addEventListener('click', () => {
  if (tour) stopTour();
  controls.autoRotate = !controls.autoRotate;
  updateModeButtons();
  showToast(controls.autoRotate ? 'Cinematic orbit · drag anytime to take control' : 'Cinematic orbit paused');
});
tourButton.addEventListener('click', () => tour ? stopTour() : startTour());
document.getElementById('reset').addEventListener('click', flyHome);

const pauseButton = document.getElementById('pause');
let paused = false;
function setPaused(value) {
  paused = value;
  pauseButton.classList.toggle('paused', paused);
  pauseButton.setAttribute('aria-pressed', String(paused));
  pauseButton.setAttribute('aria-label', paused ? 'Resume animation' : 'Pause animation');
  pauseButton.title = paused ? 'Resume animation' : 'Pause animation';
  pauseButton.querySelector('span').textContent = paused ? 'Resume' : 'Pause';
  pauseButton.querySelector('svg').innerHTML = paused ? '<path d="m8 5 11 7-11 7Z"/>' : '<path d="M8 5v14M16 5v14"/>';
  showToast(paused ? 'Time is holding its breath' : 'The sanctuary is alive again');
}
pauseButton.addEventListener('click', () => setPaused(!paused));

function setClean(value) {
  document.body.classList.toggle('clean', value);
  if (value) showToast('Presentation mode · press H or Esc to restore', 2800);
}
document.getElementById('clean').addEventListener('click', () => setClean(true));
document.getElementById('capture').addEventListener('click', () => {
  pipeline.render(simulationTime);
  canvas.toBlob(blob => {
    if (!blob) { showToast('Unable to capture this frame'); return; }
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cloud-pagoda-${canvas.dataset.lighting || 'blue'}-${Date.now()}.png`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('A small piece of the sanctuary, saved');
  }, 'image/png');
});

window.addEventListener('keydown', event => {
  if (event.target instanceof Element && event.target.matches('input, textarea, select')) return;
  if (event.code === 'KeyH') setClean(!document.body.classList.contains('clean'));
  if (event.code === 'Escape') {
    if (document.body.classList.contains('clean')) setClean(false);
    else if (tour) stopTour();
  }
  if (event.code === 'Space' && !(event.target instanceof Element && event.target.matches('button'))) {
    event.preventDefault(); setPaused(!paused);
  }
  if (event.code === 'KeyC') cinematicButton.click();
  if (event.code === 'KeyT') tourButton.click();
});

function resize() {
  const width = window.innerWidth, height = window.innerHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(preferredPixelRatio() * qualityScale);
  renderer.setSize(width, height);
  pipeline.setSize(width, height);
}
window.addEventListener('resize', resize);

let simulationTime = 0;
let qualityScale = 1;
let fpsEstimate = 60;
let qualityTimer = 0;
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const rawDelta = clock.getDelta();
  const dt = Math.min(rawDelta, .12);
  if (!paused) simulationTime += dt;
  if (rawDelta > 0 && rawDelta < .5) {
    fpsEstimate += (1 / rawDelta - fpsEstimate) * .08;
    qualityTimer += rawDelta;
    if (qualityTimer > 4) {
      qualityTimer = 0;
      if (fpsEstimate < 18 && qualityScale > .7) {
        qualityScale = Math.max(.7, qualityScale - .1);
        resize();
      } else if (fpsEstimate > 38 && qualityScale < 1.25) {
        qualityScale = Math.min(1.25, qualityScale + .1);
        resize();
      }
    }
  }
  updateLighting(dt);
  updateCamera(dt);
  if (!paused) world.update(simulationTime, dt);
  controls.update();
  if (shadowRefresh > 0) {
    renderer.shadowMap.needsUpdate = true;
    shadowRefresh -= dt;
  }
  pipeline.render(simulationTime);
}

world.update(0, 0);
updateLighting(1);
setPreset('blue');
pipeline.render(0);
requestAnimationFrame(() => document.getElementById('loading').classList.add('done'));
animate();

// Small, read-only diagnostics for automated visual verification.
window.pagoda = {
  scene, camera, renderer, controls, world,
  get state() {
    return {
      lighting: canvas.dataset.lighting,
      paused, touring: Boolean(tour), cinematic: controls.autoRotate,
      time: simulationTime, position: camera.position.toArray(), target: controls.target.toArray(),
      drawCalls: pipeline.sceneStats?.calls || 0, triangles: pipeline.sceneStats?.triangles || 0,
      fps: Math.round(fpsEstimate), quality: qualityScale, pixelRatio: renderer.getPixelRatio()
    };
  },
  setPreset, setPaused, startTour, stopTour, flyHome,
  jumpTo(position, target = [0, 5, 0]) {
    stopTour(); controls.autoRotate = false; flight = null; controls.enabled = true;
    camera.position.set(...position); controls.target.set(...target); controls.update(); updateModeButtons();
  }
};
