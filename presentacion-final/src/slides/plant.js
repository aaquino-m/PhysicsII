// Planta conceptual PWR (un bloque). Modelo ilustrativo, sin dimensiones reales.
import { makeStage, THREE, mat, flowParticles, webglOK } from '../lib/stage.js';
const T = (c, l) => `<span class="tag ${c}">${l}</span>`;
const INFO = {
  reactor: ['Vasija del reactor', 'Contiene el núcleo de UO₂ enriquecido. La fisión del U-235 calienta el agua del circuito primario, que se mantiene líquida por la alta presión.', [['Potencia térmica', '85.71 MW ' + T('calc', 'calculado')], ['Fisiones', '2.68 × 10¹⁸ s⁻¹ ' + T('calc', 'calculado')], ['U-235 fisionado', '≈ 90 g/día ' + T('calc', 'calculado')], ['Diseño específico', T('pend', 'pendiente')]]],
  sg: ['Generador de vapor', 'Intercambiador de calor: el agua primaria (radiactiva) cede calor al agua secundaria sin mezclarse. Aquí ocurre el proceso 2→3 del ciclo Rankine (adición de calor a presión constante).', [['Fuente caliente adoptada', '285 °C ' + T('sup', 'supuesto')], ['Proceso', 'Isobárico (2→3)']]],
  pzr: ['Presurizador', 'Mantiene la presión del circuito primario para que el agua no hierva dentro del reactor.', [['Función', 'Control de presión']]],
  rcp: ['Bomba del refrigerante primario', 'Hace circular el agua primaria entre la vasija y el generador de vapor.', []],
  cont: ['Edificio de contención', 'Barrera de concreto y acero que confina el sistema primario. Su diseño sísmico requiere un estudio específico del sitio.', [['Diseño sísmico', T('pend', 'PSHA pendiente')]]],
  turb: ['Turbina de vapor', 'Expansión 3→4: la entalpía del vapor se convierte en trabajo de eje.', [['Eficiencia global adoptada', '35 % ' + T('sup', 'supuesto')], ['Límite de Carnot', '43.9 % ' + T('calc', 'calculado')]]],
  gen: ['Generador eléctrico', 'Convierte el giro del eje en energía eléctrica por inducción electromagnética (ley de Faraday).', [['Potencia por unidad', '7.5 MW ' + T('prop', 'propuesta')], ['Unidades', '4 (5 con criterio N-1 2026) ' + T('prop', 'propuesta')]]],
  cond: ['Condensador', 'Proceso 4→1: el vapor de escape se condensa a presión constante cediendo calor al agua de enfriamiento externa.', [['Calor rechazado', '55.71 MW ' + T('calc', 'calculado')], ['Temperatura de condensación', '40 °C ' + T('sup', 'supuesto')]]],
  fwp: ['Bomba de alimentación', 'Proceso 1→2: eleva la presión del condensado (líquido) antes de regresar al generador de vapor.', [['Proceso', 'Isentrópico ideal (1→2)']]],
  tower: ['Torre evaporativa', 'Rechaza al aire el calor del condensador. El agua se enfría por evaporación hacia la temperatura de bulbo húmedo.', [['Bulbo húmedo de diseño', '28.7 °C ' + T('calc', 'calculado')], ['Agua fría de salida', '32.7 °C ' + T('calc', 'calculado')], ['Reposición', '≈ 0.03 m³/s ' + T('calc', 'calculado')]]],
  intake: ['Toma de agua del embalse', 'Bombea agua de reposición desde el Embalse 15 de Septiembre hacia la torre.', [['Caudal de diseño del embalse', '50 m³/s ' + T('sup', 'supuesto')], ['Ubicación', T('pend', 'pendiente')]]],
  tx: ['Transformador elevador', 'Eleva la tensión del generador para transmitir la energía con menores pérdidas.', [['Tensión', T('pend', 'pendiente')]]],
  sub: ['Subestación y línea', 'Conexión con la red. Existe la subestación de la central hidroeléctrica 15 de Septiembre junto a la presa (OSM [23]).', [['Punto de conexión', T('pend', 'estudio de red pendiente')]]]
};
export default function plant() {
  let st, built = false;
  return {
    init(slide) {
      const el = slide.querySelector('[data-scene=plant]'); if (!webglOK()) { el.innerHTML = '<div class="fallback">WebGL no disponible en este equipo.</div>'; return; }
      st = makeStage(el, { cam: [8, 24, 38], target: [-1, 1, -1], fov: 38 }); st.lights();
      const S = st.scene, G = new THREE.Group(); S.add(G);
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 50), mat(0x1d2a22, { roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; G.add(ground);
      const pad = new THREE.Mesh(new THREE.BoxGeometry(46, 0.12, 26), mat(0x2a2e35, { roughness: 0.95 })); pad.position.set(1, 0.06, -1); pad.receiveShadow = true; G.add(pad);
      const water = new THREE.Mesh(new THREE.PlaneGeometry(14, 50), new THREE.MeshStandardMaterial({ color: 0x1f5f8b, roughness: 0.2, metalness: 0.3, transparent: true, opacity: 0.92 })); water.rotation.x = -Math.PI / 2; water.position.set(-33, 0.03, 0); G.add(water);
      const pick = {}; const add = (m, key, x, y, z) => { m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; G.add(m); if (key) { m.userData.key = key; (pick[key] = pick[key] || []).push(m); } return m; };
      // Contención con corte
      const contMat = mat(0xc9ccd2, { roughness: 0.8, transparent: true, opacity: 1, side: THREE.DoubleSide });
      const cont = new THREE.Group(); const cyl = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 6.5, 48, 1, true), contMat); cyl.position.y = 3.25;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(4.2, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), contMat); dome.position.y = 6.5; cont.add(cyl, dome); cont.position.set(-9, 0, 0); G.add(cont); cyl.userData.key = dome.userData.key = 'cont'; pick.cont = [cyl, dome];
      add(new THREE.Mesh(new THREE.CylinderGeometry(4.3, 4.3, 0.3, 48), mat(0x8d9099)), null, -9, 0.15, 0);
      const vessel = add(new THREE.Mesh(new THREE.CapsuleGeometry(0.85, 2.4, 8, 24), mat(0x6f7780, { metalness: 0.7, roughness: 0.35 })), 'reactor', -10.2, 2.4, 0);
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.4, 24), new THREE.MeshBasicMaterial({ color: 0x4fb7ff, transparent: true, opacity: 0.55 })); core.position.copy(vessel.position).y -= 0.3; G.add(core);
      add(new THREE.Mesh(new THREE.CapsuleGeometry(0.7, 3.4, 8, 24), mat(0xa9b0ba, { metalness: 0.6, roughness: 0.4 })), 'sg', -7.4, 3.6, 1.6);
      add(new THREE.Mesh(new THREE.CapsuleGeometry(0.4, 1.4, 8, 16), mat(0xa9b0ba, { metalness: 0.6 })), 'pzr', -7.6, 4.0, -1.8);
      add(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.8, 16), mat(0x4a6fa5)), 'rcp', -8.6, 1.1, 2.4);
      // Sala de turbinas
      const hall = new THREE.Mesh(new THREE.BoxGeometry(11, 5.5, 6), mat(0x8fa3b8, { transparent: true, opacity: 0.16, depthWrite: false })); hall.position.set(5, 2.75, 0); G.add(hall);
      const hallEdges = new THREE.LineSegments(new THREE.EdgesGeometry(hall.geometry), new THREE.LineBasicMaterial({ color: 0x8fa3b8, transparent: true, opacity: 0.5 })); hallEdges.position.copy(hall.position); G.add(hallEdges);
      const tg = new THREE.Group(); [[0.7, 1.0, 1.6], [1.0, 1.35, 2.2]].forEach(([r1, r2, l], i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, l, 32), mat(0x9aa4b1, { metalness: 0.7, roughness: 0.3 })); m.rotation.z = Math.PI / 2; m.position.x = i ? 3.1 : 1.2; m.userData.key = 'turb'; tg.add(m); (pick.turb = pick.turb || []).push(m); m.castShadow = true; });
      tg.position.set(0.5, 2.6, 0); G.add(tg);
      add(new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 2.2, 32).rotateZ(Math.PI / 2), mat(0x3f7f5f, { metalness: 0.5 })), 'gen', 8.2, 2.6, 0);
      add(new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.3, 2.4), mat(0x5c6b7a, { metalness: 0.4 })), 'cond', 3.6, 0.8, 0);
      add(new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.9, 16).rotateZ(Math.PI / 2), mat(0x4a6fa5)), 'fwp', 0.6, 0.6, 2.2);
      // Torre evaporativa de tiro mecánico (3 celdas)
      const tower = new THREE.Group(); const tb = new THREE.Mesh(new THREE.BoxGeometry(9, 3.2, 3.6), mat(0x7f8a96)); tb.position.y = 1.6; tb.userData.key = 'tower'; tower.add(tb); pick.tower = [tb];
      const fans = []; for (let i = -1; i <= 1; i++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.2, 1.1, 24, 1, true), mat(0x9aa4b1, { side: THREE.DoubleSide })); s.position.set(i * 3, 3.75, 0); tower.add(s);
        const f = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.05, 0.25), mat(0x222222)); f.position.set(i * 3, 3.6, 0); tower.add(f); fans.push(f); }
      tower.position.set(4, 0, -9.5); tower.traverse(o => o.castShadow = true); G.add(tower);
      // Penacho de vapor
      const plumeN = 90, pg = new THREE.BufferGeometry(), pp = new Float32Array(plumeN * 3), pl = new Float32Array(plumeN); for (let i = 0; i < plumeN; i++) pl[i] = Math.random();
      pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); const plume = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.9, transparent: true, opacity: 0.35, depthWrite: false })); G.add(plume);
      add(new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.6, 2), mat(0x6c7a6a)), 'intake', -24.5, 0.8, -9.5);
      add(new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.8, 1.2), mat(0x7a6a55)), 'tx', 12.5, 0.9, 2.8);
      const sub = new THREE.Group(); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.15, 3, 0.15), mat(0xb0b6bf, { metalness: 0.6 })); p.position.set(i * 1.6, 1.5, j * 2); sub.add(p); }
      const beam = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.15, 0.15), mat(0xb0b6bf)); beam.position.set(1.6, 3, 0); sub.add(beam); const beam2 = beam.clone(); beam2.position.z = 2; sub.add(beam2);
      const subBase = new THREE.Mesh(new THREE.BoxGeometry(5, 0.1, 4), mat(0x55595f)); subBase.position.set(1.6, 0.05, 1); subBase.userData.key = 'sub'; sub.add(subBase); pick.sub = [subBase];
      sub.position.set(16, 0, 1.5); G.add(sub);
      for (let k = 0; k < 3; k++) { const tw = new THREE.Mesh(new THREE.ConeGeometry(0.7, 6, 4, 1, true), new THREE.MeshStandardMaterial({ color: 0xb0b6bf, wireframe: true })); tw.position.set(24 + k * 7, 3, 2.5 - k * 1.5); G.add(tw); }
      // Circuitos
      const V = (x, y, z) => new THREE.Vector3(x, y, z);
      const C = {
        primary: { color: 0xff5a3c, pts: [V(-10.2, 3.9, 0), V(-9.2, 5.4, 0.6), V(-7.4, 6.0, 1.6), V(-7.4, 1.4, 1.6), V(-8.6, 1.1, 2.4), V(-10.0, 0.9, 1.2), V(-10.2, 0.9, 0)], closed: true, r: 0.14 },
        secondary: { color: 0xeaf2ff, pts: [V(-7.4, 6.0, 1.6), V(-5, 5.6, 1.2), V(-1, 3.6, 0.6), V(0.8, 2.6, 0), V(3, 2.6, 0), V(4.2, 1.6, 0), V(3.6, 0.8, 0.4), V(1.6, 0.6, 1.6), V(0.6, 0.6, 2.2), V(-3, 0.8, 2.6), V(-6, 1.2, 2.2), V(-7.4, 1.6, 1.6)], closed: true, r: 0.13 },
        cooling: { color: 0x3eb8ed, pts: [V(5.2, 0.8, -0.8), V(6.5, 1.2, -4), V(6.5, 3.4, -9.5), V(4, 3.4, -9.5), V(1.5, 0.6, -9.5), V(1.5, 0.4, -4), V(2.4, 0.6, -0.8)], closed: true, r: 0.12 },
        makeup: { color: 0x7fd3ff, pts: [V(-24.5, 0.4, -9.5), V(-14, 0.3, -11.5), V(-2, 0.3, -11.5), V(0, 0.6, -10)], closed: false, r: 0.07 },
        power: { color: 0xf5c542, pts: [V(9.4, 2.6, 0), V(11, 2.2, 1.8), V(12.5, 1.8, 2.8), V(16, 3, 1.5), V(17.6, 3, 1.5), V(24, 6, 2.5), V(31, 6, 1), V(38, 6, -0.5)], closed: false, r: 0.05 }
      };
      const flows = {};
      Object.entries(C).forEach(([k, c]) => { const curve = new THREE.CatmullRomCurve3(c.pts, c.closed, 'centripetal');
        const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 200, c.r, 10, c.closed), new THREE.MeshStandardMaterial({ color: c.color, transparent: true, opacity: 0.35, emissive: c.color, emissiveIntensity: 0.15 }));
        const fp = flowParticles(curve, { n: k === 'power' ? 30 : 46, color: c.color, size: c.r * 1.25, speed: k === 'power' ? 0.35 : 0.09 }); G.add(tube, fp); flows[k] = { tube, fp }; });
      // Etiquetas
      const panel = el.querySelector('.info'); const sel = key => { const [t, d, rows] = INFO[key]; panel.innerHTML = `<h3>${t}</h3><p>${d}</p>` + rows.map(r => `<div class="row"><span>${r[0]}</span><span>${r[1]}</span></div>`).join(''); el.querySelectorAll('.lbl3d').forEach(l => l.classList.toggle('sel', l.dataset.k === key)); };
      const L = (k, txt, p) => { const o = st.label(txt, p, '', () => sel(k)); o.element.dataset.k = k; };
      L('reactor', 'Reactor', [-10.2, 4.8, 0]); L('sg', 'Generador de vapor', [-7.4, 6.9, 1.6]); L('pzr', 'Presurizador', [-7.6, 5.6, -1.8]); L('cont', 'Contención', [-9, 11.2, 0]); L('rcp', 'Bomba primaria', [-8.6, 0.4, 3.4]);
      L('turb', 'Turbina', [2, 4.3, 0]); L('gen', 'Generador', [8.2, 4.1, 0]); L('cond', 'Condensador', [3.6, -0.2, 1.8]); L('fwp', 'Bomba de alimentación', [0.2, 1.4, 3.6]);
      L('tower', 'Torre evaporativa', [4, 5.4, -9.5]); L('intake', 'Toma del embalse', [-24.5, 2.4, -9.5]); L('tx', 'Transformador', [12.5, 2.6, 2.8]); L('sub', 'Subestación', [17.6, 4, 2.5]);
      st.label('Embalse 15 de Septiembre (ilustrativo)', [-33, 0.6, 12], 'town');
      sel('reactor');
      // Raycast
      const ray = new THREE.Raycaster(), m2 = new THREE.Vector2(); let down = null;
      st.renderer.domElement.addEventListener('pointerdown', e => down = [e.clientX, e.clientY]);
      st.renderer.domElement.addEventListener('pointerup', e => { if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return; const r = st.renderer.domElement.getBoundingClientRect(); m2.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(m2, st.camera);
        const hit = ray.intersectObjects(Object.values(pick).flat(), false).find(h => h.object.visible && (h.object.material.opacity > 0.3 || h.object.userData.key !== 'cont')); if (hit) sel(hit.object.userData.key); });
      // Controles
      let cut = false, flowOn = true;
      const tb2 = el.querySelector('.toolbar');
      tb2.querySelector('[data-a=cut]').onclick = e => { cut = !cut; e.target.classList.toggle('on', cut); contMat.opacity = cut ? 0.14 : 1; contMat.depthWrite = !cut; };
      tb2.querySelector('[data-a=flow]').onclick = e => { flowOn = !flowOn; e.target.classList.toggle('on', flowOn); Object.values(flows).forEach(f => f.fp.userData.running = flowOn); };
      tb2.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { b.classList.toggle('on'); const ks = b.dataset.c.split(','); ks.forEach(k => { flows[k].tube.visible = flows[k].fp.visible = b.classList.contains('on'); }); });
      const views = { all: [[8, 24, 38], [-1, 1, -1]], cont: [[-1, 8, 11], [-9, 3.2, 0.5]], turb: [[8, 7, 11], [4, 1.8, 0]], cool: [[14, 12, -1], [3, 1.5, -6]] };
      tb2.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { tb2.querySelectorAll('[data-v]').forEach(x => x.classList.remove('on')); b.classList.add('on'); const [c, t] = views[b.dataset.v]; if (b.dataset.v === 'cont' && !cut) tb2.querySelector('[data-a=cut]').click(); st.flyTo(c, t); });
      st.onFrame((dt, t) => { Object.values(flows).forEach(f => f.fp.userData.tick(dt)); fans.forEach(f => f.rotation.y += dt * 6); core.material.opacity = 0.45 + 0.2 * Math.sin(t * 3);
        for (let i = 0; i < plumeN; i++) { pl[i] = (pl[i] + dt * 0.12) % 1; const k = pl[i], fx = (i % 3 - 1) * 3; pp[i * 3] = 4 + fx + Math.sin(i * 7.1) * 0.6 * k + k * 3; pp[i * 3 + 1] = 4.2 + k * 7; pp[i * 3 + 2] = -9.5 + Math.cos(i * 3.3) * 0.6 * k; } pg.attributes.position.needsUpdate = true; plume.material.opacity = 0.32; });
      built = true;
    },
    enter() { st && st.start(); }, leave() { st && st.stop(); }
  };
}
