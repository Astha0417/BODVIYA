/* Body Parts grid and single part viewer */
(function (BV) {
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || '', textContent: text || '' });
const { PARTS, model, fill, lights, platform, makeView, resetView, busy, setSpin } = BV;

/* ----- one body part ----- */
const part = makeView('part', 0, 1, 0);
const partPlatform = new THREE.Group(); part.scene.add(partPlatform);
let wanted = null;
function openPart(key) {
  const info = BV.info = PARTS.find(p => p.key === key); wanted = key;
  $('pName').textContent = info.name; $('pTag').textContent = info.tag; $('pFunc').textContent = info.func;
  $('pFact').textContent = info.fact; $('pTip').textContent = info.tip; $('pAnim').textContent = info.note;
  $('pMore').onclick = () => window.bodviyaGo(info.more);
  part.pivot.clear(); partPlatform.clear(); setSpin(true);
  window.bodviyaGo('part');
  busy('part', model(`p_${key}.glb`)).then(ms => {
    if (wanted !== key) return;
    const r = fill(part.pivot, ms, info.anim);
    const p = platform(r * .85); p.position.y = -r * 1.25; partPlatform.add(p);
    part.fit = r * 1.45; if (BV.state.current === part) resetView();
  }).catch(() => {});
}

/* cards with a real rendered thumbnail of every part */
function buildGrid() {
  const grid = $('partGrid'); if (grid.childElementCount) return;
  let thumb = null;
  try { thumb = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); thumb.setSize(260, 260); } catch { }
  const jobs = PARTS.map(p => {
    const b = el('button', 'part-card'); b.type = 'button'; b.dataset.part = p.key;
    const img = el('img'); img.alt = p.name; img.src = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
    b.append(img, el('b', '', p.name), el('small', '', 'Open 3D model →'));
    b.onclick = () => openPart(p.key); grid.append(b);
    return [p, img];
  });
  if (!thumb) return;
  (async () => {
    for (const [p, img] of jobs) {
      try {
        const ms = await model(`p_${p.key}.glb`), scene = new THREE.Scene(), g = new THREE.Group(), cam = new THREE.PerspectiveCamera(30, 1, .01, 10);
        lights(scene); scene.add(g);
        const r = fill(g, ms, 'spin'); g.rotation.y = -.35; cam.position.z = r * 3.5;
        thumb.render(scene, cam); img.src = thumb.domElement.toDataURL();
      } catch (e) { console.error(e); }
    }
    thumb.dispose(); thumb.forceContextLoss();
  })();
}

Object.assign(BV, { part, partPlatform, wanted, openPart, buildGrid });
})(window.BV = window.BV || {});
