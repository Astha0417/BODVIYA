/* Body Explorer: layers and views */
(function (BV) {
const $ = id => document.getElementById(id);
const { COLOR, renderer, model, solid, holo, fill, lights, platform, makeView, resetView, busy, setSpin } = BV;

/* ----- explorer ----- */
const exp = makeView('explore', .95, 3.6, .82);
exp.fit = .98;
exp.scene.add(platform(.62, { r: .7, y: .55 }));
const layer = {};
let mode = 'skin';
const planeA = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), planeB = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0);
const localA = planeA.clone(), localB = planeB.clone();
if (renderer) renderer.localClippingEnabled = true;
function addLayer(name, file, make) {
  return model(file).then(ms => {
    const g = new THREE.Group();
    ms.forEach(m => { const mesh = new THREE.Mesh(m.geo, make(m.name)); mesh.userData.key = m.name; g.add(mesh); });
    exp.pivot.add(g); layer[name] = g;
  });
}
let explorerReady;
function loadExplorer() {
  return explorerReady ||= busy('explore', Promise.all([
    addLayer('glass', 'b_skin.glb', () => holo(.8)),
    addLayer('organs', 'b_organs.glb', n => solid(n === 'liver' ? COLOR.liverOrgan : COLOR[n])),
    addLayer('vessels', 'b_vessels.glb', n => solid(COLOR[n])),
    addLayer('muscles', 'b_muscles.glb', () => solid(COLOR.muscles)),
    addLayer('skeleton', 'b_skeleton.glb', () => solid(COLOR.skeleton))
  ]).then(paint)).catch(() => { explorerReady = null; });
}
function paint() {
  const show = { skin: ['glass', 'muscles', 'skeleton', 'organs', 'vessels'], muscles: ['muscles'], skeleton: ['skeleton'], organs: ['glass', 'organs', 'vessels'] }[mode];
  for (const [name, g] of Object.entries(layer)) g.visible = show.includes(name);
  layer.glass?.children.forEach(m => m.material.uniforms.k.value = mode === 'organs' ? .4 : .8);
  // "Skin" view is a see-through cutaway: muscles on one half of the body, bones and organs on the other
  const cut = (name, plane) => layer[name]?.children.forEach(m => { m.material.clippingPlanes = mode === 'skin' ? [plane] : null; m.material.needsUpdate = true; });
  cut('muscles', localA); cut('skeleton', localB); cut('organs', localB);
  document.querySelectorAll('[data-layer]').forEach(b => b.classList.toggle('on', b.dataset.layer === mode));
}
document.querySelectorAll('[data-layer]').forEach(b => b.onclick = () => { mode = b.dataset.layer; paint(); loadExplorer(); });
const ANGLE = { front: 0, back: Math.PI, left: -Math.PI / 2, right: Math.PI / 2 };
document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => {
  setSpin(false); resetView(); exp.pivot.rotation.y = ANGLE[b.dataset.view];
  document.querySelectorAll('[data-view]').forEach(x => x.classList.toggle('on', x === b));
});
$('spin').onclick = () => setSpin(!BV.state.spinning);
$('reset').onclick = () => { mode = 'skin'; setSpin(true); paint(); resetView(); };
$('fs').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.querySelector('#explore .scene').requestFullscreen?.();

/* small glowing brain in the explorer panel */
const mini = document.querySelector('[data-mini]');
let miniR, miniS, miniC, miniG;
function startMini() {
  if (miniR || !renderer) return;
  try { miniR = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return; }
  mini.append(miniR.domElement); miniS = new THREE.Scene(); miniC = new THREE.PerspectiveCamera(30, 240 / 150, .01, 10); miniG = new THREE.Group();
  lights(miniS); miniS.add(miniG);
  model('p_brain.glb').then(ms => fill(miniG, ms, 'wave', .5)).then(r => { miniC.position.z = r * 3.5; });
}


/* the cutaway turns with the body, and the small brain spins in the panel */
exp.tick = dt => {
  localA.copy(planeA).applyMatrix4(exp.pivot.matrixWorld);
  localB.copy(planeB).applyMatrix4(exp.pivot.matrixWorld);
  if (miniR) { miniG.rotation.y += dt * .8; miniR.setSize(mini.clientWidth, mini.clientHeight, false); miniC.aspect = mini.clientWidth / mini.clientHeight || 1; miniC.updateProjectionMatrix(); miniR.render(miniS, miniC); }
};

Object.assign(BV, { exp, layer, mode, planeA, localA, addLayer, explorerReady, loadExplorer, paint, ANGLE, mini, miniR, startMini, planeB, localB });
})(window.BV = window.BV || {});
