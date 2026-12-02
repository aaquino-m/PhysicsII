# Presentación interactiva · Central nuclear de 30 MW en Usulután Norte

Proyecto final de Física Aplicada II (Equipo S1-3): viabilidad hídrica, termodinámica y sísmica de una central nuclear en Usulután Norte, con un prototipo de turbina Tesla.

## Cómo abrirla
1. Descargue o clone el repositorio completo; no mueva `index.html` fuera de esta carpeta.
2. Abra `presentacion-final/index.html` con Chrome o Edge (doble clic). No necesita internet ni servidor.
3. Presione **F** para pantalla completa.

## Controles
- ← / → / Espacio: cambiar de diapositiva · Inicio / Fin
- F: pantalla completa · N: notas del orador · T: cronómetro (total y por persona) · R: reiniciar el cronómetro · ?: ayuda
- En pantallas táctiles: deslizar fuera de los modelos 3D.
- Modelos 3D: arrastrar para girar, rueda para acercar, clic en los equipos para ver su información.
- Las mediciones del prototipo (diapositiva 12) se escriben en vivo y se guardan solo en ese navegador.

## Estructura
| Ruta | Contenido |
|---|---|
| `index.html` | Diapositivas (punto de entrada) |
| `dist/` | Código compilado listo para usar (`app.js`, `app.css`, `fonts/`) |
| `assets/img/` | Fotografías del prototipo |
| `src/` | Código fuente (Three.js, KaTeX) y datos geográficos |
| `docs/` | Guion de la exposición y documento técnico en formato IEEE |

## Recompilar después de editar `src/`
Se necesita Node.js 18 o superior.
```
npm install
node build.mjs
```
`dist/` está versionado a propósito: la presentación se abre sin compilar.

## Fuentes de los datos geográficos
geoBoundaries (límites), OpenStreetMap (embalse, río, vías y red eléctrica; licencia ODbL), AWS Terrain Tiles (relieve) y GEM Global Active Faults (fallas).
