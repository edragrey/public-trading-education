---
title: "Stops de seguimiento y dejar correr las ganadoras"
module: build-a-system
order: 54
summary: Cómo un stop de seguimiento sigue al precio hacia arriba, las ventajas e inconvenientes de distintas formas de ajustarlo y por qué una gran ganadora suele pagar muchas pérdidas pequeñas.
date: 2026-11-26
needs: a-plan-for-taking-profits
---

Cortar pérdidas es la mitad del trading. La otra mitad es dejar crecer tus buenas operaciones. El stop de seguimiento es la herramienta habitual para eso.

## Primero, dos palabras

Un **stop de seguimiento** (trailing stop) es un stop que se mueve **hacia arriba** detrás del precio cuando sube, y nunca vuelve a bajar.

**Dejar correr una ganadora** es mantenerte en una operación ganadora mientras sigue avanzando, en vez de vender en la primera ganancia pequeña.

## Cómo funciona

> **Ejemplo hipotético.** Compras a 100 $ con un stop en 95 $. El precio sube a 110 $ y subes el stop a 104 $. Sube a 125 $ y subes el stop a 118 $. Luego cae y toca 118 $. Vendes ahí con una ganancia de 18 $ por unidad, más de 3R, aunque no vendiste en el máximo.

El stop solo sube. Si el precio gira, sales con casi todo el movimiento.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 92,
 "compact": {
  "padRight": 80,
  "padLeft": 48
 },
 "title": "Un stop que solo sube",
 "alt": "Animación: compra en 100 $ con stop en 95 $. A 110 $ el stop sube a 104 $ y a 125 $ sube a 118 $. Después el precio cae y el stop vende en 118 $, una ganancia de 18 $ por unidad.",
 "y": {
  "min": 90,
  "max": 130,
  "unit": "$",
  "ticks": 5
 },
 "levels": [
  {
   "y": 100,
   "tone": "muted",
   "label": "Entrada 100 $",
   "align": "left",
   "below": true
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 100],
    [1, 102],
    [2, 101],
    [3, 104],
    [4, 107],
    [5, 110],
    [6, 108],
    [7, 112],
    [8, 116],
    [9, 114],
    [10, 119],
    [11, 123],
    [12, 125],
    [13, 122],
    [14, 120],
    [15, 118]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [5, 12]
  },
  {
   "kind": "step",
   "data": [
    [0, 95],
    [5, 104],
    [12, 118],
    [15, 118]
   ],
   "tone": "blue",
   "step": 1,
   "breaks": [1, 2],
   "end": "Vende 118 $: +18 $",
   "endTone": "gain"
  }
 ],
 "steps": [
  {
   "note": "Compras a **100 $**, stop en **95 $**."
  },
  {
   "note": "El precio llega a 110 $: el stop sube a **104 $**. La operación ya no puede perder."
  },
  {
   "note": "A 125 $ el stop sube a **118 $**. El precio se da la vuelta y el stop vende ahí: **+18 $** por unidad, más que el primer objetivo."
  }
 ],
 "provenance": {
  "constructed": true
 }
}
```

## Formas de seguir al precio

- **Bajo los mínimos del swing:** mueve el stop por debajo de cada nuevo mínimo más alto. Sigue la estructura de la tendencia (mira la lección de estructura de mercado).
- **A una distancia fija:** mantén el stop a una cantidad o porcentaje fijo bajo el precio máximo alcanzado.
- **Una media móvil:** sal cuando el precio cierre por debajo.
- **Una distancia de volatilidad:** mantén el stop a unas veces el rango diario típico bajo el máximo (la lección de volatilidad lo explica).

Elijas la que elijas, decídela de antemano.

## El peaje

- Un seguimiento **ajustado** conserva más ganancia pero te saca con los vaivenes normales.
- Un seguimiento **amplio** deja respirar a la tendencia pero devuelve más cuando termina.

Ningún ajuste evita las dos cosas. Dejar correr las ganadoras significa aceptar que **devolverás algo de ganancia** al final.

## Por qué importa para las cuentas

Muchos buenos sistemas aciertan menos de la mitad de las veces. Siguen siendo rentables porque la ganancia media es mucho mayor que la pérdida media. Los stops de seguimiento son una forma de que se den esas grandes ganancias, y la lección de la expectativa muestra por qué importan.

## Errores comunes

- Seguir tan de cerca que cada bajada normal te saca.
- Bajar el stop «para darle espacio». Solo sube.
- No decidir la regla de seguimiento hasta que ya estás en ganancias.
- Juzgar un seguimiento por una operación en vez de por muchas.

## Para profundizar

<details><summary>Por qué siempre devolverás algo</summary><p>Un stop de seguimiento solo salta después de que el precio ya ha caído. Así que nunca venderás en el máximo exacto. El coste de quedarte en un gran movimiento es devolver una parte al final.</p></details>

## Compruébalo tú mismo

<details><summary>1. ¿En qué dirección se mueve un stop de seguimiento?</summary><p>Solo a tu favor: hacia arriba en una compra, nunca de vuelta hacia abajo.</p></details>

<details><summary>2. Nombra dos formas de ajustar un stop de seguimiento.</summary><p>Por ejemplo bajo los mínimos del swing, a una distancia fija bajo el máximo, una media móvil o una distancia de volatilidad.</p></details>

<details><summary>3. ¿Qué te cuesta un seguimiento ajustado?</summary><p>Te sacan los vaivenes normales y pierdes movimientos mayores.</p></details>

<details><summary>4. ¿Qué te cuesta un seguimiento amplio?</summary><p>Devuelves más beneficio cuando acaba la tendencia.</p></details>

<details><summary>5. ¿Por qué puede ser rentable una tasa de acierto del 40 %?</summary><p>Si la ganancia media es mucho mayor que la pérdida media, algo que dejar correr las ganadoras ayuda a crear.</p></details>

## Pruébalo (sin dinero real)

Abre un gráfico pasado con una tendencia alcista. Marca dónde habría estado un stop bajo cada mínimo del swing y mira dónde habrías salido.

**Idea clave:** un stop de seguimiento deja crecer las ganadoras mientras protege las ganancias, y el precio es devolver algo al final.
