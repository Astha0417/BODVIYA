/* Home page: rotating hologram body */
(function (BV) {
const { model, holo, platform, makeView, busy } = BV;

/* ----- home: hologram body that keeps turning ----- */
const home = makeView('home', 1.0, 3.9, .82);
home.fit = 1.06;
home.scene.add(platform(.62, { r: .72, y: 1.12 }));
busy('home', model('b_skin.glb').then(ms => {
  ms.forEach(m => {
    home.pivot.add(new THREE.Mesh(m.geo, holo(1.15)));
    const all = m.geo.getAttribute('position'), pick = [];
    for (let i = 0; i < all.count; i += 14) pick.push(all.getX(i), all.getY(i), all.getZ(i));
    const nodes = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pick, 3));
    home.pivot.add(new THREE.Points(nodes, new THREE.PointsMaterial({ color: 0x8feaff, size: .006, transparent: true, opacity: .75, blending: THREE.AdditiveBlending, depthWrite: false })));
  });
})).catch(() => {});

Object.assign(BV, { home });
})(window.BV = window.BV || {});
