import katex from 'katex';
import plant from './plant.js';
import tesla from './tesla.js';
import rankine from './rankine.js';
import terrain from './terrain.js';
import { siteMap, seismicMap } from './maps.js';
import { animBars, sankey, resonance, measure } from './simple.js';
export default {
  demand: [animBars()], site: [siteMap()], terrain: [terrain()], plant: [plant()], hydro: [animBars()],
  rankine: [rankine(katex)], thermo: [sankey(), animBars()], seismic: [seismicMap()], history: [resonance()],
  tesla: [tesla()], measure: [measure()], verdict: [animBars()]
};
