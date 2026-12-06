---
title: "Momentum y el RSI, en palabras sencillas"
module: read-the-market
order: 50
summary: El momentum pregunta con qué rapidez se mueve el precio, no solo dónde está. El RSI es una forma popular de medirlo, con límites reales.
date: 2026-11-21
section: The chart
needs: moving-averages
---

El precio puede subir rápido o despacio. El **momentum** es la rapidez y la constancia con que se mueve. Los indicadores de momentum se dibujan debajo del gráfico.

## Qué es el RSI

El **Índice de Fuerza Relativa (RSI)** es una línea que se mueve entre **0 y 100**. Compara los movimientos recientes al alza con los movimientos recientes a la baja, normalmente en 14 velas.

- Sobre todo subidas: el RSI está alto.
- Sobre todo bajadas: está bajo.

## La lectura habitual

- Por encima de **70**: se dice «sobrecomprado».
- Por debajo de **30**: se dice «sobrevendido».

Esos nombres engañan. No significan que el precio esté demasiado alto o demasiado bajo, ni que se avecine un giro. En una tendencia fuerte, el RSI puede estar por encima de 70 durante mucho tiempo.

> **Ejemplo hipotético.** Una moneda sube durante dos semanas y el RSI se queda en 78. Un principiante vende porque está «sobrecomprada». La moneda sigue subiendo otro 30 %. El RSI le decía que el movimiento era fuerte, no que hubiera terminado.

```viz
{
 "type": "chart",
 "height": 240,
 "padRight": 18,
 "compact": {
  "padLeft": 40,
  "marks": []
 },
 "title": "RSI real de bitcoin (14 días), de junio al 5 de diciembre de 2026",
 "alt": "RSI de 14 días de bitcoin. Sube por encima de 70 el 19 de agosto, mientras el precio sigue subiendo hasta el 21 de septiembre. Cae por debajo de 30 el 12 de noviembre, y el precio sigue cayendo hasta el 5 de diciembre, cuando el RSI está en torno a 11.",
 "y": {
  "min": 0,
  "max": 100,
  "ticks": 6
 },
 "levels": [
  {
   "y": 70,
   "tone": "muted",
   "label": "70: «sobrecompra»",
   "align": "left"
  },
  {
   "y": 30,
   "tone": "muted",
   "label": "30: «sobreventa»",
   "align": "center",
   "below": true
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    ["2026-06-01", 30.6],
    ["2026-06-02", 22.0],
    ["2026-06-03", 18.8],
    ["2026-06-04", 18.5],
    ["2026-06-05", 15.7],
    ["2026-06-06", 15.5],
    ["2026-06-07", 26.6],
    ["2026-06-08", 26.3],
    ["2026-06-09", 24.2],
    ["2026-06-10", 23.9],
    ["2026-06-11", 33.1],
    ["2026-06-12", 33.0],
    ["2026-06-13", 36.7],
    ["2026-06-14", 41.7],
    ["2026-06-15", 43.9],
    ["2026-06-16", 42.0],
    ["2026-06-17", 38.8],
    ["2026-06-18", 35.0],
    ["2026-06-19", 37.5],
    ["2026-06-20", 40.7],
    ["2026-06-21", 38.0],
    ["2026-06-22", 41.0],
    ["2026-06-23", 37.4],
    ["2026-06-24", 33.4],
    ["2026-06-25", 30.6],
    ["2026-06-26", 32.1],
    ["2026-06-27", 31.9],
    ["2026-06-28", 30.8],
    ["2026-06-29", 34.4],
    ["2026-06-30", 30.3],
    ["2026-07-01", 37.3],
    ["2026-07-02", 43.8],
    ["2026-07-03", 47.8],
    ["2026-07-04", 49.9],
    ["2026-07-05", 51.7],
    ["2026-07-06", 53.2],
    ["2026-07-07", 50.4],
    ["2026-07-08", 46.2],
    ["2026-07-09", 50.1],
    ["2026-07-10", 53.7],
    ["2026-07-11", 52.2],
    ["2026-07-12", 52.0],
    ["2026-07-13", 45.8],
    ["2026-07-14", 56.3],
    ["2026-07-15", 55.1],
    ["2026-07-16", 51.2],
    ["2026-07-17", 51.7],
    ["2026-07-18", 55.2],
    ["2026-07-19", 54.7],
    ["2026-07-20", 56.8],
    ["2026-07-21", 61.5],
    ["2026-07-22", 59.1],
    ["2026-07-23", 53.9],
    ["2026-07-24", 49.6],
    ["2026-07-25", 50.6],
    ["2026-07-26", 55.1],
    ["2026-07-27", 47.7],
    ["2026-07-28", 48.4],
    ["2026-07-29", 48.7],
    ["2026-07-30", 52.5],
    ["2026-07-31", 44.2],
    ["2026-08-01", 43.9],
    ["2026-08-02", 47.7],
    ["2026-08-03", 47.5],
    ["2026-08-04", 50.4],
    ["2026-08-05", 53.2],
    ["2026-08-06", 51.4],
    ["2026-08-07", 54.4],
    ["2026-08-08", 54.6],
    ["2026-08-09", 54.2],
    ["2026-08-10", 48.4],
    ["2026-08-11", 46.2],
    ["2026-08-12", 45.6],
    ["2026-08-13", 45.5],
    ["2026-08-14", 42.8],
    ["2026-08-15", 43.2],
    ["2026-08-16", 42.0],
    ["2026-08-17", 54.3],
    ["2026-08-18", 55.6],
    ["2026-08-19", 73.5],
    ["2026-08-20", 80.4],
    ["2026-08-21", 86.0],
    ["2026-08-22", 80.1],
    ["2026-08-23", 80.9],
    ["2026-08-24", 82.2],
    ["2026-08-25", 80.0],
    ["2026-08-26", 80.6],
    ["2026-08-27", 82.1],
    ["2026-08-28", 70.8],
    ["2026-08-29", 71.5],
    ["2026-08-30", 69.0],
    ["2026-08-31", 70.8],
    ["2026-09-01", 65.7],
    ["2026-09-02", 65.3],
    ["2026-09-03", 73.0],
    ["2026-09-04", 66.5],
    ["2026-09-05", 66.8],
    ["2026-09-06", 67.9],
    ["2026-09-07", 62.7],
    ["2026-09-08", 60.1],
    ["2026-09-09", 59.5],
    ["2026-09-10", 52.8],
    ["2026-09-11", 54.9],
    ["2026-09-12", 55.1],
    ["2026-09-13", 53.3],
    ["2026-09-14", 57.8],
    ["2026-09-15", 48.3],
    ["2026-09-16", 50.2],
    ["2026-09-17", 51.0],
    ["2026-09-18", 63.5],
    ["2026-09-19", 64.3],
    ["2026-09-20", 64.0],
    ["2026-09-21", 73.8],
    ["2026-09-22", 72.2],
    ["2026-09-23", 65.5],
    ["2026-09-24", 65.5],
    ["2026-09-25", 64.3],
    ["2026-09-26", 65.0],
    ["2026-09-27", 65.1],
    ["2026-09-28", 60.9],
    ["2026-09-29", 61.3],
    ["2026-09-30", 61.1],
    ["2026-10-01", 64.8],
    ["2026-10-02", 63.0],
    ["2026-10-03", 63.7],
    ["2026-10-04", 68.6],
    ["2026-10-05", 64.5],
    ["2026-10-06", 63.4],
    ["2026-10-07", 52.9],
    ["2026-10-08", 47.1],
    ["2026-10-09", 50.4],
    ["2026-10-10", 51.7],
    ["2026-10-11", 54.5],
    ["2026-10-12", 47.2],
    ["2026-10-13", 52.0],
    ["2026-10-14", 46.8],
    ["2026-10-15", 48.8],
    ["2026-10-16", 46.7],
    ["2026-10-17", 46.2],
    ["2026-10-18", 48.8],
    ["2026-10-19", 48.2],
    ["2026-10-20", 52.7],
    ["2026-10-21", 56.8],
    ["2026-10-22", 46.1],
    ["2026-10-23", 45.3],
    ["2026-10-24", 44.2],
    ["2026-10-25", 41.7],
    ["2026-10-26", 41.7],
    ["2026-10-27", 45.5],
    ["2026-10-28", 47.6],
    ["2026-10-29", 36.1],
    ["2026-10-30", 34.2],
    ["2026-10-31", 35.4],
    ["2026-11-01", 39.5],
    ["2026-11-02", 34.9],
    ["2026-11-03", 38.2],
    ["2026-11-04", 50.7],
    ["2026-11-05", 38.5],
    ["2026-11-06", 38.0],
    ["2026-11-07", 38.1],
    ["2026-11-08", 35.7],
    ["2026-11-09", 37.8],
    ["2026-11-10", 34.1],
    ["2026-11-11", 35.1],
    ["2026-11-12", 29.6],
    ["2026-11-13", 24.5],
    ["2026-11-14", 19.7],
    ["2026-11-15", 24.3],
    ["2026-11-16", 23.7],
    ["2026-11-17", 24.0],
    ["2026-11-18", 21.7],
    ["2026-11-19", 20.4],
    ["2026-11-20", 17.4],
    ["2026-11-21", 22.5],
    ["2026-11-22", 26.6],
    ["2026-11-23", 26.6],
    ["2026-11-24", 24.6],
    ["2026-11-25", 27.2],
    ["2026-11-26", 27.7],
    ["2026-11-27", 26.6],
    ["2026-11-28", 25.7],
    ["2026-11-29", 28.8],
    ["2026-11-30", 28.0],
    ["2026-12-01", 28.4],
    ["2026-12-02", 26.8],
    ["2026-12-03", 17.9],
    ["2026-12-04", 12.5],
    ["2026-12-05", 11.3]
   ],
   "tone": "blue"
  }
 ],
 "marks": [
  {
   "x": "2026-08-19",
   "y": 74,
   "dir": "down",
   "len": 12,
   "label": "19 ago: por encima de 70",
   "anchor": "end"
  },
  {
   "x": "2026-11-12",
   "y": 29,
   "dir": "down",
   "len": 44,
   "label": "12 nov: por debajo de 30",
   "anchor": "end"
  }
 ],
 "caption": "«Sobrecompra» desde el 19 de agosto, cerca de 69.300 $: después el precio subió un 25 % más, hasta 86.600 $ el 21 de septiembre. «Sobreventa» desde el 12 de noviembre, cerca de 71.500 $: después el precio cayó un 40 % más, hasta 43.100 $ el 5 de diciembre.",
 "provenance": {
  "sources": "@btc-daily-2026",
  "note": "BTC en USDT, cierres diarios (UTC), valores de OKX. RSI (14, suavizado de Wilder) calculado por nosotros a partir de esos cierres."
 }
}
```

## Formas más útiles de usarlo

- **Fuerza de la tendencia:** muchos traders leen un RSI que se mantiene sobre todo por encima de 50 como momentum alcista, y por debajo de 50 como bajista.
- **Divergencia:** el precio hace un nuevo máximo pero el RSI no. Indica que el impulso se debilita. Es una pista, no una señal para actuar por sí sola.

## Reglas generales con límites honestos

- El RSI se deriva del precio. No aporta información nueva; es otra forma de verlo.
- Funciona mejor como **contexto**, combinado con la estructura y un stop.
- Como cualquier indicador, a menudo se equivoca, y por eso operas con tamaño pequeño y usas stops.

## Errores comunes

- Vender solo porque el RSI llegó a 70, o comprar porque llegó a 30.
- Buscar divergencias por todas partes.
- Usar muchos indicadores que dicen todos lo mismo.

## Profundiza

<details><summary>Otras herramientas de momentum</summary><p>También verás los indicadores <strong>MACD</strong> y <strong>estocástico</strong>. Se construyen con el mismo historial de precios de maneras distintas, así que a menudo coinciden. Aprende uno bien en lugar de coleccionar muchos.</p></details>

## Compruébalo tú

<details><summary>1. ¿En qué rango se mueve el RSI?</summary><p>De 0 a 100.</p></details>

<details><summary>2. ¿Un RSI por encima de 70 significa que el precio va a caer?</summary><p>No. Significa que los movimientos recientes han sido sobre todo al alza. En tendencias fuertes puede seguir alto.</p></details>

<details><summary>3. ¿Qué es una divergencia?</summary><p>El precio hace un nuevo máximo (o mínimo) pero el indicador no, lo que sugiere que el movimiento se debilita.</p></details>

<details><summary>4. ¿Aporta un indicador información nueva más allá del precio?</summary><p>No. Reexpresa precios pasados.</p></details>

<details><summary>5. ¿Por qué usar un stop incluso con una señal de indicador que parece buena?</summary><p>Las señales a menudo fallan. El stop limita la pérdida cuando lo hacen.</p></details>

## Pruébalo (sin dinero real)

Añade el RSI a un gráfico. Busca tres veces en que pasó de 70 o de 30. Para cada una, anota qué hizo el precio en las diez velas siguientes. Apunta con qué frecuencia el «sobrecomprado» fue seguido de una caída.

**Idea clave:** El momentum mide la rapidez con que se mueve el precio. El RSI es una forma de verlo, y las lecturas altas o bajas son contexto, no una orden.
