/* 3D renderer, model loading and materials */
(function (BV) {
const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || '', textContent: text || '' });
const { COLOR } = BV;

/* ---------- renderer ---------- */
let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
catch (e) { document.querySelectorAll('[data-stage]').forEach(s => s.append(el('div', 'loading3d', 'This browser cannot show 3D (WebGL). Other sections still work.'))); }
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const cache = {};

/* models are shipped as small scripts so the site also works when index.html is opened straight from disk */
function modelBytes(name) {
  return new Promise((resolve, reject) => {
    const tag = document.createElement('script');
    tag.src = 'models/' + name + '.model.js';
    tag.onload = () => {
      const bin = atob(window.BV_MODELS[name]), bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      delete window.BV_MODELS[name]; tag.remove(); resolve(bytes.buffer);
    };
    tag.onerror = () => { tag.remove(); reject(new Error('missing models/' + name + '.model.js')); };
    document.head.append(tag);
  });
}

/* load a model and bake node transforms, so all positions are plain metres */
function model(file) {
  return cache[file] ||= modelBytes(file.replace('.glb', '')).then(b => loader.parseAsync(b, '')).then(g => {
    g.scene.updateMatrixWorld(true);
    const out = [];
    g.scene.traverse(o => {
      if (!o.isMesh) return;
      let n = o; while (n.parent && n.parent !== g.scene) n = n.parent;
      const geo = new THREE.BufferGeometry();
      for (const a of ['position', 'normal']) {
        const src = o.geometry.getAttribute(a); if (!src) continue;
        const arr = new Float32Array(src.count * 3);
        for (let i = 0; i < src.count; i++) arr.set([src.getX(i), src.getY(i), src.getZ(i)], i * 3);
        geo.setAttribute(a, new THREE.BufferAttribute(arr, 3));
      }
      geo.setIndex(o.geometry.index);
      geo.applyMatrix4(o.matrixWorld);
      geo.computeBoundingSphere();
      out.push({ name: n.name || o.name, geo });
    });
    return out;
  }).catch(e => { delete cache[file]; throw e; });
}

const U = { time: { value: 0 } };
function solid(color, opts = {}) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: .42, metalness: .15, emissive: color, emissiveIntensity: .12, side: THREE.DoubleSide });
  const wave = { value: 0 }, move = { value: 0 }, mid = { value: new THREE.Vector3() };
  m.userData = { wave, move, mid };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uTime: U.time, uWave: wave, uMove: move, uMid: mid });
    s.vertexShader = 'uniform float uTime,uMove;varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n vP=position; transformed+=normal*uMove*sin(uTime*4.0-position.y*90.0);');
    s.fragmentShader = 'uniform float uTime,uWave;varying vec3 vP;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>',
      '#include <emissivemap_fragment>\n totalEmissiveRadiance+=vec3(.25,.85,1.0)*uWave*pow(max(0.0,sin(vP.y*55.0+vP.x*30.0-uTime*3.5)),14.0);');
  };
  Object.assign(m, opts);
  return m;
}
const holo = strength => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { k: { value: strength }, t: U.time },
  vertexShader: 'varying vec3 n,v,w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 p=viewMatrix*q;n=normalize(normalMatrix*normal);v=-p.xyz;gl_Position=projectionMatrix*p;}',
  fragmentShader: 'uniform float k,t;varying vec3 n,v,w;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),1.8);float line=pow(abs(sin(w.y*110.)),30.)*.22;float scan=pow(max(0.,sin(w.y*3.-t*1.6)),40.)*.5;vec3 c=mix(vec3(.15,.75,1.),vec3(.55,.35,1.),f*.7);gl_FragColor=vec4(c,(.04+f*.75+line+scan)*k);}'
});

/* centre the meshes in a group and return their radius */
function fill(group, meshes, anim, wave = 0) {
  group.clear();
  const inner = new THREE.Group(), box = new THREE.Box3();
  meshes.forEach(m => {
    const mat = solid(COLOR[m.name] ?? 0xcccccc);
    mat.userData.wave.value = anim === 'wave' ? Math.max(wave, .55) : anim === 'peristalsis' ? .6 : wave;
    mat.userData.move.value = anim === 'churn' ? .0035 : anim === 'peristalsis' ? .0025 : 0;
    const mesh = new THREE.Mesh(m.geo, mat); inner.add(mesh); box.expandByObject(mesh);
  });
  const s = box.getBoundingSphere(new THREE.Sphere());
  inner.position.copy(s.center).negate(); group.add(inner);
  return s.radius;
}

Object.assign(BV, { renderer, loader, cache, modelBytes, model, U, solid, holo, fill });
})(window.BV = window.BV || {});
