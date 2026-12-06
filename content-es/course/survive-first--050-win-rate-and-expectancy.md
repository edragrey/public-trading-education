---
title: "La tasa de acierto no lo es todo: la expectativa"
module: survive-first
order: 60
summary: Por qué una estrategia que gana la mayoría de las veces aún puede perder dinero, y el único número que te dice si de verdad funciona.
date: 2026-11-21
needs: think-in-probabilities, risk-and-reward
---

«¡Esta estrategia gana el 80 % de las veces!» es una de las frases más habituales en las redes sociales de trading. Suena genial. Por sí sola, no te dice casi nada. Esta lección muestra por qué y qué mirar en su lugar.

## Primero, dos palabras

La **tasa de acierto** (win rate) es la proporción de tus operaciones que ganan dinero. 6 ganadoras de 10 operaciones es una tasa de acierto del 60 %.

La **expectativa** (expectancy) es lo que ganas o pierdes **de media por operación**, a lo largo de muchas operaciones. Combina con qué frecuencia ganas y cuánto ganas y pierdes.

## La cuenta

**Expectativa = (tasa de acierto × ganancia media) − (tasa de fallo × pérdida media)**

La tasa de fallo es simplemente el 100 % menos la tasa de acierto.

## Dos traders hipotéticos

> **Ejemplo hipotético.** Ambos traders son inventados, pero la aritmética es exacta. Se dejan fuera las comisiones.

El **trader A** gana el **80 %** de las operaciones. Ganancia media: **10 $**. Pérdida media: **50 $**.

- 0,8 × 10 $ = 8 $ que entran
- 0,2 × 50 $ = 10 $ que salen
- Expectativa: **−2 $ por operación**. En 100 operaciones, aproximadamente **−200 $**.

El **trader B** gana solo el **40 %** de las operaciones. Ganancia media: **30 $**. Pérdida media: **10 $**.

- 0,4 × 30 $ = 12 $ que entran
- 0,6 × 10 $ = 6 $ que salen
- Expectativa: **+6 $ por operación**. En 100 operaciones, aproximadamente **+600 $**.

| | Tasa de acierto | Ganancia media | Pérdida media | Por operación, de media |
| --- | --- | --- | --- | --- |
| Trader A | 80 % | 10 $ | 50 $ | **−2 $** |
| Trader B | 40 % | 30 $ | 10 $ | **+6 $** |

El trader A siente que acierta casi todos los días y pierde dinero poco a poco. El trader B se equivoca casi todos los días y lo gana poco a poco.

<div class="calc" data-calc="expectancy">
  <p class="calc-row"><label>Gano el <input data-in="win" type="number" min="0" max="100" step="1" value="40" inputmode="decimal">% de las operaciones</label></p>
  <p class="calc-row"><label>Mi ganancia media es de $<input data-in="avgwin" type="number" min="0" step="any" value="30" inputmode="decimal"></label></p>
  <p class="calc-row"><label>Mi pérdida media es de $<input data-in="avgloss" type="number" min="0" step="any" value="10" inputmode="decimal"></label></p>
  <p class="calc-out">De media gano <strong data-out="exp">$6</strong> por operación. En 100 operaciones son unos <b data-out="hundred">$600</b>.</p>
  <p class="calc-verdict" data-out="verdict"></p>
</div>

```viz
{
 "type": "chart",
 "x": "index",
 "padRight": 118,
 "compact": {
  "padRight": 100,
  "padLeft": 52
 },
 "xTicks": [
  {
   "x": 0,
   "label": "0"
  },
  {
   "x": 50,
   "label": "50"
  },
  {
   "x": 100,
   "label": "100"
  }
 ],
 "xLabel": "Operaciones",
 "y": {
  "unit": "$",
  "min": -270,
  "max": 650,
  "ticks": 6
 },
 "title": "El trader A acierta más. El trader B gana dinero.",
 "alt": "Animación: total acumulado en 100 operaciones simuladas. El trader A gana el 80 % de las operaciones, 10 $ cada una, pero pierde 50 $ cuando falla, y termina cerca de −200 $. El trader B gana el 40 %, 30 $ cada una, pierde 10 $ cuando falla, y termina cerca de +600 $.",
 "levels": [
  {
   "y": 0,
   "tone": "muted",
   "dash": false
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 0],
    [1, -50],
    [2, -40],
    [3, -30],
    [4, -20],
    [5, -10],
    [6, 0],
    [7, -50],
    [8, -40],
    [9, -30],
    [10, -20],
    [11, -10],
    [12, 0],
    [13, -50],
    [14, -40],
    [15, -90],
    [16, -140],
    [17, -190],
    [18, -180],
    [19, -170],
    [20, -160],
    [21, -210],
    [22, -200],
    [23, -190],
    [24, -180],
    [25, -170],
    [26, -160],
    [27, -150],
    [28, -140],
    [29, -130],
    [30, -120],
    [31, -110],
    [32, -100],
    [33, -90],
    [34, -80],
    [35, -70],
    [36, -60],
    [37, -110],
    [38, -100],
    [39, -90],
    [40, -80],
    [41, -130],
    [42, -120],
    [43, -110],
    [44, -100],
    [45, -90],
    [46, -80],
    [47, -70],
    [48, -60],
    [49, -50],
    [50, -40],
    [51, -90],
    [52, -80],
    [53, -70],
    [54, -60],
    [55, -50],
    [56, -40],
    [57, -30],
    [58, -80],
    [59, -70],
    [60, -60],
    [61, -50],
    [62, -40],
    [63, -90],
    [64, -80],
    [65, -70],
    [66, -60],
    [67, -50],
    [68, -40],
    [69, -30],
    [70, -20],
    [71, -70],
    [72, -60],
    [73, -50],
    [74, -40],
    [75, -30],
    [76, -20],
    [77, -10],
    [78, -60],
    [79, -50],
    [80, -40],
    [81, -30],
    [82, -20],
    [83, -70],
    [84, -60],
    [85, -50],
    [86, -40],
    [87, -30],
    [88, -20],
    [89, -70],
    [90, -60],
    [91, -50],
    [92, -40],
    [93, -30],
    [94, -80],
    [95, -130],
    [96, -180],
    [97, -170],
    [98, -220],
    [99, -210],
    [100, -200]
   ],
   "tone": "loss",
   "step": 1,
   "end": "A: −200 $"
  },
  {
   "kind": "line",
   "data": [
    [0, 0],
    [1, 30],
    [2, 20],
    [3, 10],
    [4, 40],
    [5, 70],
    [6, 60],
    [7, 50],
    [8, 80],
    [9, 70],
    [10, 60],
    [11, 90],
    [12, 120],
    [13, 110],
    [14, 140],
    [15, 170],
    [16, 200],
    [17, 190],
    [18, 180],
    [19, 170],
    [20, 160],
    [21, 150],
    [22, 140],
    [23, 170],
    [24, 160],
    [25, 150],
    [26, 140],
    [27, 130],
    [28, 120],
    [29, 110],
    [30, 140],
    [31, 130],
    [32, 120],
    [33, 110],
    [34, 140],
    [35, 170],
    [36, 200],
    [37, 230],
    [38, 220],
    [39, 210],
    [40, 200],
    [41, 190],
    [42, 180],
    [43, 170],
    [44, 160],
    [45, 150],
    [46, 180],
    [47, 210],
    [48, 240],
    [49, 270],
    [50, 300],
    [51, 290],
    [52, 280],
    [53, 270],
    [54, 260],
    [55, 250],
    [56, 280],
    [57, 310],
    [58, 300],
    [59, 290],
    [60, 320],
    [61, 310],
    [62, 300],
    [63, 330],
    [64, 320],
    [65, 350],
    [66, 380],
    [67, 410],
    [68, 440],
    [69, 430],
    [70, 420],
    [71, 410],
    [72, 400],
    [73, 430],
    [74, 460],
    [75, 450],
    [76, 440],
    [77, 470],
    [78, 460],
    [79, 450],
    [80, 440],
    [81, 430],
    [82, 420],
    [83, 410],
    [84, 400],
    [85, 390],
    [86, 420],
    [87, 410],
    [88, 400],
    [89, 430],
    [90, 420],
    [91, 450],
    [92, 480],
    [93, 510],
    [94, 540],
    [95, 530],
    [96, 560],
    [97, 590],
    [98, 580],
    [99, 570],
    [100, 600]
   ],
   "tone": "gain",
   "step": 2,
   "end": "B: +600 $"
  }
 ],
 "steps": [
  {
   "note": "**El trader A** gana 80 operaciones de 100, pero cada pérdida le cuesta cinco aciertos. Total: **−200 $**."
  },
  {
   "note": "**El trader B** solo gana 40, pero cada acierto paga tres pérdidas. Total: **+600 $**."
  }
 ],
 "provenance": {
  "constructed": true,
  "text": "Ejemplo construido: operaciones simuladas con resultados inventados, no reales."
 }
}
```

## Por qué las tasas de acierto altas son tan tentadoras

Ganar sienta bien y perder sienta mal. Así que es natural tomar beneficios rápido (muchas ganancias pequeñas) y mantener las perdedoras esperando que vuelvan (unas pocas pérdidas grandes). Ese es exactamente el patrón del trader A. Un stop (la lección de stops) y un objetivo planificado (la lección de riesgo y beneficio) son lo que evita que se cuele.

## La letra pequeña honesta

- **Necesitas muchas operaciones.** Diez operaciones te dicen muy poco. La expectativa solo empieza a significar algo tras 30, 50 o más, todas anotadas con honestidad.
- **El pasado no es una promesa.** Incluso una buena expectativa en 100 operaciones puede cambiar cuando cambia el mercado.
- **Las comisiones cuentan.** Réstalas de tu ganancia media y súmalas a tu pérdida media (la lección de costes ocultos). Una pequeña expectativa positiva puede volverse negativa al incluirlas.

## Errores comunes

- Perseguir una tasa de acierto alta ignorando lo grandes que son las pérdidas.
- Juzgar la expectativa a partir de un puñado de operaciones.
- Olvidar incluir los costes en el cálculo.

## Profundiza

<details><summary>La expectativa en R</summary><p>Mide los resultados en R (unidades de lo que arriesgaste). Expectativa = (tasa de acierto × ganancia media en R) − (tasa de fallo × pérdida media en R). Te permite comparar estrategias con tamaños distintos.</p></details>

## Compruébalo tú

<details><summary>1. Una estrategia gana el 90 % de las veces. ¿Es rentable?</summary><p>No puedes saberlo. También necesitas la ganancia media y la pérdida media. Una sola pérdida grande puede borrar muchas ganancias pequeñas.</p></details>

<details><summary>2. Tasa de acierto del 50 %, ganancia media de 20 $, pérdida media de 10 $. ¿Cuál es la expectativa?</summary><p>(0,5 × 20 $) − (0,5 × 10 $) = 10 $ − 5 $ = +5 $ por operación.</p></details>

<details><summary>3. ¿Por qué 10 operaciones no bastan para conocer tu expectativa?</summary><p>Porque en pocas operaciones domina la suerte. Hacen falta muchas operaciones para que la media se asiente y signifique algo.</p></details>

<details><summary>4. Tasa de acierto del 35 %, ganancia media de 3R, pérdida media de 1R. ¿Expectativa?</summary><p>0,35 × 3 − 0,65 × 1 = +0,40R.</p></details>

<details><summary>5. Tasa de acierto del 80 %, ganancia media de 0,2R, pérdida media de 1R. ¿Expectativa?</summary><p>0,8 × 0,2 − 0,2 × 1 = −0,04R, ligeramente negativa pese a ganar la mayoría de las operaciones.</p></details>

## Pruébalo (sin dinero real)

Si has operado antes, revisa tus últimas 10 a 20 operaciones, incluso las simuladas. Cuenta las ganadoras y las perdedoras y calcula la media de cada una. Ponlas en la calculadora. Si no has operado, ten esta lección presente para la lección del diario más adelante.

**Idea clave:** Con qué frecuencia ganas importa menos que cuánto ganas y pierdes. La expectativa junta las dos cosas.
