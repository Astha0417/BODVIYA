/* One camera view per page; rotation and resizing */
(function (BV) {
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || '', textContent: text || '' });
const { renderer, model, lights } = BV;
BV.state = { current: null, spinning: true, controls: null };

/* ---------- views ---------- */
const views = {};
function makeView(name, camY, camZ, targetY) {
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(34, 1, .01, 60), root = new THREE.Group(), pivot = new THREE.Group();
  lights(scene); scene.add(root); root.add(pivot);
  return views[name] = { name, scene, camera, root, pivot, target: new THREE.Vector3(0, targetY, 0), home: new THREE.Vector3(0, camY, camZ), fit: null, extra: [] };
}
const stageOf = name => document.querySelector(`[data-stage="${name}"]`);

function activate(name) {
  BV.state.current = views[name] || null;
  if (!BV.state.current || !renderer) return;
  stageOf(name).append(renderer.domElement);
  BV.state.controls?.dispose();
  BV.state.controls = new OrbitControls(BV.state.current.camera, renderer.domElement);
  BV.state.controls.enablePan = false; BV.state.controls.enableDamping = true;
  BV.state.controls.enableZoom = name !== 'home';          // the wheel must keep scrolling the home page
  renderer.domElement.style.touchAction = name === 'home' ? 'pan-y' : 'none';
  resetView();
}
function resetView() {
  const v = BV.state.current; if (!v) return;
  resize();
  const need = v.fit ? v.fit / Math.tan(THREE.MathUtils.degToRad(v.camera.fov / 2)) * Math.max(1, .9 / v.camera.aspect) : v.home.z;
  BV.state.controls.target.copy(v.target);
  v.camera.position.set(0, v.home.y, need);
  BV.state.controls.minDistance = need * .3; BV.state.controls.maxDistance = need * 1.8;
  v.pivot.rotation.set(0, 0, 0); BV.state.controls.update();
}
function resize() {
  if (!BV.state.current || !renderer) return;
  const s = stageOf(BV.state.current.name), w = s.clientWidth, h = s.clientHeight;
  if (!w || !h) return;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setSize(w, h, false);
  BV.state.current.camera.aspect = w / h;
  const panel = s.parentElement.querySelector('.panel');
  if (panel && innerWidth > 900) BV.state.current.camera.setViewOffset(w, h, w * (BV.state.current.name === 'part' ? .14 : .06), 0, w, h);
  else BV.state.current.camera.clearViewOffset();
  BV.state.current.camera.updateProjectionMatrix();
}
addEventListener('resize', resize);

function busy(stage, promise) {
  const s = stageOf(stage); s.querySelector('.loading3d')?.remove();
  const tag = el('div', 'loading3d', 'Loading 3D…'); s.append(tag);
  return promise.then(r => { tag.remove(); return r; }, e => { console.error(e); tag.textContent = '3D model could not load. Check that the models folder is there, then refresh.'; throw e; });
}

function setSpin(on) { BV.state.spinning = on; $('spin').setAttribute('aria-pressed', !on); }

Object.assign(BV, { views, makeView, stageOf, activate, resetView, resize, busy, setSpin });
})(window.BV = window.BV || {});
