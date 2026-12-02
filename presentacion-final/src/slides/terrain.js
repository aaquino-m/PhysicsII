// Relieve 3D del entorno del embalse (DEM Terrarium [24]) con capas OSM [23] y fallas GEM [15]
import { makeStage, THREE, webglOK } from '../lib/stage.js';
import DEM from '../data/dem.js';
import GEO from '../data/geo.js';
import { P, SITE } from '../lib/geo.js';
export default function terrain() {
  let st;
  return {
    init(slide) {
      const el = slide.querySelector('[data-scene=terrain]'); if (!webglOK()) { el.innerHTML = '<div class="fallback">WebGL no disponible.</div>'; return; }
      const B = DEM.bounds, W = DEM.w, H = DEM.h, Z = DEM.z;
      const c0 = P(B.w, B.n), c1 = P(B.e, B.s); const cx = (c0[0] + c1[0]) / 2, cz = (c0[1] + c1[1]) / 2; const sx = c1[0] - c0[0], sz = c1[1] - c0[1];
      let EX = 3; const hs = 1 / 1000;
      const zAt = (lon, lat) => { const fi = (lon - B.w) / (B.e - B.w) * (W - 1), fj = (B.n - lat) / (B.n - B.s) * (H - 1); if (fi < 0 || fj < 0 || fi > W - 1 || fj > H - 1) return null; const i = Math.floor(fi), j = Math.floor(fj), u = fi - i, v = fj - j, i1 = Math.min(W - 1, i + 1), j1 = Math.min(H - 1, j + 1); const z = Z[j * W + i] * (1 - u) * (1 - v) + Z[j * W + i1] * u * (1 - v) + Z[j1 * W + i] * (1 - u) * v + Z[j1 * W + i1] * u * v; return z; };
      const toV = (lon, lat, lift = 0.05) => { const [x, z] = P(lon, lat), h = zAt(lon, lat); return h == null ? null : new THREE.Vector3(x - cx, h * hs * EX + lift, z - cz); };
      st = makeStage(el, { cam: [-6, 26, 38], target: [-2, 0, 2], fov: 38, bg: 0x07080c, fog: [70, 160] }); st.lights(1);
      const geo = new THREE.PlaneGeometry(sx, sz, W - 1, H - 1); geo.rotateX(-Math.PI / 2);
      const pos = geo.attributes.position, col = new Float32Array(pos.count * 3);
      const ramp = [[0, [0.16, 0.33, 0.2]], [150, [0.27, 0.42, 0.22]], [400, [0.55, 0.52, 0.3]], [700, [0.5, 0.38, 0.27]], [1000, [0.75, 0.72, 0.68]]];
      const colorAt = h => { for (let k = 1; k < ramp.length; k++) if (h <= ramp[k][0]) { const t = (h - ramp[k - 1][0]) / (ramp[k][0] - ramp[k - 1][0]); return ramp[k - 1][1].map((c, i) => c + (ramp[k][1][i] - c) * t); } return ramp[ramp.length - 1][1]; };
      for (let k = 0; k < pos.count; k++) { const h = Z[k]; pos.setY(k, h * hs * EX); const c = colorAt(h); col.set(c, k * 3); }
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
      const land = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: false })); land.receiveShadow = true; st.scene.add(land);
      // Embalse (polígono OSM a la cota 47 m)
      const ring = GEO.embalse[0].map(c => P(c[0], c[1])); const shape = new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x - cx, -(z - cz))));
      const wg = new THREE.ShapeGeometry(shape); wg.rotateX(-Math.PI / 2); const water = new THREE.Mesh(wg, new THREE.MeshStandardMaterial({ color: 0x2a86c8, roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.95 })); st.scene.add(water);
      const setWater = () => water.position.y = 47 * hs * EX + 0.03; setWater();
      const layers = { lempa: new THREE.Group(), roads: new THREE.Group(), power: new THREE.Group(), faults: new THREE.Group(), towns: new THREE.Group() };
      Object.values(layers).forEach(g => st.scene.add(g));
      const lineMats = { lempa: new THREE.LineBasicMaterial({ color: 0x3eb8ed }), roads: new THREE.LineBasicMaterial({ color: 0xd9c48a, transparent: true, opacity: 0.7 }), power: new THREE.LineDashedMaterial({ color: 0xf5c542, dashSize: 0.4, gapSize: 0.25 }), faults: new THREE.LineBasicMaterial({ color: 0xf53b3a }) };
      const drape = (pts, layer, lift = 0.06) => { const v = []; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; for (let k = 0; k < 4; k++) { const t = k / 4; const p = toV(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, lift); if (p) v.push(p); else if (v.length > 1) { add(v.splice(0)); } } } const pl = toV(...pts[pts.length - 1], lift); if (pl) v.push(pl); if (v.length > 1) add(v); function add(vs) { const g = new THREE.BufferGeometry().setFromPoints(vs); const l = new THREE.Line(g, lineMats[layer]); if (layer === 'power') l.computeLineDistances(); l.userData.src = vs; layers[layer].add(l); } };
      const build = () => { Object.entries(layers).forEach(([k, g]) => { if (k !== 'towns') g.clear(); });
        GEO.lempa.forEach(l => drape(l, 'lempa', 0.08)); GEO.roads.filter(r => ['trunk', 'primary', 'secondary'].includes(r.cls)).forEach(r => drape(r.pts, 'roads'));
        GEO.power.forEach(r => drape(r.pts, 'power', 0.25)); GEO.faults.forEach(f => drape(f.pts, 'faults', 0.12)); };
      build();
      const labs = [];
      const L = (txt, lon, lat, cls = 'town', lift = 0.6) => { const p = toV(lon, lat, lift); if (!p) return; const o = st.label(txt, p.toArray(), cls); o.userData.ll = [lon, lat, lift]; labs.push(o); return o; };
      ['Estanzuelas', 'Nueva Granada', 'Berlín', 'Mercedes Umaña', 'Alegría', 'Santiago de María', 'Jucuapa', 'San Ildefonso', 'El Triunfo', 'San Vicente'].forEach(n => { const p = GEO.places.find(x => x.name === n); if (p) { const o = L(n, p.c[0], p.c[1]); o && layers.towns.add(o); } });
      L('Presa 15 de Septiembre', SITE.presa.lon, SITE.presa.lat, '', 1.2); L('Embalse 15 de Septiembre · 47 msnm', SITE.embalse.lon, SITE.embalse.lat + 0.01, '', 0.8);
      const sub = GEO.subs.find(x => x.kind === 'substation' && x.name === '15 de Septiembre'); L('Subestación', sub.c[0] - 0.012, sub.c[1] - 0.008, 'town', 0.9);
      L('Falla de Berlín (GEM)', -88.53, 13.565, 'warn', 1.2);
      const zp = toV(SITE.zona.lon, SITE.zona.lat, 0); const zone = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 2.2, 48, 1, true), new THREE.MeshBasicMaterial({ color: 0xa78cff, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })); zone.position.copy(zp).y += 0.6; st.scene.add(zone);
      const zl = L('Zona de estudio propuesta · no aprobada', SITE.zona.lon, SITE.zona.lat - 0.03, '', 2.0); zl.element.style.borderColor = '#a78cff'; zl.element.style.color = '#d9ccff';
      const relabel = () => labs.forEach(o => { const [lo, la, li] = o.userData.ll; const p = toV(lo, la, li); p && o.position.copy(p); });
      const tb = el.querySelector('.toolbar');
      tb.querySelectorAll('[data-layer]').forEach(b => b.onclick = () => { b.classList.toggle('on'); layers[b.dataset.layer].visible = b.classList.contains('on'); if (b.dataset.layer === 'towns') layers.towns.children.forEach(o => o.element.style.display = b.classList.contains('on') ? '' : 'none'); });
      tb.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { EX = +b.dataset.ex; tb.querySelectorAll('[data-ex]').forEach(x => x.classList.toggle('on', x === b)); for (let k = 0; k < pos.count; k++) pos.setY(k, Z[k] * hs * EX); pos.needsUpdate = true; geo.computeVertexNormals(); setWater(); build(); relabel(); zone.position.copy(toV(SITE.zona.lon, SITE.zona.lat, 0)).y += 0.6; });
      tb.querySelector('[data-a=home]').onclick = () => st.home();
      tb.querySelector('[data-a=top]').onclick = () => st.flyTo([-2, 62, 0.1], [-2, 0, 0]);
      tb.querySelector('[data-a=site]').onclick = () => { const p = toV(SITE.zona.lon, SITE.zona.lat); st.flyTo([p.x + 9, 11, p.z + 13], [p.x, 0.5, p.z]); };
      st.controls.autoRotate = false;
    },
    enter() { st && st.start(); }, leave() { st && st.stop(); }
  };
}
