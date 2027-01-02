/* Nutrition Galaxy */
(function (BV) {
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || '', textContent: text || '' });
const { solid, glowMat, platform, makeView } = BV;

/* ----- nutrition galaxy ----- */
const nut = makeView('nutrition', .15, 3.4, 0);
nut.fit = .95;
const np = platform(.75); np.position.y = -.82; nut.scene.add(np);
[[.2, 0x9676ff], [-.35, 0x53dcff]].forEach(([tilt, c]) => { const r = new THREE.Mesh(new THREE.TorusGeometry(1.05, .006, 6, 160), glowMat(c, .7)); r.rotation.set(Math.PI / 2 + tilt, tilt, 0); nut.scene.add(r); });
const FRUITS = {
  Apple: ['C, K (small amounts)', 'Pectin in the skin and flesh', 'Potassium', 'About 85%', 'Apple ki fibre digestion aur heart health ko support karti hai.'],
  Orange: ['C (excellent)', 'Mostly in the pulp', 'Potassium', 'About 87%', 'Orange ka vitamin C plant foods se iron absorb karne mein madad karta hai.'],
  Tomato: ['A, C, K', 'A little', 'Potassium', 'About 94%', 'Tomato mein lycopene naam ka antioxidant hota hai.']
};
function fruitMesh(kind) {
  const g = new THREE.Group(), c = document.createElement('canvas'); c.width = c.height = 512;
  const x = c.getContext('2d'), grad = x.createLinearGradient(0, 0, 0, 512);
  const cols = { Apple: ['#b3122c', '#e02a35', '#e8a13a'], Orange: ['#ff8a00', '#ffa31a', '#f07800'], Tomato: ['#d3261a', '#ee3b26', '#b81d14'] }[kind];
  cols.forEach((col, i) => grad.addColorStop(i / 2, col)); x.fillStyle = grad; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(255,230,160,${Math.random() * .35})`; x.beginPath(); x.arc(Math.random() * 512, Math.random() * 512, Math.random() * 1.8, 0, 7); x.fill(); }
  if (kind === 'Apple') for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(255,${120 + Math.random() * 90},60,.16)`; x.fillRect(Math.random() * 512, Math.random() * 400, 2 + Math.random() * 3, 30 + Math.random() * 90); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const profile = kind === 'Apple'
    ? [[0, -.43], [.12, -.5], [.3, -.47], [.47, -.28], [.55, 0], [.54, .24], [.42, .43], [.24, .48], [.08, .41], [0, .36]]
    : kind === 'Tomato' ? [[0, -.42], [.3, -.42], [.52, -.22], [.58, .02], [.5, .27], [.3, .4], [.1, .39], [0, .36]]
    : Array.from({ length: 17 }, (_, i) => { const a = -Math.PI / 2 + i / 16 * Math.PI; return [Math.max(0, Math.cos(a) * .52), Math.sin(a) * .5]; });
  const curve = new THREE.SplineCurve(profile.map(p => new THREE.Vector2(...p)));
  g.add(new THREE.Mesh(new THREE.LatheGeometry(curve.getPoints(60).map(p => new THREE.Vector2(Math.max(0, p.x), p.y)), 72),
    new THREE.MeshPhysicalMaterial({ map: tex, roughness: kind === 'Orange' ? .55 : .22, clearcoat: 1, clearcoatRoughness: .2, side: THREE.DoubleSide })));
  const stem = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, .36, 0), new THREE.Vector3(0, .56, 0), new THREE.Vector3(.12, .68, 0)), 12, .025, 8), solid(kind === 'Tomato' ? 0x3f7d2c : 0x6b4423));
  g.add(stem);
  const shape = new THREE.Shape(); shape.moveTo(0, 0); shape.quadraticCurveTo(.16, .17, .38, 0); shape.quadraticCurveTo(.16, -.15, 0, 0);
  const leaf = new THREE.Mesh(new THREE.ShapeGeometry(shape), solid(0x4fae3a)); leaf.position.set(.04, .53, 0); leaf.rotation.set(-.5, 0, .35); g.add(leaf);
  return g;
}
function pickFruit(name) {
  nut.pivot.clear(); nut.pivot.add(fruitMesh(name));
  ['nv', 'nf', 'nm', 'nw', 'nfact'].forEach((id, i) => $(id).textContent = FRUITS[name][i]);
  [...$('fruitPick').children].forEach(b => b.classList.toggle('on', b.textContent === name));
}
Object.keys(FRUITS).forEach(n => { const b = el('button', 'chip', n); b.type = 'button'; b.onclick = () => pickFruit(n); $('fruitPick').append(b); });
pickFruit('Apple');

Object.assign(BV, { nut, np, FRUITS, fruitMesh, pickFruit });
})(window.BV = window.BV || {});
