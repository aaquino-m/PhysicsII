// Reconstrucción visual aproximada del prototipo con turbina Tesla. Proporciones NO medidas.
import { makeStage, THREE, mat, webglOK } from '../lib/stage.js';
const T = (c, l) => `<span class="tag ${c}">${l}</span>`;
const INFO = {
  olla: ['Generador de vapor (olla doméstica)', 'Olla de presión de cocina usada como recipiente. No es un recipiente a presión industrial ni está certificada para alimentar una turbina.', [['Tipo', 'Olla de presión doméstica ' + T('conf', 'confirmado')], ['Volumen y material', T('pend', 'pendiente')], ['Fuente de calor', T('pend', 'pendiente')]]],
  valv: ['Válvula y manómetro', 'Conexión sobre la tapa con manómetro y válvula para regular el paso de vapor hacia la línea.', [['Lectura de referencia', '6 psi ' + T('sup', 'no validada')], ['Rango y calibración del manómetro', T('pend', 'pendiente')], ['Válvula de alivio independiente', T('pend', 'por verificar')]]],
  linea: ['Línea de vapor', 'Tubo que conduce el vapor desde la válvula hasta la entrada tangencial de la carcasa.', [['Material', 'Aparentemente cobre ' + T('obs', 'observación')], ['Diámetro y longitud', T('pend', 'pendiente')], ['Aislamiento', T('pend', 'pendiente')]]],
  carcasa: ['Carcasa de la turbina', 'Carcasa circular impresa en 3D. El vapor entra por la periferia y sale por orificios cercanos al eje.', [['Material', 'PLA convencional ' + T('conf', 'confirmado')], ['Riesgo térmico', 'El PLA se ablanda cerca de 55–60 °C ' + T('pend', 'evaluar')], ['Diámetro', T('pend', 'pendiente')]]],
  discos: ['Paquete de discos', 'Discos planos y paralelos. El vapor que fluye en espiral entre ellos los arrastra por viscosidad (efecto de capa límite).', [['Material', 'Lámina galvanizada cal. 28 ' + T('conf', 'confirmado')], ['Número, diámetro y separación', T('pend', 'pendiente')], ['Orificios de escape', T('obs', 'por confirmar')]]],
  eje: ['Eje de transmisión', 'Transmite el giro del paquete de discos al dínamo.', [['Material y diámetro', T('pend', 'pendiente')], ['Rodamientos', T('pend', 'pendiente')], ['RPM medidas', T('pend', 'pendiente')]]],
  dinamo: ['Dínamo / motor como generador', 'Motor eléctrico pequeño que se acoplará al eje para generar voltaje por inducción.', [['Etiqueta visible', 'Symbol Technologies 21-02485 ' + T('obs', 'observación')], ['Tipo (CC con escobillas o sin escobillas)', T('pend', 'pendiente')], ['Conductores', 'Más de dos cables ' + T('obs', 'observación')], ['Voltaje generado', T('pend', 'pendiente')]]],
  escape: ['Escape de vapor', 'El vapor sale cerca del eje y se descarga al ambiente (sistema abierto, sin condensador).', [['Destino', 'Atmósfera ' + T('obs', 'observación')], ['Conducción segura del escape', T('pend', 'pendiente')]]]
};
export default function tesla() {
  let st;
  return {
    init(slide) {
      const el = slide.querySelector('[data-scene=tesla]'); if (!webglOK()) { el.innerHTML = '<div class="fallback">WebGL no disponible.</div>'; return; }
      st = makeStage(el, { cam: [9.5, 6.8, 10.5], target: [4.6, 3.4, 0], fov: 38 }); st.lights(1.1); st.controls.maxPolarAngle = Math.PI * 0.62;
      const S = st.scene, pick = {}; const reg = (m, k) => { m.userData.key = k; (pick[k] = pick[k] || []).push(m); m.castShadow = true; return m; };
      const table = new THREE.Mesh(new THREE.BoxGeometry(14, 0.2, 9), mat(0x3a3129, { roughness: 0.9 })); table.position.y = -0.1; table.receiveShadow = true; S.add(table);
      const steel = mat(0xb9bfc6, { metalness: 0.85, roughness: 0.28 });
      const pot = new THREE.Group(); S.add(pot);
      pot.add(reg(new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.0, 2.0, 64, 1, false), steel), 'olla')).position.y = 1.0;
      const lid = reg(new THREE.Mesh(new THREE.SphereGeometry(2.15, 64, 12, 0, Math.PI * 2, 0, 0.32), steel), 'olla'); lid.position.y = 1.35; pot.add(lid);
      const knob = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.35, 24), mat(0x161616)), 'olla'); knob.position.set(-0.4, 2.25, 0.2); pot.add(knob);
      const h1 = reg(new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.25, 0.5), mat(0x1a1a1a)), 'olla'); h1.position.set(-3.1, 1.95, 0); pot.add(h1);
      const h2 = reg(new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.22, 0.6), mat(0x1a1a1a)), 'olla'); h2.position.set(2.45, 1.75, 0); pot.add(h2);
      // Válvula + manómetro
      const brass = mat(0xc9a14a, { metalness: 0.8, roughness: 0.3 });
      const stem = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.9, 16), brass), 'valv'); stem.position.set(0.7, 2.6, 0.3); S.add(stem);
      const tee = reg(new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), brass), 'valv'); tee.position.set(0.7, 3.1, 0.3); S.add(tee);
      const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'); g.fillStyle = '#f2f2ee'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.strokeStyle = '#222'; g.lineWidth = 4;
      for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.75 + 1.5 * i / 10); g.beginPath(); g.moveTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); g.lineTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112); g.stroke(); }
      g.fillStyle = '#222'; g.font = 'bold 26px sans-serif'; g.textAlign = 'center'; g.fillText('psi', 128, 185);
      const needleA = Math.PI * 0.95; g.strokeStyle = '#c00'; g.lineWidth = 6; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(needleA) * 90, 128 + Math.sin(needleA) * 90); g.stroke();
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
      const gauge = new THREE.Group(); const gb = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.18, 32), brass), 'valv'); gb.rotation.x = Math.PI / 2; gauge.add(gb);
      const face = reg(new THREE.Mesh(new THREE.CircleGeometry(0.38, 32), new THREE.MeshBasicMaterial({ map: tex })), 'valv'); face.position.z = 0.1; gauge.add(face); gauge.position.set(0.7, 3.65, 0.42); S.add(gauge);
      const gn = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.3, 12), brass), 'valv'); gn.position.set(0.7, 3.35, 0.3); S.add(gn);
      // Carcasa (eje en Z)
      const C = new THREE.Vector3(3.6, 5.2, 0), R = 1.35, depth = 0.9;
      const housing = new THREE.Group(); housing.position.copy(C); S.add(housing);
      const pla = mat(0x2f6fe0, { roughness: 0.55, transparent: true, opacity: 1 });
      const rim = reg(new THREE.Mesh(new THREE.CylinderGeometry(R, R, depth, 64, 1, true), pla), 'carcasa'); rim.rotation.x = Math.PI / 2; housing.add(rim);
      const back = reg(new THREE.Mesh(new THREE.CylinderGeometry(R + 0.12, R + 0.12, 0.12, 64), pla), 'carcasa'); back.rotation.x = Math.PI / 2; back.position.z = -depth / 2 - 0.06; housing.add(back);
      const front = new THREE.Group(); const fp = reg(new THREE.Mesh(new THREE.CylinderGeometry(R + 0.12, R + 0.12, 0.12, 64), pla), 'carcasa'); fp.rotation.x = Math.PI / 2; front.add(fp);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; const h = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.14, 16), mat(0x05070a)), 'escape'); h.rotation.x = Math.PI / 2; h.position.set(Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0.01); front.add(h); }
      for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 3 + Math.PI / 3; const ear = reg(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.36, 0.12), pla), 'carcasa'); ear.position.set(Math.cos(a) * (R + 0.3), Math.sin(a) * (R + 0.3), 0); ear.rotation.z = a; front.add(ear); }
      front.position.z = depth / 2 + 0.06; housing.add(front);
      const inlet = reg(new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.36, 0.42), pla), 'carcasa'); inlet.position.set(0.55, -R + 0.05, 0); housing.add(inlet);
      // Discos
      const ND = 7, disks = new THREE.Group(); housing.add(disks); const galv = mat(0xc8cdd3, { metalness: 0.9, roughness: 0.35 }); const dlist = [];
      for (let i = 0; i < ND; i++) { const d = reg(new THREE.Mesh(new THREE.CylinderGeometry(R - 0.12, R - 0.12, 0.025, 64), galv), 'discos'); d.rotation.x = Math.PI / 2; const z0 = (i - (ND - 1) / 2) * 0.1; d.position.z = z0; d.userData.z0 = z0;
        const mark = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.03, 0.06), mat(0x666b72)); mark.position.set(0.7, 0, 0.0); d.add(mark); disks.add(d); dlist.push(d); }
      const shaftL = 3.6; const shaft = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, shaftL, 16), mat(0x8a8f96, { metalness: 0.9, roughness: 0.25 })), 'eje'); shaft.rotation.x = Math.PI / 2; shaft.position.z = -shaftL / 2 + 0.6; housing.add(shaft);
      const nut = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 6), mat(0x9aa0a8, { metalness: 0.9 })), 'eje'); nut.rotation.x = Math.PI / 2; nut.position.z = depth / 2 + 0.2; housing.add(nut);
      // Dínamo
      const dyn = new THREE.Group(); const dbody = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.5, 40), mat(0x2b2d31, { metalness: 0.5, roughness: 0.4 })), 'dinamo'); dbody.rotation.x = Math.PI / 2; dyn.add(dbody);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.51, 0.51, 0.5, 40, 1, true), mat(0xe8e8e8)); band.rotation.x = Math.PI / 2; dyn.add(band);
      const coup = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.35, 16), mat(0xdddddd)), 'dinamo'); coup.rotation.x = Math.PI / 2; coup.position.z = 0.9; dyn.add(coup);
      const wire = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, -0.3, -0.75), new THREE.Vector3(0, -0.8, -1.2), new THREE.Vector3(0.6, -2.5, -1.4), new THREE.Vector3(1.4, -4.9, -1)]), 40, 0.04, 8), mat(0x444444)); dyn.add(wire);
      dyn.position.z = -depth / 2 - 1.3; housing.add(dyn);
      // Línea de vapor (tubo)
      const inletW = new THREE.Vector3(C.x + 1.0, C.y - R + 0.05, 0);
      const linePts = [new THREE.Vector3(0.7, 3.1, 0.3), new THREE.Vector3(1.1, 3.15, 0.3), new THREE.Vector3(1.8, 3.4, 0.2), new THREE.Vector3(3.6, 3.55, 0.05), new THREE.Vector3(5.6, 3.7, 0), new THREE.Vector3(5.6, 3.95, 0), inletW];
      const lineCurve = new THREE.CatmullRomCurve3(linePts, false, 'centripetal');
      S.add(reg(new THREE.Mesh(new THREE.TubeGeometry(lineCurve, 120, 0.075, 12), mat(0xc0703d, { metalness: 0.85, roughness: 0.3 })), 'linea'));
      // Partículas de vapor: tubo → espiral entre discos → escape axial
      const sp = []; lineCurve.getSpacedPoints(60).forEach(p => sp.push(p));
      for (let k = 0; k <= 120; k++) { const u = k / 120, a = -Math.PI / 2 + u * Math.PI * 2 * 2.3, r = (R - 0.15) * (1 - u) + 0.35 * u; sp.push(new THREE.Vector3(C.x + Math.cos(a) * r, C.y + Math.sin(a) * r, (Math.sin(u * 20) * 0.25))); }
      const last = sp[sp.length - 1]; for (let k = 1; k <= 25; k++) sp.push(new THREE.Vector3(last.x, last.y + k * 0.02, k * 0.12));
      const steamCurve = new THREE.CatmullRomCurve3(sp, false, 'centripetal');
      const NP = 160, sg = new THREE.BufferGeometry(), spos = new Float32Array(NP * 3), soff = Float32Array.from({ length: NP }, () => Math.random());
      sg.setAttribute('position', new THREE.BufferAttribute(spos, 3)); const steam = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.13, transparent: true, opacity: 0.85, depthWrite: false })); S.add(steam);
      // Etiquetas
      const panel = el.querySelector('.info');
      const sel = k => { const [t, d, rows] = INFO[k]; panel.innerHTML = `<h3>${t}</h3><p>${d}</p>` + rows.map(r => `<div class="row"><span>${r[0]}</span><span>${r[1]}</span></div>`).join(''); el.querySelectorAll('.lbl3d').forEach(l => l.classList.toggle('sel', l.dataset.k === k)); };
      const lab = (k, t, p, parent) => { const o = st.label(t, p, '', () => sel(k)); o.element.dataset.k = k; if (parent) { st.scene.remove(o); parent.add(o); } return o; };
      lab('olla', 'Olla (generador de vapor)', [-1.2, 0.8, 2.3]); lab('valv', 'Válvula + manómetro', [0.7, 4.3, 0.5]); lab('linea', 'Línea de vapor', [5.9, 3.5, 0.3]);
      lab('carcasa', 'Carcasa PLA', [0, R + 0.55, 0], housing); lab('discos', 'Discos galvanizados', [-R - 0.2, -0.2, 0.3], housing); lab('eje', 'Eje', [0, 0.35, -1.6], housing);
      lab('dinamo', 'Dínamo', [0, 0.85, 0], dyn); lab('escape', 'Escape', [0.5, 0.6, 0.2], front);
      sel('discos');
      const ray = new THREE.Raycaster(), m2 = new THREE.Vector2(); let down;
      st.renderer.domElement.addEventListener('pointerdown', e => down = [e.clientX, e.clientY]);
      st.renderer.domElement.addEventListener('pointerup', e => { if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return; const r = st.renderer.domElement.getBoundingClientRect(); m2.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(m2, st.camera); const h = ray.intersectObjects(Object.values(pick).flat(), false).find(x => x.object.material.opacity > 0.3 || x.object.userData.key !== 'carcasa'); if (h) sel(h.object.userData.key); });
      // Controles
      const tb = el.querySelector('.toolbar'); let explode = 0, exT = 0, steamOn = true, spin = 0.5, xray = false;
      tb.querySelector('[data-a=explode]').onclick = e => { exT = exT ? 0 : 1; e.target.classList.toggle('on', !!exT); if (exT) st.flyTo([9.5, 6.5, 5.5], [3.6, 5.0, -0.6]); };
      tb.querySelector('[data-a=xray]').onclick = e => { xray = !xray; e.target.classList.toggle('on', xray); pla.opacity = xray ? 0.18 : 1; pla.depthWrite = !xray; };
      tb.querySelector('[data-a=steam]').onclick = e => { steamOn = !steamOn; e.target.classList.toggle('on', steamOn); steam.visible = steamOn; };
      tb.querySelector('[data-a=home]').onclick = () => st.home();
      const rng = slide.querySelector('input[data-a=spin]'); rng.oninput = () => spin = rng.value / 100;
      let ang = 0;
      st.onFrame((dt, t) => {
        explode += (exT - explode) * Math.min(1, dt * 4);
        front.position.z = depth / 2 + 0.06 + explode * 1.8; back.position.z = -depth / 2 - 0.06 - explode * 0.7; rim.position.z = explode * 0.05; rim.material = pla; rim.visible = explode < 0.5 || xray;
        dlist.forEach((d, i) => d.position.z = d.userData.z0 * (1 + explode * 5.5) + explode * 0.25);
        dyn.position.z = -depth / 2 - 1.3 - explode * 1.6; shaft.scale.y = 1 + explode * 0.9; shaft.position.z = -shaftL / 2 * (1 + explode * 0.9) + 0.6 + explode * 1.2;
        const w = (steamOn ? spin : 0) * 22; ang += w * dt; disks.rotation.z = shaft.rotation.y = ang; dyn.children[0].rotation.y = ang; coup.rotation.y = ang; nut.rotation.y = ang;
        if (steamOn) { for (let i = 0; i < NP; i++) { soff[i] = (soff[i] + dt * (0.08 + spin * 0.12)) % 1; const p = steamCurve.getPointAt(soff[i]); spos[i * 3] = p.x; spos[i * 3 + 1] = p.y; spos[i * 3 + 2] = p.z + (soff[i] > 0.4 && soff[i] < 0.92 ? explode * 0 : 0); } sg.attributes.position.needsUpdate = true; }
        steam.material.opacity = explode > 0.3 ? 0.25 : 0.85;
      });
    },
    enter() { st && st.start(); }, leave() { st && st.stop(); }
  };
}
