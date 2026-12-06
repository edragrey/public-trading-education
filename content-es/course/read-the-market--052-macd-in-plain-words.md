---
title: "El MACD, en palabras sencillas"
module: read-the-market
order: 52
summary: El MACD compara una media móvil rápida con una lenta para mostrar si el momentum se está formando o se está apagando. Así se lee, sin jerga.
date: 2026-11-26
section: The chart
needs: moving-averages, momentum-and-rsi
---

Ya sabes que una media móvil suaviza el precio. El **MACD** (se dice «mac-di») usa dos de ellas para mostrar si el precio acelera o frena. Se dibuja debajo del gráfico, como el RSI.

## Dos palabras primero

- **Media rápida:** reacciona deprisa a los precios recientes (normalmente las últimas 12 velas).
- **Media lenta:** reacciona despacio (normalmente las últimas 26 velas).

## De qué está hecho

1. **La línea MACD:** la media rápida menos la media lenta. Si el precio ha subido, la rápida está por encima de la lenta, así que la línea queda por encima de cero. Si ha bajado, queda por debajo.
2. **La línea de señal:** una versión suavizada de la línea MACD (normalmente 9 velas). Es más lenta, así que la línea MACD la cruza de vez en cuando.
3. **El histograma:** las barritas que muestran la distancia entre la línea MACD y la línea de señal. Si las barras crecen, el momentum se está formando; si se encogen, se apaga.

> **Ejemplo hipotético.** Una moneda lleva tiempo subiendo. La media rápida está en 104 $ y la lenta en 100 $, así que la línea MACD marca +4. Una semana después la subida se frena: rápida 105 $, lenta 103 $, MACD +2. El precio sigue subiendo, pero el MACD baja. El momentum se apaga aunque el precio todavía no haya girado.

## Cómo lo leen los traders

- **Por encima o por debajo de cero:** por encima de cero, la tendencia reciente es al alza; por debajo, a la baja.
- **Cruces:** que la línea MACD cruce por encima de la señal se lee como momentum que gira al alza; por debajo, a la baja.
- **Divergencia:** el precio hace un nuevo máximo pero el MACD hace un máximo más bajo. Como con el RSI, sugiere que el impulso se debilita.

```viz
{
 "type": "chart",
 "height": 260,
 "padRight": 70,
 "compact": {
  "padRight": 60,
  "padLeft": 50
 },
 "title": "MACD real de bitcoin (12, 26, 9), de agosto al 5 de diciembre de 2026",
 "alt": "Línea MACD y línea de señal de bitcoin. A principios de septiembre se cruzan tres veces en tres días. La línea MACD cruza por debajo de la señal el 21 de septiembre, el día del máximo del precio, baja de cero el 23 de octubre y sigue cayendo en diciembre.",
 "y": {
  "ticks": 5,
  "unit": "$"
 },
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
    ["2026-08-01", 180],
    ["2026-08-02", 127],
    ["2026-08-03", 78],
    ["2026-08-04", 45],
    ["2026-08-05", 31],
    ["2026-08-06", 25],
    ["2026-08-07", 33],
    ["2026-08-08", 51],
    ["2026-08-09", 73],
    ["2026-08-10", 81],
    ["2026-08-11", 74],
    ["2026-08-12", 55],
    ["2026-08-13", 31],
    ["2026-08-14", -3],
    ["2026-08-15", -41],
    ["2026-08-16", -82],
    ["2026-08-17", -96],
    ["2026-08-18", -90],
    ["2026-08-19", 3],
    ["2026-08-20", 203],
    ["2026-08-21", 546],
    ["2026-08-22", 937],
    ["2026-08-23", 1348],
    ["2026-08-24", 1766],
    ["2026-08-25", 2155],
    ["2026-08-26", 2509],
    ["2026-08-27", 2835],
    ["2026-08-28", 3083],
    ["2026-08-29", 3268],
    ["2026-08-30", 3386],
    ["2026-08-31", 3465],
    ["2026-09-01", 3487],
    ["2026-09-02", 3464],
    ["2026-09-03", 3468],
    ["2026-09-04", 3456],
    ["2026-09-05", 3428],
    ["2026-09-06", 3393],
    ["2026-09-07", 3328],
    ["2026-09-08", 3230],
    ["2026-09-09", 3105],
    ["2026-09-10", 2937],
    ["2026-09-11", 2753],
    ["2026-09-12", 2563],
    ["2026-09-13", 2368],
    ["2026-09-14", 2195],
    ["2026-09-15", 2000],
    ["2026-09-16", 1805],
    ["2026-09-17", 1620],
    ["2026-09-18", 1518],
    ["2026-09-19", 1477],
    ["2026-09-20", 1471],
    ["2026-09-21", 1571],
    ["2026-09-22", 1722],
    ["2026-09-23", 1863],
    ["2026-09-24", 1988],
    ["2026-09-25", 2086],
    ["2026-09-26", 2163],
    ["2026-09-27", 2219],
    ["2026-09-28", 2237],
    ["2026-09-29", 2228],
    ["2026-09-30", 2198],
    ["2026-10-01", 2170],
    ["2026-10-02", 2135],
    ["2026-10-03", 2095],
    ["2026-10-04", 2079],
    ["2026-10-05", 2062],
    ["2026-10-06", 2036],
    ["2026-10-07", 1966],
    ["2026-10-08", 1843],
    ["2026-10-09", 1703],
    ["2026-10-10", 1561],
    ["2026-10-11", 1434],
    ["2026-10-12", 1289],
    ["2026-10-13", 1160],
    ["2026-10-14", 1020],
    ["2026-10-15", 887],
    ["2026-10-16", 754],
    ["2026-10-17", 624],
    ["2026-10-18", 511],
    ["2026-10-19", 411],
    ["2026-10-20", 341],
    ["2026-10-21", 309],
    ["2026-10-22", 259],
    ["2026-10-23", 197],
    ["2026-10-24", 125],
    ["2026-10-25", 39],
    ["2026-10-26", -53],
    ["2026-10-27", -130],
    ["2026-10-28", -187],
    ["2026-10-29", -281],
    ["2026-10-30", -404],
    ["2026-10-31", -534],
    ["2026-11-01", -648],
    ["2026-11-02", -768],
    ["2026-11-03", -875],
    ["2026-11-04", -916],
    ["2026-11-05", -983],
    ["2026-11-06", -1063],
    ["2026-11-07", -1146],
    ["2026-11-08", -1239],
    ["2026-11-09", -1322],
    ["2026-11-10", -1418],
    ["2026-11-11", -1508],
    ["2026-11-12", -1629],
    ["2026-11-13", -1809],
    ["2026-11-14", -2078],
    ["2026-11-15", -2366],
    ["2026-11-16", -2652],
    ["2026-11-17", -2915],
    ["2026-11-18", -3173],
    ["2026-11-19", -3425],
    ["2026-11-20", -3700],
    ["2026-11-21", -3946],
    ["2026-11-22", -4136],
    ["2026-11-23", -4271],
    ["2026-11-24", -4378],
    ["2026-11-25", -4442],
    ["2026-11-26", -4463],
    ["2026-11-27", -4457],
    ["2026-11-28", -4432],
    ["2026-11-29", -4377],
    ["2026-11-30", -4302],
    ["2026-12-01", -4208],
    ["2026-12-02", -4108],
    ["2026-12-03", -4099],
    ["2026-12-04", -4255],
    ["2026-12-05", -4534]
   ],
   "tone": "muted",
   "end": "Señal",
   "endDy": -8
  },
  {
   "kind": "line",
   "data": [
    ["2026-08-01", -56],
    ["2026-08-02", -87],
    ["2026-08-03", -115],
    ["2026-08-04", -90],
    ["2026-08-05", -24],
    ["2026-08-06", 1],
    ["2026-08-07", 68],
    ["2026-08-08", 123],
    ["2026-08-09", 160],
    ["2026-08-10", 113],
    ["2026-08-11", 44],
    ["2026-08-12", -18],
    ["2026-08-13", -67],
    ["2026-08-14", -140],
    ["2026-08-15", -192],
    ["2026-08-16", -245],
    ["2026-08-17", -154],
    ["2026-08-18", -65],
    ["2026-08-19", 373],
    ["2026-08-20", 1007],
    ["2026-08-21", 1915],
    ["2026-08-22", 2504],
    ["2026-08-23", 2990],
    ["2026-08-24", 3437],
    ["2026-08-25", 3711],
    ["2026-08-26", 3923],
    ["2026-08-27", 4142],
    ["2026-08-28", 4074],
    ["2026-08-29", 4006],
    ["2026-08-30", 3862],
    ["2026-08-31", 3778],
    ["2026-09-01", 3577],
    ["2026-09-02", 3371],
    ["2026-09-03", 3485],
    ["2026-09-04", 3406],
    ["2026-09-05", 3319],
    ["2026-09-06", 3254],
    ["2026-09-07", 3068],
    ["2026-09-08", 2835],
    ["2026-09-09", 2608],
    ["2026-09-10", 2262],
    ["2026-09-11", 2017],
    ["2026-09-12", 1807],
    ["2026-09-13", 1586],
    ["2026-09-14", 1504],
    ["2026-09-15", 1218],
    ["2026-09-16", 1025],
    ["2026-09-17", 880],
    ["2026-09-18", 1113],
    ["2026-09-19", 1313],
    ["2026-09-20", 1447],
    ["2026-09-21", 1970],
    ["2026-09-22", 2324],
    ["2026-09-23", 2431],
    ["2026-09-24", 2488],
    ["2026-09-25", 2479],
    ["2026-09-26", 2471],
    ["2026-09-27", 2440],
    ["2026-09-28", 2310],
    ["2026-09-29", 2194],
    ["2026-09-30", 2075],
    ["2026-10-01", 2059],
    ["2026-10-02", 1994],
    ["2026-10-03", 1939],
    ["2026-10-04", 2015],
    ["2026-10-05", 1991],
    ["2026-10-06", 1933],
    ["2026-10-07", 1687],
    ["2026-10-08", 1351],
    ["2026-10-09", 1141],
    ["2026-10-10", 992],
    ["2026-10-11", 926],
    ["2026-10-12", 712],
    ["2026-10-13", 641],
    ["2026-10-14", 460],
    ["2026-10-15", 356],
    ["2026-10-16", 221],
    ["2026-10-17", 103],
    ["2026-10-18", 59],
    ["2026-10-19", 11],
    ["2026-10-20", 59],
    ["2026-10-21", 182],
    ["2026-10-22", 62],
    ["2026-10-23", -51],
    ["2026-10-24", -163],
    ["2026-10-25", -307],
    ["2026-10-26", -418],
    ["2026-10-27", -438],
    ["2026-10-28", -414],
    ["2026-10-29", -657],
    ["2026-10-30", -896],
    ["2026-10-31", -1055],
    ["2026-11-01", -1103],
    ["2026-11-02", -1250],
    ["2026-11-03", -1300],
    ["2026-11-04", -1081],
    ["2026-11-05", -1249],
    ["2026-11-06", -1386],
    ["2026-11-07", -1475],
    ["2026-11-08", -1610],
    ["2026-11-09", -1657],
    ["2026-11-10", -1799],
    ["2026-11-11", -1872],
    ["2026-11-12", -2112],
    ["2026-11-13", -2528],
    ["2026-11-14", -3156],
    ["2026-11-15", -3517],
    ["2026-11-16", -3797],
    ["2026-11-17", -3968],
    ["2026-11-18", -4206],
    ["2026-11-19", -4431],
    ["2026-11-20", -4799],
    ["2026-11-21", -4932],
    ["2026-11-22", -4896],
    ["2026-11-23", -4812],
    ["2026-11-24", -4806],
    ["2026-11-25", -4696],
    ["2026-11-26", -4548],
    ["2026-11-27", -4431],
    ["2026-11-28", -4334],
    ["2026-11-29", -4157],
    ["2026-11-30", -4002],
    ["2026-12-01", -3830],
    ["2026-12-02", -3711],
    ["2026-12-03", -4062],
    ["2026-12-04", -4877],
    ["2026-12-05", -5652]
   ],
   "tone": "blue",
   "end": "MACD",
   "endDy": 10
  }
 ],
 "marks": [
  {
   "x": "2026-09-03",
   "y": 3485,
   "dir": "down",
   "len": 16,
   "label": "2-4 sept: tres cruces",
   "anchor": "middle"
  }
 ],
 "caption": "Los cruces pueden ir y venir en una racha tranquila, como a principios de septiembre. El cruce del 21 de septiembre llegó cerca del máximo. Léelo como una descripción del impulso, a posteriori, no como una señal que predice.",
 "provenance": {
  "sources": "@btc-daily-2026",
  "note": "BTC en USDT, cierres diarios (UTC), valores de OKX. MACD calculado por nosotros a partir de esos cierres (medias exponenciales de 12 y 26 días, señal de 9 días)."
 }
}
```

## Los límites, con honestidad

- El MACD se construye con medias móviles, así que **llega tarde**. Cuando cruza, el movimiento ya ha empezado.
- En un rango lateral cruza una y otra vez, y da muchas señales falsas.
- No aporta información nueva más allá del precio. Es otra forma de ver el mismo historial.

## Errores comunes

- Comprar cada cruce al alza sin mirar la tendencia ni poner un stop.
- Apilar MACD, RSI y una media móvil y llamarlo tres confirmaciones. Los tres se calculan con el precio.
- Usarlo en un rango movido, donde da bandazos.

## Para ir más a fondo

<details><summary>¿Por qué «12, 26, 9»?</summary><p>Son los ajustes tradicionales de los años setenta. No son números mágicos. Cambiarlos cambia la rapidez con que reaccionan las líneas, pero no la idea. No pierdas días optimizándolos.</p></details>

<details><summary>Medias exponenciales</summary><p>El MACD usa una versión de la media móvil que da más peso a las velas recientes, llamada media <em>exponencial</em>. Reacciona un poco más rápido que la media simple de la lección de medias móviles.</p></details>

## Compruébalo tú

<details><summary>1. ¿Qué mide la línea MACD?</summary><p>La distancia entre una media móvil rápida y una lenta. Por encima de cero significa que la rápida está por encima de la lenta.</p></details>

<details><summary>2. ¿Qué sugiere un histograma que se encoge?</summary><p>Que el momentum se apaga, aunque el precio siga moviéndose en la misma dirección.</p></details>

<details><summary>3. ¿Por qué el MACD da señales falsas en un rango?</summary><p>El precio va de lado, así que las dos medias se cruzan una y otra vez sin una tendencia real detrás.</p></details>

<details><summary>4. ¿MACD más RSI más una media móvil son tres confirmaciones independientes?</summary><p>No. Los tres se calculan con el mismo historial de precios.</p></details>

<details><summary>5. ¿Qué debe ir antes de cualquier operación por cruce del MACD?</summary><p>Una visión de la tendencia mayor y un stop planificado.</p></details>

## Pruébalo (sin dinero real)

Añade el MACD a un gráfico. Marca cinco cruces. Para cada uno, anota qué hizo el precio en las diez velas siguientes y si el mercado estaba en tendencia o en rango. Cuenta cuántos funcionaron en cada condición.

**Idea clave:** El MACD muestra si el momentum se forma o se apaga comparando una media rápida con una lenta. Llega tarde, falla en rangos y es contexto, no una orden.
