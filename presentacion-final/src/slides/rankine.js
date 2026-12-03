// Ciclo Rankine: esquema animado + diagrama P-v cualitativo (cerrado vs abierto)
const NS = 'http://www.w3.org/2000/svg';
const svg = (tag, a = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); parent && parent.appendChild(e); return e; };
// Domo de saturación (Bezier) y búsqueda de x para una y dada en cada rama
const DOME = [[70, 345], [95, 190], [170, 62], [250, 55], [335, 62], [430, 190], [500, 345]];
const bz = (p0, p1, p2, p3, t) => { const u = 1 - t; return [u*u*u*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t*t*t*p3[0], u*u*u*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t*t*t*p3[1]]; };
function domeX(y, right) { const seg = right ? [DOME[3], DOME[4], DOME[5], DOME[6]] : [DOME[0], DOME[1], DOME[2], DOME[3]]; let best = null, bd = 1e9; for (let t = 0; t <= 1; t += 0.002) { const p = bz(...seg, t); const d = Math.abs(p[1] - y); if (d < bd) { bd = d; best = p[0]; } } return best; }
const PH = 120, PL = 300; // presiones alta y baja (cerrado)
const MODELS = {
  A: {
    title: 'Modelo A · Rankine cerrado (central)',
    pts: { 1: [domeX(PL, 0), PL], 2: [domeX(PL, 0) + 4, PH], 3: [domeX(PH, 1) + 38, PH], 4: [domeX(PL, 1) - 46, PL] },
    segs: [
      { id: '12', d: p => `M${p[1]}L${p[2]}`, name: '1→2 · Bomba', type: 'Isentrópico (ideal)', info: 'La bomba eleva la presión del líquido saturado. El volumen específico casi no cambia porque el líquido es casi incompresible, por eso la línea es casi vertical.', eq: 'w_b = h_2 - h_1 \\approx v_1 (P_2 - P_1)' },
      { id: '23', d: p => `M${p[2]}L${p[3]}`, name: '2→3 · Generador de vapor', type: 'Isobárico', info: 'Se agrega calor a presión constante: el líquido se calienta, hierve dentro de la campana (a T constante) y sale como vapor.', eq: 'q_{entra} = h_3 - h_2' },
      { id: '34', d: p => `M${p[3]}C${p[3][0] + 6},${p[3][1] + 70} ${p[4][0] + 18},${p[4][1] - 70} ${p[4]}`, name: '3→4 · Turbina', type: 'Isentrópico (ideal)', info: 'El vapor se expande y baja su presión entregando trabajo al eje. Sale como mezcla húmeda de alta calidad.', eq: 'w_t = h_3 - h_4' },
      { id: '41', d: p => `M${p[4]}L${p[1]}`, name: '4→1 · Condensador', type: 'Isobárico (e isotérmico dentro de la campana)', info: 'El vapor cede calor al agua de enfriamiento externa y se condensa a presión y temperatura constantes. El agua regresa a la bomba: el ciclo se cierra.', eq: 'q_{sale} = h_4 - h_1' }
    ]
  },
  B: {
    title: 'Modelo B · Configuración abierta (prototipo)',
    pts: { 1: [domeX(318, 0) - 18, 318], 2: [domeX(318, 0) - 18, 240], 3: [domeX(240, 1) + 10, 240], 4: [domeX(318, 1) + 30, 318] },
    segs: [
      { id: '12', d: p => `M${p[1]}L${p[2]}`, name: '1→2 · Presurización en la olla', type: '≈ Isocórico (recipiente cerrado)', info: 'Con la válvula cerrada, el agua se calienta dentro de un volumen fijo y la presión aumenta. Es una idealización cualitativa: la presión real de operación no está validada.', eq: 'v \\approx \\text{cte}' },
      { id: '23', d: p => `M${p[2]}L${p[3]}`, name: '2→3 · Adición de calor y vaporización', type: '≈ Isobárico', info: 'La fuente de calor evapora el agua a una presión aproximadamente constante mientras la válvula deja salir vapor hacia la línea.', eq: 'q_{entra} = h_3 - h_2' },
      { id: '34', d: p => `M${p[3]}C${p[3][0] + 6},${p[3][1] + 30} ${p[4][0] - 6},${p[4][1] - 30} ${p[4]}`, name: '3→4 · Expansión en la turbina Tesla', type: 'Expansión real (no isentrópica)', info: 'El vapor se expande hasta la presión atmosférica entre los discos; hay pérdidas por fugas, fricción y transferencia de calor a la carcasa.', eq: 'w_t = h_3 - h_4 \\;(\\text{real} < \\text{ideal})' },
      { id: '4x', d: p => `M${p[4]}L${p[4][0] + 60},${p[4][1]}`, name: '4 → ambiente · Descarga', type: 'Sistema abierto', info: 'El vapor sale a la atmósfera con energía residual. No hay condensador ni retorno: el agua consumida debe reponerse manualmente.', eq: '\\dot m_{repo} = \\dot m_{vapor}', open: true }
    ]
  }
};
export default function rankine(katex) {
  let root, model = 'A';
  function draw() {
    const M = MODELS[model], s = root.querySelector('svg.pv'); s.innerHTML = '';
    svg('defs', {}, s).innerHTML = '<marker id="ar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#e8eaf0"/></marker><linearGradient id="fade"><stop offset="0" stop-color="#f29a45"/><stop offset="1" stop-color="#f29a45" stop-opacity="0"/></linearGradient>';
    svg('path', { d: `M50 20L50 360L560 360`, stroke: '#6b7387', fill: 'none', 'stroke-width': 1.5 }, s);
    svg('text', { x: 28, y: 190, fill: '#9aa3b5', 'font-size': 14, transform: 'rotate(-90 28 190)', 'text-anchor': 'middle' }, s).textContent = 'Presión P';
    svg('text', { x: 305, y: 384, fill: '#9aa3b5', 'font-size': 14, 'text-anchor': 'middle' }, s).textContent = 'Volumen específico v (escala log, cualitativa)';
    svg('path', { d: `M${DOME[0]}C${DOME[1]} ${DOME[2]} ${DOME[3]}C${DOME[4]} ${DOME[5]} ${DOME[6]}`, fill: '#7a84ff10', stroke: '#7a84ff', 'stroke-width': 2, 'stroke-dasharray': '0' }, s);
    svg('text', { x: 250, y: 46, fill: '#7a84ff', 'font-size': 12, 'text-anchor': 'middle' }, s).textContent = 'punto crítico';
    svg('text', { x: 250, y: 250, fill: '#7a84ffaa', 'font-size': 12, 'text-anchor': 'middle' }, s).textContent = 'mezcla líquido–vapor';
    svg('text', { x: 75, y: 120, fill: '#9aa3b5', 'font-size': 11 }, s).textContent = 'líquido';
    svg('text', { x: 470, y: 120, fill: '#9aa3b5', 'font-size': 11 }, s).textContent = 'vapor';
    const p = M.pts; const isoP = model === 'A' ? [[PH, 'P alta'], [PL, 'P baja']] : [[240, 'P olla (no validada)'], [318, 'P atm']];
    isoP.forEach(([y, t]) => { svg('line', { x1: 50, x2: 560, y1: y, y2: y, stroke: '#2a2f3c', 'stroke-dasharray': '3 4' }, s); svg('text', { x: 56, y: y - 5, fill: '#6b7387', 'font-size': 11 }, s).textContent = t; });
    const info = root.querySelector('.pvinfo');
    const pick = sg => { root.querySelectorAll('path.seg').forEach(e => e.classList.toggle('sel', e.dataset.id === sg.id)); info.innerHTML = `<h3>${sg.name}</h3><div style="margin-bottom:6px"><span class="tag calc">${sg.type}</span></div><p>${sg.info}</p><div class="eq sm"></div>`; katex.render(sg.eq, info.querySelector('.eq'), { displayMode: true, throwOnError: false }); };
    M.segs.forEach((sg, i) => {
      const d = sg.d(p); const col = model === 'A' ? ['#3eb8ed', '#f53b3a', '#35c89a', '#7a84ff'][i] : ['#a78cff', '#f53b3a', '#35c89a', '#f29a45'][i];
      const path = svg('path', { d, fill: 'none', stroke: sg.open ? 'url(#fade)' : col, 'stroke-width': 3.5, 'marker-end': sg.open ? '' : 'url(#ar)', class: 'seg', 'data-id': sg.id, 'stroke-dasharray': sg.open ? '8 6' : '', style: 'cursor:pointer' }, s);
      const hit = svg('path', { d, fill: 'none', stroke: 'transparent', 'stroke-width': 18, style: 'cursor:pointer' }, s); hit.onclick = path.onclick = () => pick(sg);
      const L = path.getTotalLength(); if (!sg.open) { path.style.strokeDasharray = L; path.style.strokeDashoffset = L; path.style.transition = `stroke-dashoffset .7s ${0.25 + i * 0.55}s ease`; requestAnimationFrame(() => requestAnimationFrame(() => path.style.strokeDashoffset = 0)); }
      if (sg.open) { const t = svg('text', { x: p[4][0] + 6, y: p[4][1] + 22, fill: '#f29a45', 'font-size': 12 }, s); t.textContent = 'descarga a la atmósfera · sin retorno'; }
    });
    Object.entries(p).forEach(([k, [x, y]]) => { svg('circle', { cx: x, cy: y, r: 6, fill: '#0b0d12', stroke: '#fff', 'stroke-width': 2 }, s); svg('text', { x: x + (k === '1' || k === '2' ? -16 : 9), y: y - 9, fill: '#fff', 'font-size': 14, 'font-weight': 700 }, s).textContent = k; });
    if (model === 'B') { const t = svg('text', { x: 300, y: 345, fill: '#f29a45', 'font-size': 12, 'text-anchor': 'middle' }, s); t.textContent = 'Reposición manual de agua (no forma parte del ciclo)'; }
    root.querySelector('.pvtitle').textContent = M.title;
    root.querySelectorAll('.schem').forEach(e => e.style.display = e.dataset.m === model ? '' : 'none');
    pick(M.segs[0]);
  }
  return {
    init(slide) { root = slide; slide.querySelectorAll('[data-model]').forEach(b => b.onclick = () => { model = b.dataset.model; slide.querySelectorAll('[data-model]').forEach(x => x.classList.toggle('on', x === b)); draw(); }); draw(); },
    enter() { root && draw(); }
  };
}
