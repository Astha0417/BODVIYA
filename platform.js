/* Lights, glowing platform and particles */
(function (BV) {

/* ---------- platform, light beam, orbit ring, particles ---------- */
function lights(scene) {
  scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x24104a, 1.4));
  [[0xffffff, 1.6, 1.5, 2.5, 2], [0x53dcff, 2.4, -2, 1, -1.5], [0x9676ff, 2.4, 2, .5, -2]].forEach(([c, i, x, y, z]) => {
    const l = new THREE.DirectionalLight(c, i); l.position.set(x, y, z); scene.add(l);
  });
}
const glowMat = (color, opacity) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
function platform(radius, orbit) {
  const g = new THREE.Group(), spin = [];
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(radius * .9, radius * 1.05, radius * .14, 64), new THREE.MeshStandardMaterial({ color: 0x0b1740, metalness: .8, roughness: .3 }));
  disc.position.y = -radius * .09; g.add(disc);
  [[.35, 0x9ff3ff, 1], [.62, 0x53dcff, .9], [.9, 0x2f8cff, .8], [1.25, 0x9676ff, .55]].forEach(([r, c, o], i) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius * r, radius * (i === 2 ? .024 : .01), 8, 128), glowMat(c, o));
    ring.rotation.x = Math.PI / 2; ring.position.y = i === 3 ? -radius * .14 : 0; g.add(ring);
    const arc = new THREE.Mesh(new THREE.TorusGeometry(radius * (r + .08), radius * .007, 6, 64, Math.PI * .6), glowMat(c, o));
    arc.rotation.x = Math.PI / 2; g.add(arc); spin.push([arc, (i % 2 ? -1 : 1) * (.3 + i * .12), 'z']);
  });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(radius * .6, radius * .75, radius * 2.4, 48, 1, true), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec2 u;void main(){gl_FragColor=vec4(.2,.6,1.,pow(1.-u.y,3.)*.22);}'
  }));
  beam.position.y = radius * 1.2; g.add(beam);
  if (orbit) [[.15, 0x53dcff], [-.22, 0x9676ff]].forEach(([tilt, c], i) => {
    const o = new THREE.Mesh(new THREE.TorusGeometry(orbit.r * (1 + i * .16), .0025, 6, 160), glowMat(c, .7));
    o.position.y = orbit.y + i * .12; o.rotation.set(Math.PI / 2 + tilt, 0, 0); g.add(o); spin.push([o, .25 * (i ? -1 : 1), 'z']);
  });
  const pts = [];
  for (let i = 0; i < 220; i++) { const a = Math.random() * 7, r = radius * (.2 + Math.random() * 1.6); pts.push(Math.cos(a) * r, Math.random() * radius * 3.2, Math.sin(a) * r); }
  const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)),
    new THREE.PointsMaterial({ color: 0x9fe6ff, size: radius * .018, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false }));
  g.add(dust); spin.push([dust, .12, 'y']);
  g.userData.spin = spin;
  return g;
}

Object.assign(BV, { lights, glowMat, platform });
})(window.BV = window.BV || {});
