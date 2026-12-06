---
title: "Patrones gráficos: qué son y cuánto fiarse de ellos"
module: read-the-market
order: 60
summary: Triángulos, banderas, dobles techos y más. Qué describen los patrones, por qué solo se ven con claridad después y cómo tratarlos.
date: 2026-11-21
optional: true
section: The chart
needs: trends-ranges-support-resistance
---

Los traders ponen nombre a formas que los precios dibujan a menudo. Aquí van las más comunes, y una advertencia sobre todas ellas.

## Qué es un patrón

Un **patrón gráfico** es una forma reconocible en el precio, hecha de máximos y mínimos de oscilación (mira la lección de estructura). Se le da nombre porque la gente ha visto formas parecidas antes, y porque muchos vigilan las mismas.

## Algunos patrones comunes

- **Doble techo:** el precio llega a un máximo, cae, vuelve a subir hasta casi el mismo máximo y falla. Algunos lo leen como compradores que fallan dos veces en la misma zona. Un **doble suelo** es la imagen especular.
- **Triángulo:** los máximos bajan y los mínimos suben, así que el precio se comprime hacia un punto. Describe presión que se acumula, sin prometer dirección.
- **Bandera:** un movimiento brusco, luego una pequeña deriva ordenada en contra, antes de que el movimiento pueda continuar.
- **Hombro-cabeza-hombro:** tres picos, con el central más alto. Algunos lo leen como una tendencia alcista que pierde fuerza.
- **Ruptura de rango:** el precio sale de una larga banda lateral.

## La parte honesta

- **Los patrones se ven mejor después.** En un gráfico terminado todas las formas parecen obvias. En directo, muchos «patrones» nunca se completan.
- **Son subjetivos.** Dos traders pueden dibujar líneas distintas sobre el mismo gráfico.
- **Los resultados son mixtos.** Ningún patrón funciona siempre. Un patrón es una guía de dónde te equivocarías, no un pronóstico.
- **Las rupturas a menudo fallan.** El precio asoma, atrae a la gente y vuelve. Eso es una **falsa ruptura**.

> **Ejemplo hipotético.** Una moneda forma un doble techo cerca de 80 $. Un trader vende y pone un stop justo por encima de 80 $. Si rompe al alza, sale con una pérdida pequeña. Si cae, gana. El patrón le dio un lugar claro donde equivocarse, y ese es su uso real.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "Un posible doble techo, con la salida decidida antes",
 "alt": "Gráfico hipotético: el precio llega dos veces a unos 80 $ y se da la vuelta las dos. Un trader vende tras el segundo techo, con un stop justo por encima de 80 $.",
 "y": {
  "min": 62,
  "max": 86,
  "unit": "$",
  "ticks": 4
 },
 "levels": [
  {
   "y": 81.5,
   "tone": "loss",
   "label": "Stop justo encima de 80 $: aquí falla la idea",
   "align": "left"
  }
 ],
 "compact": {
  "levels": [
   {
    "y": 81.5,
    "tone": "loss",
    "label": "Stop sobre 80 $",
    "align": "left"
   }
  ]
 },
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 66],
    [1, 69],
    [2, 73],
    [3, 77],
    [4, 79.5],
    [5, 76],
    [6, 72.5],
    [7, 74.5],
    [8, 77.5],
    [9, 79.7],
    [10, 76.5],
    [11, 73],
    [12, 71.5],
    [13, 69],
    [14, 66]
   ],
   "tone": "ink"
  }
 ],
 "marks": [
  {
   "x": 4,
   "y": 79.5,
   "dir": "up",
   "len": 50,
   "label": "Techo 1",
   "anchor": "middle"
  },
  {
   "x": 9,
   "y": 79.7,
   "dir": "up",
   "len": 50,
   "label": "Techo 2",
   "anchor": "middle"
  }
 ],
 "caption": "Si rompe por encima de 80 $, el trader sale con una pérdida pequeña y planificada. El patrón es un motivo para mirar, no una promesa.",
 "provenance": {
  "constructed": true
 }
}
```

## Una forma mejor de usar un patrón

1. Ves un posible patrón.
2. Pregúntate: **¿dónde falla esta idea?** Pon el stop ahí.
3. Dimensiona la operación para que fallar te cueste cerca del 1 % de tu cuenta.
4. Acepta que puede que simplemente no funcione.

## Errores comunes

- Ver patrones que no están porque quieres operar.
- Entrar antes de que el patrón esté completo.
- Ignorar la tendencia mayor y el marco temporal.
- Tratar un nombre como «hombro-cabeza-hombro» como una predicción.

## Profundiza

<details><summary>Volumen y patrones</summary><p>Algunos traders quieren que una ruptura venga con más volumen como evidencia extra de que hay mucha gente implicada. Incluso así, mejora un poco las probabilidades; no elimina el fallo.</p></details>

## Compruébalo tú

<details><summary>1. ¿Qué describe un doble techo?</summary><p>El precio fallando dos veces en casi el mismo máximo.</p></details>

<details><summary>2. ¿Te dice un triángulo hacia dónde romperá el precio?</summary><p>No. Muestra presión acumulándose, no dirección.</p></details>

<details><summary>3. ¿Qué es una falsa ruptura?</summary><p>El precio sale de un rango y luego vuelve, atrapando a quien entró.</p></details>

<details><summary>4. ¿Por qué es fácil ver patrones en gráficos antiguos?</summary><p>Ya sabes cómo terminaron.</p></details>

<details><summary>5. ¿Cuál es el mejor uso práctico de un patrón?</summary><p>Definir dónde la idea es errónea, para poder poner un stop y dimensionar la operación.</p></details>

## Pruébalo (sin dinero real)

Encuentra cinco «dobles techos» en cualquier gráfico. Para cada uno, anota si el precio cayó, se quedó lateral o rompió al alza después. Cuenta cuántos funcionaron.

**Idea clave:** Los patrones son formas en las que la gente se pone de acuerdo, fáciles de ver después e inciertas en directo. Úsalos para decidir dónde te equivocas, no para predecir.
