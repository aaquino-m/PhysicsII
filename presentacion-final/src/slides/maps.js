// Mapas 2D (SVG) en km: contexto del sitio y amenaza sísmica
import GEO from '../data/geo.js';
import { P, pathD, distToPolyline, SITE } from '../lib/geo.js';
const NS = 'http://www.w3.org/2000/svg';
const el = (t, a = {}, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p && p.appendChild(e); return e; };
const proj = pts => pts.map(c => P(c[0], c[1]));
const polyD = f => f.polys.map(p => pathD(proj(p[0]), true)).join('');
const bboxOf = (feats) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; feats.forEach(f => f.polys.forEach(p => p[0].forEach(c => { const [x, y] = P(c[0], c[1]); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }))); return [x0, y0, x1 - x0, y1 - y0]; };
function animVB(s, to, dur = 900, onstep) { const from = s.getAttribute('viewBox').split(' ').map(Number); const t0 = performance.now(); const step = t => { const k = Math.min(1, (t - t0) / dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; const v = from.map((f, i) => f + (to[i] - f) * e); s.setAttribute('viewBox', v.join(' ')); onstep && onstep(v); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }
const pad = (b, f) => [b[0] - b[2] * f, b[1] - b[3] * f, b[2] * (1 + 2 * f), b[3] * (1 + 2 * f)];
const fitAspect = (b, ar) => { let [x, y, w, h] = b; if (w / h < ar) { const nw = h * ar; x -= (nw - w) / 2; w = nw; } else { const nh = w / ar; y -= (nh - h) / 2; h = nh; } return [x, y, w, h]; };
function baseLayers(s) {
  const g = {}; ['adm1', 'adm2', 'water', 'roads', 'power', 'faults', 'marks', 'labels'].forEach(k => g[k] = el('g', { class: 'L-' + k }, s));
  el('path', { d: polyD(GEO.adm0[0]), fill: '#141a24', stroke: '#5b6680', 'stroke-width': 1.6, 'vector-effect': 'non-scaling-stroke' }, s).parentNode.insertBefore(s.lastChild, s.firstChild);
  GEO.adm1.forEach(f => el('path', { d: polyD(f), fill: /usulut/i.test(f.name) ? '#1c2440' : 'none', stroke: '#39405a', 'stroke-width': 0.8, 'vector-effect': 'non-scaling-stroke' }, g.adm1));
  GEO.adm2.forEach(f => el('path', { d: polyD(f), fill: '#7a84ff22', stroke: '#7a84ff', 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke' }, g.adm2));
  GEO.lempa.forEach(l => el('path', { d: pathD(proj(l)), fill: 'none', stroke: '#3eb8ed', 'stroke-width': 1.6, 'vector-effect': 'non-scaling-stroke' }, g.water));
  GEO.embalse.forEach(r => el('path', { d: pathD(proj(r), true), fill: '#2f8fd0', stroke: '#6cc4ff', 'stroke-width': 0.8, 'vector-effect': 'non-scaling-stroke' }, g.water));
  return g;
}
export function siteMap() {
  let s, g, b0, lev = 0, levels;
  const fontFor = v => v[2] / 70;
  function setFont(v) { s.querySelectorAll('text.ml').forEach(t => { const k = +t.dataset.k || 1; t.setAttribute('font-size', fontFor(v) * k); t.setAttribute('stroke-width', fontFor(v) * k * 0.22); }); s.querySelectorAll('circle.mk').forEach(c => c.setAttribute('r', v[2] / 160 * (+c.dataset.k || 1))); }
  function go(i) { lev = i; const box = s.closest('.scene'); const ar = box.clientWidth / box.clientHeight || 1.6; animVB(s, fitAspect(levels[i].vb, ar), 1000, setFont); s.closest('.slide').querySelectorAll('[data-lev]').forEach(b => b.classList.toggle('on', +b.dataset.lev === i));
    const cap = s.closest('.slide').querySelector('.mapcap'); cap.innerHTML = levels[i].cap; s.classList.toggle('z-dist', i >= 2); s.classList.toggle('z-site', i >= 3); }
  return {
    init(slide) {
      s = slide.querySelector('svg.sitemap'); b0 = bboxOf(GEO.adm0); s.setAttribute('viewBox', pad(b0, 0.04).join(' ')); g = baseLayers(s);
      GEO.roads.filter(r => ['trunk', 'primary', 'secondary'].includes(r.cls)).forEach(r => el('path', { d: pathD(proj(r.pts)), fill: 'none', stroke: r.cls === 'secondary' ? '#8b8f99' : '#d9c48a', 'stroke-width': r.cls === 'secondary' ? 0.8 : 1.4, 'vector-effect': 'non-scaling-stroke', opacity: 0.8 }, g.roads));
      GEO.power.forEach(r => el('path', { d: pathD(proj(r.pts)), fill: 'none', stroke: '#f5c542', 'stroke-width': 1.1, 'stroke-dasharray': '4 3', 'vector-effect': 'non-scaling-stroke' }, g.power));
      const lab = (txt, c, cls = '', k = 1, dx = 0.6, dy = -0.6) => { const [x, y] = P(c[0], c[1]); const t = el('text', { x: x + dx, y: y + dy, class: 'ml ' + cls, 'data-k': k, fill: cls.includes('town') ? '#cfd3dd' : '#fff', 'paint-order': 'stroke', stroke: '#0b0d12', 'stroke-width': 0.3, 'stroke-linejoin': 'round' }, g.labels); t.textContent = txt; return t; };
      const mk = (c, col, k = 1, cls = '') => { const [x, y] = P(c[0], c[1]); el('circle', { cx: x, cy: y, r: 0.5, class: 'mk ' + cls, 'data-k': k, fill: col, stroke: '#0b0d12', 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke' }, g.marks); };
      const towns = ['Estanzuelas', 'Nueva Granada', 'Berlín', 'Mercedes Umaña', 'Alegría', 'Santiago de María', 'Jucuapa', 'El Triunfo', 'San Ildefonso', 'San Vicente', 'Ilobasco', 'Sensuntepeque', 'Tecoluca'];
      GEO.places.filter(p => towns.includes(p.name)).forEach(p => { mk(p.c, '#cfd3dd', 0.8, 'town'); lab(p.name, p.c, 'town dist', 0.8); });
      const sub = GEO.subs.find(x => x.kind === 'substation' && x.name === '15 de Septiembre');
      mk(sub.c, '#f5c542', 1.2, 'dist'); lab('Subestación 15 de Septiembre', sub.c, 'dist', 0.85, 0.6, 1.6);
      mk([SITE.presa.lon, SITE.presa.lat], '#f29a45', 1.3); lab('Presa 15 de Septiembre', [SITE.presa.lon, SITE.presa.lat], 'dist', 0.95, -0.6, 2.4).setAttribute('text-anchor', 'end');
      lab('Embalse 15 de Septiembre', [SITE.embalse.lon + 0.03, SITE.embalse.lat + 0.03], 'dist', 1);
      const [zx, zy] = P(SITE.zona.lon, SITE.zona.lat); el('circle', { cx: zx, cy: zy, r: 3, fill: '#a78cff22', stroke: '#a78cff', 'stroke-width': 1.5, 'stroke-dasharray': '5 4', 'vector-effect': 'non-scaling-stroke', class: 'zona' }, g.marks);
      lab('Zona de estudio propuesta (no aprobada)', [SITE.zona.lon - 0.03, SITE.zona.lat - 0.035], 'site', 0.9).setAttribute('fill', '#c9b8ff');
      const usu = GEO.adm1.find(f => /usulut/i.test(f.name)); const cu = P(-88.45, 13.42); el('text', { x: cu[0], y: cu[1], class: 'ml', 'data-k': 1.2, fill: '#9fb4ff', 'text-anchor': 'middle', 'font-weight': 700 }, g.labels).textContent = 'Usulután';
      const ss = P(-89.19, 13.69); el('circle', { cx: ss[0], cy: ss[1], r: 0.8, class: 'mk', 'data-k': 1.2, fill: '#fff' }, g.marks); el('text', { x: ss[0] + 2, y: ss[1] - 1.5, class: 'ml', 'data-k': 1.1, fill: '#fff' }, g.labels).textContent = 'San Salvador';
      const bUN = bboxOf(GEO.adm2), bU = bboxOf([usu]);
      const [ex, ey] = P(SITE.embalse.lon, SITE.embalse.lat), [px, py] = P(SITE.presa.lon, SITE.presa.lat);
      levels = [
        { vb: pad(b0, 0.04), cap: '<b>El Salvador</b> · departamentos [22]. Usulután resaltado.' },
        { vb: pad(bU, 0.12), cap: '<b>Departamento de Usulután</b> · municipio Usulután Norte (9 distritos) en violeta [22], [1].' },
        { vb: pad(bUN, 0.06), cap: '<b>Usulután Norte</b> · embalse y río Lempa [23], vías principales y líneas eléctricas (amarillo) [23].' },
        { vb: [Math.min(px, ex) - 9, Math.min(py, ey) - 7, Math.abs(ex - px) + 18, Math.abs(ey - py) + 14], cap: '<b>Embalse 15 de Septiembre</b> · la zona violeta es un área de estudio, <b>no un sitio aprobado</b>. Ubicación exacta: pendiente.' }
      ];
      slide.querySelectorAll('[data-lev]').forEach(b => b.onclick = () => go(+b.dataset.lev));
      slide.querySelectorAll('[data-layer]').forEach(b => b.onclick = () => { b.classList.toggle('on'); s.querySelector('.L-' + b.dataset.layer).style.display = b.classList.contains('on') ? '' : 'none'; });
      setFont(pad(b0, 0.04)); go(0); this._t = setTimeout(() => go(2), 900);
    },
    enter() { }
  };
}
export function seismicMap() {
  return {
    init(slide) {
      const s = slide.querySelector('svg.seismap'); const g = baseLayers(s);
      const named = { 'Berlin Fault': ['Berlín', '#f53b3a'], 'Apastapeque Fault': ['Apastepeque', '#f29a45'], 'San Vicente Fault': ['San Vicente', '#f5c542'], 'San Miguel Fault': ['San Miguel', '#da9165'] };
      GEO.faults.forEach(f => { const n = named[f.name]; el('path', { d: pathD(proj(f.pts)), fill: 'none', stroke: n ? n[1] : '#7a5560', 'stroke-width': n ? 2.6 : 1.2, 'vector-effect': 'non-scaling-stroke', opacity: n ? 1 : 0.7 }, g.faults); });
      // Línea NTDS Zona I / Zona II
      const a = P(-89.579, 14.202), b = P(-87.714, 13.498); el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#e8eaf0', 'stroke-width': 1.6, 'stroke-dasharray': '7 5', 'vector-effect': 'non-scaling-stroke' }, g.marks);
      const T = (x, y, txt, fill, fs = 2.4, anchor = 'start', w = 'normal') => { const t = el('text', { x, y, fill, 'font-size': fs, 'text-anchor': anchor, 'font-weight': w, 'paint-order': 'stroke', stroke: '#0b0d12', 'stroke-width': fs * 0.22, 'stroke-linejoin': 'round' }, g.labels); t.textContent = txt; return t; };
      const zl = P(-88.95, 13.98), zs = P(-88.95, 13.80); T(zl[0], zl[1], 'ZONA II · A = 0.30', '#cfd3dd', 2.6, 'middle', 700); T(zs[0], zs[1], 'ZONA I · A = 0.40', '#ff8f8f', 2.6, 'middle', 700);
      const presa = P(SITE.presa.lon, SITE.presa.lat), cen = P(SITE.embalse.lon, SITE.embalse.lat);
      const rows = [];
      Object.entries(named).forEach(([fn, [lbl, col]]) => {
        const parts = GEO.faults.filter(f => f.name === fn); let best = { d: 1e9 }, bc = { d: 1e9 };
        parts.forEach(f => { const pp = proj(f.pts); const r = distToPolyline(presa, pp); if (r.d < best.d) best = r; const r2 = distToPolyline(cen, pp); if (r2.d < bc.d) bc = r2; });
        el('line', { x1: presa[0], y1: presa[1], x2: best.p[0], y2: best.p[1], stroke: col, 'stroke-width': 1, 'stroke-dasharray': '2 2', 'vector-effect': 'non-scaling-stroke' }, g.marks);
        const mid = [(presa[0] + best.p[0]) / 2, (presa[1] + best.p[1]) / 2]; if (lbl === 'Berlín') T(mid[0] + 0.6, mid[1] + 0.3, best.d.toFixed(1) + ' km', col, 2.2, 'start', 700);
        const rate = (parts[0].rate || '').toString(); rows.push([lbl, col, best.d, bc.d, rate]);
        const lp = proj(parts[0].pts)[Math.floor(parts[0].pts.length / 2)]; T(lp[0] + 0.8, lp[1] - 0.8, 'Falla ' + lbl, col, 2.1, 'start', 600);
      });
      el('circle', { cx: presa[0], cy: presa[1], r: 1.1, fill: '#f29a45', stroke: '#0b0d12', 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke' }, g.marks); T(presa[0] - 1.5, presa[1] + 3.2, 'Presa', '#f29a45', 2.2, 'end', 700);
      el('circle', { cx: presa[0], cy: presa[1], r: 5, fill: 'none', stroke: '#e8eaf0', 'stroke-width': 1, 'stroke-dasharray': '2 3', 'vector-effect': 'non-scaling-stroke' }, g.marks); T(presa[0] - 5.4, presa[1] - 2.5, 'radio 5 km [14]', '#e8eaf0', 1.8, 'end');
      // Epicentros históricos (USGS / ISC-GEM [18])
      [[-88.545, 13.505, '1936 · Ms 6.1'], [-88.40, 13.52, '1951 · Ms 6.0 y 6.2'], [-88.611, 13.469, '1985 · enjambre mb 4.8'], [-88.938, 13.671, 'Feb 2001 · Mw 6.6']].forEach(([lo, la, t]) => { const p = P(lo, la); el('circle', { cx: p[0], cy: p[1], r: 1.3, fill: '#ffffff22', stroke: '#fff', 'stroke-width': 1.4, 'vector-effect': 'non-scaling-stroke' }, g.marks); T(p[0] + 1.8, p[1] + 0.8, t, '#e8eaf0', 1.9); });
      s.setAttribute('viewBox', [P(-89.08, 13.9)[0], P(-89.08, 13.9)[1], P(-88.25, 13.9)[0] - P(-89.08, 13.9)[0], P(-88.25, 13.40)[1] - P(-88.25, 13.9)[1]].join(' '));
      const tb = slide.querySelector('tbody.fdist'); const cited = { 'Berlín': [5.6, 14.7, '7 (4–11)'], 'Apastepeque': [11.9, 20.1, '5 (3–9)'], 'San Vicente': [26.4, 32.9, '5 (3–8)'], 'San Miguel': [34.6, 32.1, '—'] };
      tb.innerHTML = rows.sort((x, y) => x[2] - y[2]).map(r => `<tr><td><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${r[1]};margin-right:6px"></span>${r[0]}</td><td class="n" data-calc="${r[2].toFixed(2)}">${cited[r[0]][0].toFixed(1)}</td><td class="n" data-calc="${r[3].toFixed(2)}">${cited[r[0]][1].toFixed(1)}</td><td class="n">${cited[r[0]][2]}</td></tr>`).join('');
    }
  };
}
