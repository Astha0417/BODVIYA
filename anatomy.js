import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import gsap from 'gsap';

window.bvStarted = true;
const $ = id => document.getElementById(id);
const stage = $('bxStage'), canvas = $('bxCanvas'), loading = $('bxLoading'), ui = $('bxUi');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const INFO = {
  body: { name: 'Human Body', system: 'All systems', func: 'Organ systems work together to keep you alive, moving and thinking.',
    facts: ['An adult skeleton usually has 206 bones.', 'There are more than 600 skeletal muscles.', 'Skin is the largest organ of the body.'],
    tip: 'Regular activity, a varied diet and enough sleep support every system.' },
  muscles: { name: 'Muscles', system: 'Muscular system', func: 'Skeletal muscles pull on bones to move you and hold your posture.',
    facts: ['Muscles can only pull, so they often work in opposing pairs.', 'The gluteus maximus is usually the largest muscle.'],
    tip: 'Adults are advised to do muscle-strengthening activity on 2 or more days a week.', more: ['gym', 'Open Gym'] },
  skeleton: { name: 'Skeleton', system: 'Skeletal system', func: 'Bones give support, protect organs, store minerals and house marrow that makes blood cells.',
    facts: ['Babies are born with more separate bones than adults; many fuse with growth.', 'The femur (thigh bone) is the longest bone.'],
    tip: 'Calcium, vitamin D and weight-bearing exercise help keep bones strong.', more: ['food', 'Open Food'] },
  brain: { name: 'Brain', system: 'Nervous system', func: 'Controls thought, memory, senses, movement and many automatic body functions.',
    facts: ['It has roughly 86 billion neurons.', 'It is about 2% of body weight but uses about 20% of resting energy.'],
    tip: 'Regular sleep, physical activity and learning new things support brain health.', more: ['yoga', 'Open Yoga'] },
  heart: { name: 'Heart', system: 'Circulatory system', func: 'Pumps blood carrying oxygen and nutrients around the body.',
    facts: ['It beats about 100,000 times a day.', 'It has four chambers: two atria and two ventricles.'],
    tip: 'Aim for at least 150 minutes of moderate activity a week and avoid tobacco.', more: ['move', 'Open Exercise'] },
  lungs: { name: 'Lungs', system: 'Respiratory system', func: 'Bring oxygen into the blood and remove carbon dioxide.',
    facts: ['The right lung has three lobes and the left has two.', 'Gas exchange happens in hundreds of millions of tiny air sacs called alveoli.'],
    tip: 'Do not smoke, and limit exposure to smoke and polluted air.', more: ['yoga', 'Open Yoga'] },
  liver: { name: 'Liver', system: 'Digestive and metabolic system', func: 'Processes nutrients, makes bile and proteins, and breaks down drugs and toxins.',
    facts: ['It is the largest internal organ.', 'It can regrow after part of it is removed.'],
    tip: 'Limit alcohol, keep a healthy weight and do not exceed medicine doses.', more: ['meds', 'Open Medicine guide'] },
  stomach: { name: 'Stomach', system: 'Digestive system', func: 'Mixes food with acid and enzymes and starts protein digestion.',
    facts: ['A mucus layer protects its wall from its own acid.', 'It stretches to hold a meal and shrinks again as it empties.'],
    tip: 'Eat at regular times and notice foods that trigger discomfort.', more: ['food', 'Open Food'] },
  kidneys: { name: 'Kidneys', system: 'Urinary system', func: 'Filter blood, balance water and salts, and make urine.',
    facts: ['Each kidney has about a million tiny filters called nephrons.', 'Together they filter roughly 180 litres of fluid a day.'],
    tip: 'Stay hydrated and get blood pressure and blood sugar checked.', more: ['food', 'Open Food'] },
  intestines: { name: 'Intestines', system: 'Digestive system', func: 'The small intestine absorbs most nutrients; the large intestine absorbs water and forms stool.',
    facts: ['The small intestine is several metres long.', 'Trillions of gut microbes live mainly in the large intestine.'],
    tip: 'Fibre from vegetables, fruit, pulses and whole grains helps digestion.', more: ['food', 'Open Food'] }
};
const COLORS = { brain: 0xe9a0b4, heart: 0xe0485a, lungs: 0xd98fa6, liver: 0x9b4a3c, stomach: 0xe8a06a, kidneys: 0xb25566, intestines: 0xd9937c, muscles: 0xb8444f, skeleton: 0xe8e0cc };

let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
catch (e) { loading.textContent = 'This device or browser cannot show 3D (WebGL). All other sections still work.'; $('bxEnter').hidden = true; throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, .01, 50);
const HOME = new THREE.Vector3(0, .84, 0);
const controls = new OrbitControls(camera, canvas);
canvas.style.touchAction = '';
controls.target.copy(HOME);
controls.enableDamping = true; controls.enablePan = false; controls.enableZoom = false;
controls.minDistance = .35; controls.maxDistance = 5.5;
controls.autoRotate = !calm; controls.autoRotateSpeed = .8;

scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x1a1030, 1.5));
[[0xffffff, 1.8, 1.5, 2.5, 2], [0x53dcff, 2, -2, 1.5, -1.5], [0x9676ff, 2, 2, .5, -2]].forEach(([c, i, x, y, z]) => {
  const l = new THREE.DirectionalLight(c, i); l.position.set(x, y, z); scene.add(l);
});
// platform rings and particles
[[.42, 0x53dcff], [.52, 0x9676ff], [.66, 0x53dcff]].forEach(([r, c], i) => {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, .004, 8, 128), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .8 - i * .2 }));
  m.rotation.x = Math.PI / 2; m.position.y = -.025; scene.add(m);
});
const pts = [];
for (let i = 0; i < 500; i++) pts.push((Math.random() - .5) * 8, Math.random() * 3.5 - .5, (Math.random() - .5) * 8);
const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)),
  new THREE.PointsMaterial({ color: 0x8fd4ff, size: .012, transparent: true, opacity: .7 }));
scene.add(dust);

const skinMaterial = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { strength: { value: 1 } },
  vertexShader: 'varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-p.xyz;gl_Position=projectionMatrix*p;}',
  fragmentShader: 'uniform float strength;varying vec3 n;varying vec3 v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.);vec3 c=mix(vec3(.2,.8,1.),vec3(.55,.4,1.),f);gl_FragColor=vec4(c,(.035+f*.6)*strength);}'
});

const layers = {};                         // layer name -> loaded scene
const organs = {};                         // organ name -> [meshes]
const visible = { skin: true, muscles: false, skeleton: false, organs: true };
const pending = {};
let selected = null, isolated = false, exploring = false;

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
function load(name) {
  if (layers[name]) return Promise.resolve();
  if (pending[name]) return pending[name];
  loading.hidden = false; loading.textContent = `Loading ${name}…`;
  return pending[name] = loader.loadAsync(`models/${name}.glb`, e => {
    if (e.total) loading.textContent = `Loading ${name}… ${Math.min(100, Math.round(e.loaded / e.total * 100))}%`;
  }).then(g => {
    g.scene.traverse(o => {
      if (!o.isMesh) return;
      let key = o; while (key.parent && !INFO[key.name] && key.name !== 'skin') key = key.parent;
      o.userData.key = name === 'organs' ? key.name : name;
      if (name === 'skin') { o.material = skinMaterial; o.renderOrder = 5; return; }
      o.material = new THREE.MeshStandardMaterial({ color: COLORS[o.userData.key] || 0xcccccc, roughness: .55, metalness: .08, side: THREE.DoubleSide });
      if (name === 'organs') (organs[o.userData.key] ||= []).push(o);
    });
    layers[name] = g.scene; scene.add(g.scene); loading.hidden = true; paint();
  }).catch(err => {
    console.error(err); delete pending[name];
    loading.hidden = false; loading.textContent = `Could not load the ${name} model. Tap its layer button to retry.`;
    throw err;
  });
}

function paint() {
  for (const [name, root] of Object.entries(layers)) {
    root.visible = visible[name] && !isolated;
    if (name === 'organs') root.visible = visible.organs;
  }
  skinMaterial.uniforms.strength.value = selected ? .45 : 1;
  for (const name of ['muscles', 'skeleton']) layers[name]?.traverse(o => {
    if (!o.isMesh) return;
    const dim = selected && INFO[selected] && organs[selected];
    o.material.transparent = !!dim; o.material.opacity = dim ? .12 : 1; o.material.depthWrite = !dim; o.material.needsUpdate = true;
  });
  for (const [key, meshes] of Object.entries(organs)) meshes.forEach(m => {
    const on = key === selected, dim = selected && organs[selected] && !on;
    m.visible = !isolated || on;
    m.material.emissive.set(on ? 0x35cfff : COLORS[key]);
    m.material.emissiveIntensity = on ? .55 : .08;
    // lungs stay see-through until picked, so the heart behind them can be seen and tapped
    const alpha = dim ? .22 : (key === 'lungs' && !on && !isolated ? .5 : 1);
    m.material.transparent = alpha < 1; m.material.opacity = alpha; m.material.depthWrite = alpha === 1; m.material.needsUpdate = true;
  });
  document.querySelectorAll('[data-layer]').forEach(b => b.setAttribute('aria-pressed', visible[b.dataset.layer]));
  document.querySelectorAll('[data-organ]').forEach(b => b.classList.toggle('on', b.dataset.organ === selected));
}

// ---- info panel with its own small rotating preview of the chosen organ ----
const preview = $('bxPreview');
const pRenderer = new THREE.WebGLRenderer({ canvas: preview, antialias: true, alpha: true });
const pScene = new THREE.Scene(), pCamera = new THREE.PerspectiveCamera(30, 240 / 170, .01, 10), pGroup = new THREE.Group();
pScene.add(pGroup, new THREE.HemisphereLight(0xffffff, 0x223355, 2));
const pLight = new THREE.DirectionalLight(0x8fe6ff, 2); pLight.position.set(1, 1, 1); pScene.add(pLight);
function showPreview(key) {
  pGroup.clear(); preview.hidden = !organs[key];
  if (!organs[key]) return;
  const inner = new THREE.Group();
  organs[key].forEach(m => {
    m.updateWorldMatrix(true, false);
    const copy = new THREE.Mesh(m.geometry, new THREE.MeshStandardMaterial({ color: COLORS[key], emissive: 0x35cfff, emissiveIntensity: .25, side: THREE.DoubleSide }));
    m.matrixWorld.decompose(copy.position, copy.quaternion, copy.scale); inner.add(copy);
  });
  const box = new THREE.Box3().setFromObject(inner), s = box.getBoundingSphere(new THREE.Sphere());
  inner.position.sub(s.center); pGroup.add(inner);
  pCamera.position.set(0, 0, s.radius * 3.4);
}
function info(key) {
  const d = INFO[key];
  $('bxName').textContent = d.name; $('bxSystem').textContent = d.system; $('bxFunc').textContent = d.func; $('bxTip').textContent = d.tip;
  $('bxFacts').replaceChildren(...d.facts.map(f => Object.assign(document.createElement('li'), { textContent: f })));
  const more = $('bxMore'); more.hidden = !d.more;
  if (d.more) { more.textContent = d.more[1]; more.onclick = () => window.bodviyaGo(d.more[0]); }
  $('bxIsolate').hidden = !organs[key];
  $('bxIsolate').textContent = isolated ? 'Show full body' : 'Isolate organ';
  showPreview(key);
}

// ---- camera ----
function fly(target, distance, theta, phi) {
  controls.autoRotate = false;
  const from = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
  const t = controls.target.clone();
  const p = { r: from.radius, th: from.theta, ph: from.phi, x: t.x, y: t.y, z: t.z };
  let th = theta ?? from.theta;
  th = p.th + Math.atan2(Math.sin(th - p.th), Math.cos(th - p.th));   // shortest way round
  gsap.killTweensOf(fly.state || {}); fly.state = p;
  gsap.to(p, { r: distance ?? from.radius, th, ph: phi ?? from.phi, x: target.x, y: target.y, z: target.z,
    duration: calm ? 0 : .9, ease: 'power2.inOut', onUpdate: () => {
      controls.target.set(p.x, p.y, p.z);
      camera.position.setFromSphericalCoords(p.r, p.ph, p.th).add(controls.target);
    } });
}
const fitDistance = () => 1.06 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * Math.max(1, .62 / camera.aspect);
const VIEWS = { front: 0, back: Math.PI, left: Math.PI / 2, right: -Math.PI / 2 };   // +x is the body's left

function focusOrgan(key) {
  const box = new THREE.Box3(); organs[key].forEach(m => box.expandByObject(m));
  const s = box.getBoundingSphere(new THREE.Sphere());
  const back = key === 'kidneys' ? Math.PI : 0;
  fly(s.center, Math.max(.55, s.radius * (isolated ? 5 : 7.5)) * Math.max(1, .8 / camera.aspect), back, Math.PI / 2);
}
async function select(key) {
  enter();
  if (!organs[key]) await load('organs');
  selected = key; visible.organs = true; visible.muscles = false;
  paint(); info(key); focusOrgan(key);
}
function clearSelection() { selected = null; isolated = false; paint(); info('body'); }

function enter() {
  if (exploring) return;
  exploring = true; document.querySelector('.world-shell').classList.add('exploring'); ui.hidden = false;
  controls.enableZoom = true; controls.autoRotate = false; resize();
  fly(HOME, fitDistance(), 0, Math.PI / 2);
}
function exit() {
  exploring = false; document.querySelector('.world-shell').classList.remove('exploring'); ui.hidden = true;
  reset(); controls.enableZoom = false; controls.autoRotate = !calm; resize();
}
function reset() {
  Object.assign(visible, { skin: true, muscles: false, skeleton: false, organs: true });
  clearSelection(); resize(); fly(HOME, fitDistance(), 0, Math.PI / 2);
}

$('bxEnter').onclick = enter;
$('bxExit').onclick = exit;
$('bxReset').onclick = reset;
$('bxIsolate').onclick = () => { isolated = !isolated; paint(); info(selected); focusOrgan(selected); };
document.querySelectorAll('[data-layer]').forEach(b => b.onclick = async () => {
  const name = b.dataset.layer;
  visible[name] = layers[name] ? !visible[name] : true;
  if (isolated) { isolated = false; selected = null; fly(HOME, fitDistance()); }
  if (name === 'muscles' && visible.muscles) selected = null;
  paint();
  try { await load(name); } catch { visible[name] = false; paint(); return; }
  info(visible[name] && INFO[name] ? name : selected || 'body');
});
document.querySelectorAll('[data-organ]').forEach(b => b.onclick = () => select(b.dataset.organ));
document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => fly(controls.target.clone(), undefined, VIEWS[b.dataset.view], Math.PI / 2));
document.querySelectorAll('[data-zoom]').forEach(b => b.onclick = () => {
  const d = camera.position.distanceTo(controls.target) * +b.dataset.zoom;
  fly(controls.target.clone(), THREE.MathUtils.clamp(d, controls.minDistance, controls.maxDistance));
});

// ---- picking: a click (not a drag) selects what is visibly there ----
const ray = new THREE.Raycaster(), pointer = new THREE.Vector2();
let down = null;
canvas.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; controls.autoRotate = false; if (fly.state) gsap.killTweensOf(fly.state); });
canvas.addEventListener('pointerup', e => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
  const r = canvas.getBoundingClientRect();
  pointer.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
  ray.setFromCamera(pointer, camera);
  const hit = name => layers[name] && visible[name] && !(isolated && name !== 'organs')
    ? ray.intersectObject(layers[name], true).find(h => h.object.visible) : null;
  const muscle = hit('muscles'), bone = hit('skeleton');
  let organ = hit('organs');
  if (organ?.object.userData.key === 'lungs' && !selected)
    organ = ray.intersectObject(layers.organs, true).find(h => h.object.visible && h.object.userData.key !== 'lungs') || organ;
  if (organ && (!muscle || selected)) select(organ.object.userData.key);
  else if (muscle) { enter(); clearSelection(); info('muscles'); }
  else if (bone) { enter(); clearSelection(); info('skeleton'); }
});

function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h;
  // on wide screens keep the body centred between the hero text and the side menu
  if (!exploring && w > 900) camera.setViewOffset(w, h, -w * .06, 0, w, h);
  else if (!exploring) camera.setViewOffset(w, h, 0, -h * .14, w, h);
  else camera.clearViewOffset();
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(canvas);
resize();
camera.position.set(0, HOME.y, fitDistance());
info('body');

renderer.setAnimationLoop(() => {
  if (!canvas.offsetParent) return;          // another section is open
  controls.update();
  if (!calm) { dust.rotation.y += .0004; pGroup.rotation.y += .01; }
  renderer.render(scene, camera);
  if (exploring && !preview.hidden) pRenderer.render(pScene, pCamera);
});

window.bvAnatomy = { layers, organs, camera, controls, state: () => ({ selected, isolated, exploring, visible: { ...visible } }) };
load('skin').then(() => load('organs')).catch(() => {});
