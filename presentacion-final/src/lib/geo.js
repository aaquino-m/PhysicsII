// Proyección local equirectangular en km (suficiente para ~100 km)
export const LAT0 = 13.70, LON0 = -88.50;
const KX = 111.32 * Math.cos(LAT0 * Math.PI / 180), KY = 110.57;
export const P = (lon, lat) => [(lon - LON0) * KX, -(lat - LAT0) * KY];
export const km = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export function distToPolyline(p, pts) {
  let best = Infinity, bp = null;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1];
    const L = dx * dx + dy * dy; let t = L ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L : 0;
    t = Math.max(0, Math.min(1, t)); const q = [a[0] + t * dx, a[1] + t * dy], d = km(p, q);
    if (d < best) { best = d; bp = q; }
  }
  return { d: best, p: bp };
}
export const pathD = (pts, close = false) => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join('') + (close ? 'Z' : '');
export const SITE = {
  embalse: { lon: -88.4977, lat: 13.702, name: 'Embalse 15 de Septiembre (centro)' },
  presa: { lon: -88.560, lat: 13.623, name: 'Presa 15 de Septiembre' },
  // Zona de estudio propuesta: margen sur del embalse, aguas arriba de la presa (NO es un sitio aprobado)
  zona: { lon: -88.535, lat: 13.655, name: 'Zona de estudio propuesta' }
};
