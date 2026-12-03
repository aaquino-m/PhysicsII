::: {custom-style="Titulo IEEE"}
Viabilidad de una central nuclear de 30 MW en Usulután Norte, El Salvador: análisis hídrico, termodinámico y sísmico
:::

::: {custom-style="Autores IEEE"}
Integrante 1, Integrante 2, Integrante 3, Integrante 4 e Integrante 5

Física Aplicada II, Instituto Kriete de Ingeniería y Ciencias, El Salvador
:::

::: {custom-style="Resumen IEEE"}
**_Resumen_—Este trabajo evalúa si es viable construir y operar una central nuclear de 30 MW en Usulután Norte, El Salvador, con el Embalse 15 de Septiembre como fuente de enfriamiento. Se aplicaron tres análisis a los datos del sitio: un balance de energía para el recurso hídrico, el ciclo termodinámico de la planta y la amenaza sísmica del terreno. La planta debe disipar 55.71 MW de calor, lo que exige 2.67 m³/s de agua con paso único o unos 0.03 m³/s con torre de enfriamiento, valores muy inferiores al caudal supuesto de 50 m³/s. El ciclo, con 35 % de eficiencia, respeta el límite de Carnot de 43.9 %. Sin embargo, el sitio está en la zona de mayor amenaza sísmica del país y la falla de Berlín pasa a 5.6 km de la presa. Se concluye que la central no es viable en las condiciones actuales y que solo lo sería de forma condicionada a estudios sísmicos específicos del sitio.**
:::

::: {custom-style="Resumen IEEE"}
**_Palabras clave_—central nuclear, ciclo Rankine, enfriamiento, amenaza sísmica, Usulután Norte.**
:::

# Introducción

Usulután Norte, en el departamento de Usulután, tiene 108,523 habitantes [1]. En su territorio está la Central Hidroeléctrica 15 de Septiembre, cuyo embalse sobre el río Lempa se ubica entre los distritos de Estanzuelas y San Ildefonso [2]. Este trabajo responde la pregunta: *¿es viable construir y operar una central nuclear de 30 MW en Usulután Norte, considerando sus condiciones hídricas, termodinámicas y sísmicas?*

Para responderla se aplicó un mismo método físico a los datos propios del sitio, en tres partes: el balance de energía del agua de enfriamiento, el ciclo termodinámico de la planta y la amenaza sísmica del terreno. Los valores usados se clasifican como datos oficiales, cálculos del equipo o supuestos de diseño (Tabla I).

## Demanda eléctrica del municipio

La demanda del municipio se estimó en proporción a su población. Si $P_{nac}$ es la demanda máxima nacional, $N_{mun}$ la población del municipio y $N_{nac}$ la población nacional, la demanda local es

$$P_{loc} = P_{nac}\,\frac{N_{mun}}{N_{nac}}$$

Con la demanda máxima de 1,242 MW registrada el 13 de abril de 2026 [3] y la población del censo de 2024 [1]:

$$P_{loc} = 1242\ \text{MW}\times\frac{108{,}523}{6{,}029{,}976} = 22.36\ \text{MW}$$

La central propuesta tiene 30 MW en cuatro unidades de 7.5 MW. Si una unidad sale de servicio (criterio N-1), quedan 22.5 MW, apenas por encima de la demanda. El 20 de agosto de 2026 la demanda nacional alcanzó un nuevo máximo de 1,301 MW [3], [4], con el que la demanda local sería de 23.41 MW. Para cumplir el criterio N-1 con ese valor se requiere una quinta unidad de 7.5 MW.

Table: TABLA I. Datos principales del estudio

| Parámetro | Valor | Tipo | Ref. |
|---|---|---|---|
| Población de Usulután Norte | 108,523 hab. | Oficial | [1] |
| Demanda máxima nacional | 1,242 MW | Oficial | [3] |
| Potencia eléctrica | 30 MW | Supuesto | — |
| Eficiencia del ciclo | 35 % | Supuesto | [5] |
| Temperatura del embalse | 29 °C | Supuesto | [10] |
| Nivel del embalse | ≈ 47 msnm | Oficial | [6] |
| Caudal disponible en estiaje | 50 m³/s | Supuesto | — |
| Zona sísmica | Zona I, A = 0.40 | Oficial | [13] |

# Viabilidad hídrica

## Calor que debe disipar la planta

La eficiencia de un ciclo térmico es la razón entre la potencia eléctrica $P_e$ y la potencia térmica que entrega el reactor $\dot{Q}_{ent}$ [5]. Con $P_e = 30$ MW y una eficiencia supuesta $\eta = 0.35$:

$$\dot{Q}_{ent} = \frac{P_e}{\eta} = \frac{30\ \text{MW}}{0.35} = 85.71\ \text{MW}$$

Por la primera ley de la termodinámica, el calor que no se convierte en electricidad se rechaza al agua de enfriamiento:

$$\dot{Q}_{rech} = \dot{Q}_{ent} - P_e = 85.71 - 30 = 55.71\ \text{MW}$$

## Caudal de enfriamiento

El calor que absorbe un caudal másico de agua $\dot{m}$ al calentarse $\Delta T$ es $\dot{Q} = \dot{m}\,c_p\,\Delta T$, donde $c_p = 4180$ J/(kg·K) es el calor específico del agua [5]. Despejando el caudal y usando el calentamiento máximo permitido de 5 °C:

$$\dot{m} = \frac{\dot{Q}_{rech}}{c_p\,\Delta T}$$

$$\dot{m} = \frac{55.71\times10^{6}}{4180\times5} = 2666\ \text{kg/s}$$

Como un metro cúbico de agua tiene una masa de 1,000 kg, equivale a 2.67 m³/s. Este es el caudal mínimo si el agua se toma del embalse, pasa una sola vez por el condensador y se devuelve (paso único).

La propuesta adopta, en cambio, una torre de enfriamiento evaporativa, en la que el agua circula en un circuito cerrado y el embalse solo repone lo que se evapora y se purga. El caudal evaporado se obtiene dividiendo el calor rechazado entre el calor latente de vaporización del agua, $h_{fg} \approx 2.43\times10^{6}$ J/kg [5]:

$$\dot{m}_{ev} = \frac{\dot{Q}_{rech}}{h_{fg}} = \frac{55.71\times10^{6}}{2.43\times10^{6}} = 22.9\ \text{kg/s}$$

Con $C = 4$ ciclos de concentración, la reposición total, que incluye las purgas, es:

$$\dot{m}_{rep} = \dot{m}_{ev}\,\frac{C}{C-1} = 22.9\times\frac{4}{3} = 30.5\ \text{kg/s}$$

Esto equivale a unos 0.03 m³/s.

## Efecto térmico sobre el embalse

El embalse mantuvo un nivel estable cercano a 47 msnm durante 2025 y 2026 [6]. Se supone un caudal disponible en estiaje $Q_r = 50$ m³/s. En el caso más exigente, el paso único, si la descarga se mezclara con todo ese caudal, el calentamiento medio sería

$$\Delta T_m = \frac{\dot{Q}_{rech}}{\rho\,Q_r\,c_p} = \frac{55.71\times10^{6}}{1000\times50\times4180} = 0.27\ \text{°C}$$

valor que equivale al 5.33 % del límite de 5 °C. Es un promedio: cerca del punto de descarga el agua estaría más caliente, por lo que un diseño real debe modelar la dispersión de la pluma térmica.

La norma salvadoreña establece que la temperatura del cuerpo receptor debe mantenerse entre 20 y 30 °C o no alterarse en 5 °C [7], y que el agua vertida debe estar entre 20 y 35 °C [8]. Con el embalse a 29 °C, el margen frente al tope de 30 °C es de 1 °C. Con paso único, el agua saldría del condensador a unos 34 °C, por debajo del límite de 35 °C.

## Captación y bombeo

La captación por paso único usa una tubería de acero de diámetro $D = 1.20$ m. La velocidad del agua es el caudal dividido entre el área de la sección:

$$v = \frac{4Q}{\pi D^{2}} = \frac{4\times2.67}{\pi\times1.20^{2}} = 2.36\ \text{m/s}$$

La pérdida de carga en 500 m de tubería es de 2.8 m [9], y la altura total que debe vencer la bomba es $H = 33$ m. La potencia hidráulica de bombeo es

$$P_h = \rho\,g\,Q\,H$$

$$P_h = 1000\times9.81\times2.67\times33 = 863\ \text{kW}$$

Con una bomba de 75 % de eficiencia, el consumo eléctrico sería de unos 1.15 MW, el 3.8 % de la producción de la planta.

## Conclusión hídrica

El recurso hídrico alcanza. La torre de enfriamiento necesita unos 0.03 m³/s y el paso único 2.67 m³/s, ambos muy por debajo de los 50 m³/s supuestos. El resultado queda condicionado a dos cosas: confirmar el caudal de estiaje con datos oficiales de la CEL o del MARN y respetar el tope de 30 °C del cuerpo receptor.

# Viabilidad termodinámica

## Condiciones del sitio

La presión atmosférica disminuye con la altitud $h$ según la fórmula barométrica, donde $P_0 = 101.325$ kPa es la presión al nivel del mar, $M = 0.02896$ kg/mol la masa molar del aire, $R = 8.314$ J/(mol·K) la constante de los gases y $T = 302.15$ K la temperatura del aire. A 47 msnm:

$$P = P_0\,e^{-Mgh/RT}$$

$$\frac{Mgh}{RT} = \frac{0.02896\times9.81\times47}{8.314\times302.15} = 0.00532$$

$$P = 101.325\,e^{-0.00532} = 100.79\ \text{kPa}$$

La temperatura de ebullición a esa presión se obtiene con la ecuación de Clausius-Clapeyron, con $T_0 = 373.15$ K y el calor latente molar $L = 40.66$ kJ/mol [5]:

$$\frac{1}{T_b} = \frac{1}{T_0} - \frac{R}{L}\ln\frac{P}{P_0}$$

$$\frac{1}{T_b} = \frac{1}{373.15} - \frac{8.314}{40{,}660}\ln\frac{100.79}{101.325}$$

$$T_b = 373.00\ \text{K} = 99.85\ \text{°C}$$

El agua hierve prácticamente igual que al nivel del mar, así que la altitud no afecta al ciclo.

## Torre de enfriamiento

La torre se dimensionó para el estiaje de marzo con un escenario conservador: temperatura del aire $T = 35$ °C y humedad relativa $RH = 61$ %. Según la climatología NASA POWER de 2001 a 2025, la media de marzo en el sitio es de 28.7 °C con 55 % de humedad [10]. La temperatura de bulbo húmedo, el límite inferior al que la torre puede enfriar el agua, se calculó con la fórmula empírica de Stull [11], con los ángulos en radianes:

$$T_w = A + B - C + D - 4.686035$$

donde $A = T\arctan(0.151977\sqrt{RH+8.313659})$, $B = \arctan(T+RH)$, $C = \arctan(RH-1.676331)$ y $D = 0.00391838\,RH^{3/2}\arctan(0.023101\,RH)$. Con $T = 35$ °C y $RH = 61$ %:

$$T_w = 28.7\ \text{°C}$$

Con un acercamiento de diseño de 4 °C, la torre entrega el agua a

$$T_{sal} = T_w + 4 = 28.7 + 4 = 32.7\ \text{°C}$$

temperatura suficiente para condensar el vapor a 40 °C.

## Eficiencia y límite de Carnot

Ningún ciclo térmico puede superar la eficiencia de Carnot, que depende solo de la temperatura de la fuente caliente $T_h$ y de la fuente fría $T_c$, en kelvin [5]. Con el vapor a 285 °C y el condensador a 40 °C:

$$\eta_C = 1 - \frac{T_c}{T_h} = 1 - \frac{313.15}{558.15} = 43.9\ \%$$

La eficiencia supuesta de 35 % es menor que este límite y es típica de los reactores de agua ligera [5].

## Dilatación térmica de las tuberías

Una tubería de acero de longitud inicial $L_0$ se alarga $\Delta L = \alpha L_0 \Delta T$ al calentarse, donde $\alpha = 12\times10^{-6}$ K⁻¹ es el coeficiente de dilatación del acero [12]. Al pasar de 29 °C a 285 °C:

$$\Delta L = 12\times10^{-6}\times1\ \text{m}\times256\ \text{K} = 3.07\ \text{mm}$$

Cada metro de tubería se alarga 3.07 mm, por lo que el diseño necesita juntas de expansión y soportes deslizantes.

## Física del reactor

Cada fisión de U-235 libera una energía $E_f$ de unos 200 MeV, es decir, $3.204\times10^{-11}$ J [12]. El número de fisiones por segundo necesario para producir la potencia térmica del reactor es

$$R_f = \frac{\dot{Q}_{ent}}{E_f} = \frac{85.71\times10^{6}}{3.204\times10^{-11}} = 2.68\times10^{18}\ \text{s}^{-1}$$

Es decir, ocurren 2.68 × 10¹⁸ fisiones por segundo.

La masa fisionada en un día ($t = 86{,}400$ s), con la masa molar $M_U = 235$ g/mol y el número de Avogadro $N_A$, es

$$m = \frac{R_f\,t\,M_U}{N_A}$$

$$m = \frac{2.68\times10^{18}\times86{,}400\times235}{6.022\times10^{23}} = 90\ \text{g}$$

Se fisionan unos 90 g de U-235 por día.

## Conclusión termodinámica

El ciclo es físicamente plausible: no viola el límite de Carnot, y la torre funciona incluso en el escenario más desfavorable. Es una verificación física preliminar, no el diseño de un reactor.

# Viabilidad sísmica

## Zonificación sísmica

La Norma Técnica para Diseño por Sismo (NTDS) divide El Salvador en dos zonas [13]. La Zona I, con factor $A = 0.40$, comprende la franja costera al sur de una línea que va de San Antonio Pajonal al río Goascorán. La Zona II, con $A = 0.30$, cubre el resto del país (Fig. 1). El embalse y la presa quedan al sur de esa línea, por lo que Usulután Norte pertenece a la Zona I, la de mayor amenaza sísmica del país.

![Fig. 1. Mapa de zonificación sísmica de El Salvador. Adaptado de [13, p. 17].](fig_ntds.png)

El factor $A$ está pensado para edificaciones convencionales. Para una central nuclear, el Organismo Internacional de Energía Atómica (OIEA) exige además un análisis probabilista de amenaza sísmica (PSHA) específico del sitio [14].

## Fallas activas cercanas

La Tabla II resume las fallas activas cercanas según la base de datos GEM Global Active Faults [15]; su ubicación respecto al embalse se muestra en la Fig. 2. La más próxima es la falla de Berlín, a 5.6 km de la presa.

Table: TABLA II. Fallas activas cercanas al sitio

| Falla | Desliz. (mm/año) | A la presa | Al embalse |
|---|---|---|---|
| Berlín | 7 (4–11) | 5.6 km | 14.7 km |
| Apastepeque | 5 (3–9) | 11.9 km | 20.1 km |
| San Vicente | 5 (3–8) | 26.4 km | 32.9 km |
| San Miguel | — | 34.6 km | 32.1 km |

![Fig. 2. Fallas activas cercanas al Embalse 15 de Septiembre. Elaboración propia con datos de [15].](fig_fallas.png)

Una falla capaz es aquella que puede romper y desplazar la superficie del terreno. En el segmento San Vicente de la Zona de Falla de El Salvador se han identificado al menos siete rupturas superficiales en los últimos 8,000 años [16]. El OIEA pide estudiar una vecindad de al menos 5 km alrededor del sitio y lo considera inadecuado si en ella existe una falla capaz [14]. Mientras no se estudie el terreno del sitio exacto, no puede descartarse esa condición.

## Historial sísmico

La Tabla III resume los sismos más relevantes que han afectado la zona. El sitio está expuesto a dos tipos de fuente: sismos superficiales originados en fallas locales a menos de 25 km, como los de 1936 y 1951 y los enjambres de Berlín, y sismos profundos de la zona de subducción frente a la costa, como el de enero de 2001, que generó aceleraciones de 0.46 g en Berlín [19].

Table: TABLA III. Sismos relevantes en la zona de estudio

| Año | Evento | M | Prof. (km) | Dist. (km) | Ref. |
|---|---|---|---|---|---|
| 1936 | San Vicente | 6.1 | 15 | 13–22 | [17], [18] |
| 1951 | Jucuapa-Chinameca (dos sismos) | 6.0, 6.2 | 10 | 21–23 | [17], [18] |
| 1985 | Enjambre de Berlín | 4.8 | — | 14–29 | [17] |
| 2001 | Subducción frente a la costa (enero) | 7.7 | 60 | 65–75 | [18], [19] |
| 2001 | San Vicente–Cojutepeque (febrero) | 6.6 | 10 | 41–48 | [18] |
| 2025 | Enjambre de Berlín | 3.4 | 1.5 | 15–25 | [20] |
| 2026 | Mercedes Umaña y Alegría | 3.6 | 1–2 | 9–16 | [20] |

## Resonancia

Cada estructura vibra con una frecuencia natural propia que depende de su rigidez $k$ y de su masa $m$ [12], [21]:

$$f_0 = \frac{1}{2\pi}\sqrt{\frac{k}{m}}$$

Cuando la frecuencia del sismo se acerca a $f_0$, la amplitud de la vibración crece mucho; este fenómeno es la resonancia. Los sismos cercanos traen más energía en altas frecuencias, que afectan a estructuras rígidas como tuberías y equipos, mientras que los lejanos traen más energía en bajas frecuencias, que afectan a estructuras altas o flexibles como torres y tanques. Para mitigar el riesgo se diseña con espectros propios del sitio, se aleja $f_0$ de las frecuencias dominantes, se aumenta el amortiguamiento y se usa aislamiento de base en los edificios críticos.

## Conclusión sísmica

El sitio es no apto en las condiciones actuales. Podría considerarse apto con medidas de mitigación solo si se cumplen tres condiciones: que estudios de trincheras y cartografía detallada demuestren que no hay fallas capaces en un radio de 5 km del sitio elegido; que un PSHA específico permita definir el diseño sísmico de la planta; y que se verifique que la presa 15 de Septiembre, de la que depende el agua de enfriamiento, resiste los sismos esperados. Si se encuentra una falla capaz en la vecindad, el sitio queda descartado.

# Prototipo del ciclo Rankine

El prototipo reproduce el ciclo Rankine a pequeña escala. El vapor del generador PASCO acciona una turbina acoplada a un generador eléctrico, y un multímetro mide en vivo el voltaje producido, con el objetivo de alcanzar al menos 1 V. Todas las uniones están aseguradas y el vapor se manipula con guantes térmicos y gafas de protección.

El voltaje inducido en el generador sigue la ley de Faraday, donde $N$ es el número de espiras, $B$ el campo magnético, $A$ el área de la bobina y $\omega$ la velocidad angular [12]:

$$\varepsilon = N\,B\,A\,\omega\,\sin(\omega t)$$

El voltaje aumenta con la velocidad de giro. Si el voltaje medido es menor de 1 V, la causa más probable es un giro lento por fugas de vapor, una boquilla desalineada o fricción en el eje. Se puede mejorar sellando las uniones, reduciendo el diámetro de la boquilla para acelerar el chorro, lubricando el eje o aumentando el número de espiras. La Tabla IV registra los resultados de la demostración.

Table: TABLA IV. Resultados de la demostración del prototipo

| Medición | Resultado |
|---|---|
| Voltaje medido (V) | |
| Modo del multímetro (CC/CA) | |
| Estabilidad de la lectura | |
| Condensador incluido | |

Del prototipo a una planta real se transfiere el método: el mismo ciclo (generador de vapor, turbina, condensador y bomba), las mismas ecuaciones de eficiencia, calor y Carnot, y los mismos criterios de seguridad de sellado y dilatación. Las cifras del prototipo no se transfieren, porque su voltaje, su eficiencia y sus materiales no escalan; la planta se evalúa con los datos de su propio sitio.

# Veredicto final

Table: TABLA V. Resultado por pilar de viabilidad

| Pilar | Resultado | Condición |
|---|---|---|
| Hídrico | Apto | Confirmar el caudal oficial de estiaje |
| Termodinámico | Apto | Diseño detallado del ciclo y de la torre |
| Sísmico | No apto por ahora | Descartar fallas capaces; PSHA y evaluación de la presa |

**Una central nuclear de 30 MW en Usulután Norte no es viable en las condiciones actuales; sería viable únicamente de forma condicionada.** El agua disponible y el ciclo térmico no impiden el proyecto, pero la sismicidad es el factor decisivo (Tabla V). La central solo podría considerarse viable si se confirma el caudal disponible, se descarta una falla capaz cerca del sitio y un estudio sísmico específico demuestra que la planta y la presa pueden diseñarse con seguridad. Además, para cumplir el criterio N-1 con la demanda de 2026, se recomienda ampliar la central a cinco unidades de 7.5 MW.

# Referencias {.unnumbered}

::: {custom-style="Referencias IEEE"}
[1] Banco Central de Reserva de El Salvador, "VII Censo de Población y VI de Vivienda 2024: población total por departamento, municipio y distrito," San Salvador, El Salvador, 2025. [En línea]. Disponible: https://censo2024.bcr.gob.sv/wp-content/uploads/tablas-geoportal/2025/TAB_POB_1.pdf

[2] Comisión Ejecutiva Hidroeléctrica del Río Lempa, "Central Hidroeléctrica 15 de Septiembre," San Salvador, El Salvador. [En línea]. Disponible: https://www.cel.gob.sv/contactenos/

[3] Unidad de Transacciones, "Estadístico mensual," San Salvador, El Salvador, 2026. [En línea]. Disponible: https://www.ut.com.sv/estadistico-mensual

[4] D. Alegría Umanzor, "Demanda eléctrica rompe récord en El Salvador," *El Diario de Hoy*, 23 sep. 2026. [En línea]. Disponible: https://www.elsalvador.com/noticias/nacional/record-demanda-electrica-consumo/1294803/2026/

[5] Y. A. Çengel y M. A. Boles, *Termodinámica*, 9.ª ed. México: McGraw-Hill, 2019.

[6] "Los embalses de El Salvador resisten al calor de El Niño," *Infobae*, 20 jul. 2026. [En línea]. Disponible: https://www.infobae.com/el-salvador/2026/07/20/los-embalses-de-el-salvador-resisten-al-calor-de-el-nino/

[7] Presidencia de la República de El Salvador, "Decreto Ejecutivo N.º 40: Reglamento Especial de Normas Técnicas de Calidad Ambiental," *Diario Oficial*, t. 347, n.º 101, art. 19, 2000. [En línea]. Disponible: https://faolex.fao.org/docs/pdf/els21257.pdf

[8] Organismo Salvadoreño de Reglamentación Técnica, *RTS 13.05.01:24 Agua. Aguas residuales. Parámetros de calidad de aguas residuales para descarga y manejo de lodos residuales*, San Salvador, El Salvador, 2024. [En línea]. Disponible: https://osartec.gob.sv/wp-content/uploads/download-manager-files/RTS-Aguas-Residuales-06-03-2024-LP.pdf

[9] Y. A. Çengel y J. M. Cimbala, *Mecánica de fluidos: fundamentos y aplicaciones*, 4.ª ed. México: McGraw-Hill, 2018.

[10] NASA Langley Research Center, "POWER Project: climatología 2001–2025, 13.702 N, 88.498 O," 2026. [En línea]. Disponible: https://power.larc.nasa.gov/

[11] R. Stull, "Wet-bulb temperature from relative humidity and air temperature," *J. Appl. Meteorol. Climatol.*, vol. 50, no. 11, pp. 2267–2269, 2011, doi: 10.1175/JAMC-D-11-0143.1.

[12] H. D. Young y R. A. Freedman, *Física universitaria*, 14.ª ed. México: Pearson, 2018.

[13] Ministerio de Obras Públicas, *Norma técnica para diseño por sismo y sus comentarios*, San Salvador, El Salvador, 1994. [En línea]. Disponible: https://asp.salud.gob.sv/regulacion/pdf/docexternos/40%20Norma%20tecnica%20para%20diseno%20por%20sismo%20y%20sus%20comentarios.pdf

[14] International Atomic Energy Agency, *Seismic Hazards in Site Evaluation for Nuclear Installations*, IAEA Safety Standards Series SSG-9 (Rev. 1). Viena, Austria: IAEA, 2022. [En línea]. Disponible: https://www-pub.iaea.org/MTCD/Publications/PDF/PUB1950_web.pdf

[15] R. Styron y M. Pagani, "The GEM Global Active Faults Database," *Earthquake Spectra*, vol. 36, no. 1_suppl, pp. 160–180, 2020, doi: 10.1177/8755293020944182.

[16] C. Canora *et al.*, "Paleoseismic analysis of the San Vicente segment of the El Salvador Fault Zone," *Geologica Acta*, vol. 10, no. 2, pp. 103–123, 2012. [En línea]. Disponible: https://revistes.ub.edu/index.php/GEOACTA/article/view/3814

[17] Servicio Nacional de Estudios Territoriales, "Cronología de sismos destructivos en El Salvador," MARN, San Salvador, El Salvador. [En línea]. Disponible: https://www.snet.gob.sv/Geologia/Sismologia/1crono.htm

[18] U.S. Geological Survey, "Earthquake Catalog (ANSS ComCat)," 2026. [En línea]. Disponible: https://earthquake.usgs.gov/earthquakes/search/

[19] J. J. Bommer *et al.*, "The El Salvador earthquakes of January and February 2001: context, characteristics and implications for seismic risk," *Soil Dyn. Earthq. Eng.*, vol. 22, no. 5, pp. 389–418, 2002, doi: 10.1016/S0267-7261(02)00024-6.

[20] Ministerio de Medio Ambiente y Recursos Naturales, "Catálogo sísmico," San Salvador, El Salvador, 2026. [En línea]. Disponible: https://mapas.snet.gob.sv/catalogosismico/

[21] S. J. Ling, J. Sanny y W. Moebs, *University Physics*, vol. 1, sec. 15.6. Houston, TX, EE. UU.: OpenStax, 2016. [En línea]. Disponible: https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations
:::
