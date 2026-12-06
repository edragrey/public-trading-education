---
title: "El volumen en un gráfico: confirmar o dudar de un movimiento"
module: read-the-market
order: 45
section: The chart
summary: Cómo leer las barras de volumen bajo un gráfico, qué te dice un movimiento con mucho volumen y de qué te pide dudar uno con poco volumen.
date: 2026-11-26
needs: volume-and-liquidity
---

El precio te dice **dónde** se movió un mercado. El **volumen** te dice **cuánta gente** participó. Un movimiento al que se unió mucha gente suele ser más creíble que uno empujado por unos pocos.

## Primero, dos palabras

El **volumen** es cuánto se negoció en un periodo: monedas, acciones o dólares que cambian de manos. Los gráficos lo muestran como barras en la parte inferior.

La **confirmación** significa que el volumen coincide con el movimiento del precio, lo que lo hace más creíble.

## Qué muestran las barras de volumen

Cada barra está bajo una vela. Una barra alta significa muchas operaciones en ese periodo; una baja, pocas. Compara las barras con lo **normal reciente**, no con un número fijo.

## Confirmar un movimiento

> **Ejemplo hipotético.** Una moneda pasa semanas en un rango con volumen bajo y tranquilo. Entonces cierra por encima del techo del rango en una vela con **tres veces el volumen habitual**. Mucha gente se unió a la ruptura, así que es más creíble que una ruptura con poco volumen.

- **Ruptura con mucho volumen:** más creíble.
- **Tendencia que avanza con volumen creciente:** participación sana.

## Dudar de un movimiento

- **Ruptura con poco volumen:** poca gente detrás, así que puede fallar y volver.
- **El precio marca un nuevo máximo pero con menos volumen que en el máximo anterior:** menos gente persigue. Puede estar cansándose.
- **Un enorme pico de volumen al final de una larga subida:** a veces es señal de euforia cerca de un techo, pero es solo una pista.

```viz
{
 "type": "chart",
 "height": 200,
 "padRight": 18,
 "compact": {
  "padLeft": 56
 },
 "title": "Bitcoin real: precio, de octubre al 5 de diciembre de 2026",
 "alt": "Cierres diarios de bitcoin del 1 de octubre al 5 de diciembre de 2026, que caen de unos 85.000 $ a unos 43.100 $, con una caída brusca el 3 y el 4 de diciembre.",
 "y": {
  "min": 40000,
  "max": 90000,
  "unit": "$",
  "ticks": 3
 },
 "series": [
  {
   "kind": "line",
   "data": [
    ["2026-10-01", 84877.4],
    ["2026-10-02", 84518.9],
    ["2026-10-03", 84754.9],
    ["2026-10-04", 86525.1],
    ["2026-10-05", 85759.7],
    ["2026-10-06", 85553.9],
    ["2026-10-07", 83323.0],
    ["2026-10-08", 81760.0],
    ["2026-10-09", 82626.6],
    ["2026-10-10", 82985.1],
    ["2026-10-11", 83760.4],
    ["2026-10-12", 81853.1],
    ["2026-10-13", 83172.2],
    ["2026-10-14", 81682.6],
    ["2026-10-15", 82232.4],
    ["2026-10-16", 81617.5],
    ["2026-10-17", 81489.4],
    ["2026-10-18", 82109.3],
    ["2026-10-19", 81943.8],
    ["2026-10-20", 83026.9],
    ["2026-10-21", 84097.6],
    ["2026-10-22", 81417.0],
    ["2026-10-23", 81188.2],
    ["2026-10-24", 80880.9],
    ["2026-10-25", 80157.0],
    ["2026-10-26", 80146.0],
    ["2026-10-27", 80907.5],
    ["2026-10-28", 81350.9],
    ["2026-10-29", 78007.2],
    ["2026-10-30", 77306.1],
    ["2026-10-31", 77532.2],
    ["2026-11-01", 78342.5],
    ["2026-11-02", 76809.0],
    ["2026-11-03", 77454.2],
    ["2026-11-04", 80508.0],
    ["2026-11-05", 76087.4],
    ["2026-11-06", 75848.1],
    ["2026-11-07", 75868.0],
    ["2026-11-08", 74846.4],
    ["2026-11-09", 75361.9],
    ["2026-11-10", 73795.8],
    ["2026-11-11", 74018.6],
    ["2026-11-12", 71461.0],
    ["2026-11-13", 68311.1],
    ["2026-11-14", 64155.0],
    ["2026-11-15", 65348.3],
    ["2026-11-16", 64879.4],
    ["2026-11-17", 64947.8],
    ["2026-11-18", 63070.6],
    ["2026-11-19", 61984.8],
    ["2026-11-20", 58952.7],
    ["2026-11-21", 60213.4],
    ["2026-11-22", 61268.8],
    ["2026-11-23", 61272.8],
    ["2026-11-24", 59827.3],
    ["2026-11-25", 60458.1],
    ["2026-11-26", 60574.4],
    ["2026-11-27", 59922.9],
    ["2026-11-28", 59374.2],
    ["2026-11-29", 60009.0],
    ["2026-11-30", 59616.0],
    ["2026-12-01", 59690.4],
    ["2026-12-02", 58934.2],
    ["2026-12-03", 52847.0],
    ["2026-12-04", 45492.2],
    ["2026-12-05", 43078.9]
   ],
   "tone": "ink"
  }
 ],
 "provenance": {
  "sources": "@btc-daily-2026",
  "note": "BTC en USDT, cierres diarios (UTC), valores de OKX. "
 }
}
```

```viz
{
 "type": "chart",
 "height": 200,
 "padRight": 18,
 "compact": {
  "padLeft": 56
 },
 "title": "…y su volumen diario en OKX",
 "alt": "Volumen diario de bitcoin en OKX del 1 de octubre al 5 de diciembre de 2026. La mayoría de los días son unos pocos cientos de millones de USDT. El 3 y el 4 de diciembre el volumen salta a unos 2700 y 2500 millones.",
 "yLabel": "Millones de USDT",
 "y": {
  "min": 0,
  "max": 3000,
  "ticks": 4
 },
 "series": [
  {
   "kind": "columns",
   "data": [
    ["2026-10-01", 551.3],
    ["2026-10-02", 883.8],
    ["2026-10-03", 218.8],
    ["2026-10-04", 194.2],
    ["2026-10-05", 498.5],
    ["2026-10-06", 395.8],
    ["2026-10-07", 537.1],
    ["2026-10-08", 842.7],
    ["2026-10-09", 376.2],
    ["2026-10-10", 152.1],
    ["2026-10-11", 156.6],
    ["2026-10-12", 499.7],
    ["2026-10-13", 499.3],
    ["2026-10-14", 514.7],
    ["2026-10-15", 695.6],
    ["2026-10-16", 481.1],
    ["2026-10-17", 107.6],
    ["2026-10-18", 277.7],
    ["2026-10-19", 403.5],
    ["2026-10-20", 408.2],
    ["2026-10-21", 580.4],
    ["2026-10-22", 506.0],
    ["2026-10-23", 294.7],
    ["2026-10-24", 299.6],
    ["2026-10-25", 173.9],
    ["2026-10-26", 348.6],
    ["2026-10-27", 284.2],
    ["2026-10-28", 395.2],
    ["2026-10-29", 755.8],
    ["2026-10-30", 1273.8],
    ["2026-10-31", 273.3],
    ["2026-11-01", 289.9],
    ["2026-11-02", 497.5],
    ["2026-11-03", 476.5],
    ["2026-11-04", 863.1],
    ["2026-11-05", 1178.1],
    ["2026-11-06", 608.4],
    ["2026-11-07", 156.5],
    ["2026-11-08", 394.9],
    ["2026-11-09", 555.9],
    ["2026-11-10", 690.9],
    ["2026-11-11", 518.1],
    ["2026-11-12", 612.2],
    ["2026-11-13", 1110.5],
    ["2026-11-14", 1007.9],
    ["2026-11-15", 871.5],
    ["2026-11-16", 720.5],
    ["2026-11-17", 503.9],
    ["2026-11-18", 526.3],
    ["2026-11-19", 501.7],
    ["2026-11-20", 1362.9],
    ["2026-11-21", 1117.7],
    ["2026-11-22", 465.1],
    ["2026-11-23", 931.4],
    ["2026-11-24", 459.8],
    ["2026-11-25", 581.3],
    ["2026-11-26", 265.9],
    ["2026-11-27", 564.6],
    ["2026-11-28", 175.7],
    ["2026-11-29", 279.1],
    ["2026-11-30", 449.9],
    ["2026-12-01", 488.5],
    ["2026-12-02", 305.4],
    ["2026-12-03", 2697.2],
    ["2026-12-04", 2472.2],
    ["2026-12-05", 1847.0]
   ],
   "tone": "blue"
  }
 ],
 "caption": "El 3 y el 4 de diciembre el precio cayó de unos 58.900 $ a unos 45.500 $, con unas cuatro veces el volumen diario medio de noviembre. Mucha gente participó en ese movimiento. No dice nada de lo que vino después.",
 "provenance": {
  "sources": "@btc-daily-2026",
  "note": "BTC en USDT, cierres diarios (UTC), valores de OKX. El volumen es solo del mercado BTC-USDT de OKX, no de todos los exchanges."
 }
}
```

## Retrocesos

En una tendencia alcista sana, las bajadas suelen tener **menos** volumen que las subidas. Pocos vendedores se unen a la bajada. Una bajada con **mucho** volumen plantea una pregunta más difícil.

## Los límites honestos

- El volumen es una pista, no una señal. Un movimiento con mucho volumen puede fallar igualmente.
- En cripto, el volumen puede reportarse de forma distinta en cada exchange, y parte es falso (la lección de volumen y liquidez lo explica).
- El volumen tiene ritmos diarios: suele ser menor en horas tranquilas. Compara lo comparable.

## Errores comunes

- Leer el volumen sin compararlo con las barras recientes.
- Tratar una sola barra alta como una señal por sí sola.
- Fiarte de cifras de volumen de lugares desconocidos.

## Para profundizar

<details><summary>Por qué ayuda el volumen</summary><p>El precio lo fijan quienes operan. Más participantes hacen más difícil explicar un movimiento como el empujón de una sola persona. Por eso un movimiento con participación amplia suele ser más fiable.</p></details>

## Compruébalo tú mismo

<details><summary>1. ¿Qué mide el volumen?</summary><p>Cuánto se negoció en un periodo.</p></details>

<details><summary>2. Una ruptura con muy poco volumen. ¿Qué debes pensar?</summary><p>Ser prudente. Hay poca gente detrás, así que puede fallar.</p></details>

<details><summary>3. ¿Un nuevo máximo con menos volumen que el anterior?</summary><p>Menos gente persigue. Puede estar cansándose, pero es solo una pista.</p></details>

<details><summary>4. ¿Con qué debes comparar una barra de volumen?</summary><p>Con lo normal reciente, no con un número fijo.</p></details>

<details><summary>5. ¿Puede fallar una ruptura con mucho volumen?</summary><p>Sí. El volumen es una pista, no una garantía.</p></details>

## Pruébalo (sin dinero real)

En un gráfico diario, busca una ruptura por encima de un rango. Mira la barra de volumen bajo ella y compárala con las diez anteriores.

**Idea clave:** el volumen muestra cuánta gente se unió a un movimiento, así que uno con volumen fuerte es más creíble que uno con poco volumen.
