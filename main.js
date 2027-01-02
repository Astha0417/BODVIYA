/* Page switching and animation loop */
(function (BV) {
const { PARTS, renderer, U, views, activate, setSpin, home, exp, layer, mode, loadExplorer, startMini, part, openPart, buildGrid, health } = BV;

/* ---------- follow the page that is open ---------- */
function onView() {
  const id = document.querySelector('.view.on')?.id;
  document.querySelectorAll('.dd[open]').forEach(d => d.open = false);
  if (id === 'health') health();
  if (id === 'parts') buildGrid();
  if (id === 'explore') { setSpin(true); loadExplorer(); startMini(); }
  if (id === 'part' && !BV.info) return openPart('heart');
  if (id === 'home') BV.state.spinning = true;
  activate(id);
}
let last = null;
new MutationObserver(() => { const id = document.querySelector('.view.on')?.id; if (id !== last) { last = id; onView(); } })
  .observe(document.querySelector('main'), { subtree: true, attributes: true, attributeFilter: ['class'] });
document.addEventListener('click', e => {
  document.querySelectorAll('.dd[open]').forEach(d => { if (!d.contains(e.target) || e.target.closest('[data-go]')) d.open = false; });
});

/* ---------- animation ---------- */
const clock = new THREE.Clock();
let turn = 0;
renderer?.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), .05), t = U.time.value += dt;
  const v = BV.state.current;
  if (!v || !renderer.domElement.offsetParent) return;
  const a = v === part && BV.info ? BV.info.anim : 'spin';
  if (BV.state.spinning) v.pivot.rotation.y += dt * (a === 'look' ? 0 : a === 'spin' ? .55 : .3);
  if (a === 'look') v.pivot.rotation.set(Math.sin(t * 1.3) * .18, Math.sin(t * .7) * .75, 0);
  let sx = 1, sy = 1;
  if (a === 'beat') { const p = (t * 1.2) % 1; sx = sy = 1 + .09 * Math.exp(-((p - .1) ** 2) / .002) + .055 * Math.exp(-((p - .32) ** 2) / .002); }
  if (a === 'breathe') { const b = (1 - Math.cos(t * 1.6)) / 2; sx = 1 + .075 * b; sy = 1 + .035 * b; }
  v.pivot.scale.set(sx, sy, sx);
  v.scene.traverse(o => o.userData.spin?.forEach(([m, s, axis]) => m.rotation[axis] += s * dt));
  if (v === exp) exp.tick(dt);
  BV.state.controls.update();
  renderer.render(v.scene, v.camera);
});

last = document.querySelector('.view.on')?.id;
onView();
window.bv = { views, layer, PARTS, openPart, state: () => ({ view: BV.state.current?.name, mode, part: BV.info?.key, rot: BV.state.current?.pivot.rotation.y }) };

Object.assign(BV, { onView, last, clock, turn });
})(window.BV = window.BV || {});
