---
title: "Estructura de mercado: máximos, mínimos y de qué está hecha una tendencia"
module: read-the-market
order: 30
summary: Una tendencia es una pauta de máximos y mínimos de oscilación. Aprende a marcarlos y a ver cuándo la pauta ha cambiado.
date: 2026-11-21
section: The chart
needs: trends-ranges-support-resistance
---

La lección anterior usó la palabra «tendencia». Aquí está la forma exacta en que los traders deciden si hay una.

## Máximos y mínimos de oscilación

Los precios no se mueven en línea recta. Suben, hacen una pausa, retroceden y se mueven de nuevo. Los puntos de giro son:

- **Máximo de oscilación (swing high):** un pico, con precios más bajos a ambos lados.
- **Mínimo de oscilación (swing low):** un valle, con precios más altos a ambos lados.

## Cómo definen una tendencia

- **Tendencia alcista:** una serie de **máximos más altos y mínimos más altos**. Cada pico y cada valle termina por encima del anterior.
- **Tendencia bajista:** una serie de **máximos más bajos y mínimos más bajos**.
- **Rango (lateral):** los máximos y los mínimos se mantienen más o menos en la misma banda.

> **Ejemplo hipotético.** Una moneda hace mínimos de oscilación en 50 $, 54 $, 58 $ y máximos en 60 $, 65 $, 70 $. Cada uno es más alto que el anterior: es una tendencia alcista. Si después cae a 55 $, por debajo del último mínimo de 58 $, la pauta de mínimos más altos se ha **roto**.

## Una ruptura de estructura

Una **ruptura de estructura** (break of structure) es cuando la pauta falla. En una tendencia alcista, el primer mínimo más bajo es una advertencia de que los compradores pueden estar perdiendo el control. No es la prueba de una nueva tendencia bajista. Simplemente significa que la descripción antigua ya no encaja.

Es una forma útil de usar la estructura: no para predecir, sino para saber **cuándo tu idea es errónea**. Si compraste por los mínimos más altos, una ruptura por debajo del último mínimo más alto es un lugar natural para admitir que te equivocaste.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "Máximos y mínimos crecientes, y después una ruptura",
 "alt": "Animación de la moneda hipotética: mínimos en 50 $, 54 $ y 58 $, máximos en 60 $, 65 $ y 70 $: una tendencia alcista. Después el precio cae a 55 $, por debajo del último mínimo de 58 $: la estructura se rompe.",
 "y": {
  "min": 45,
  "max": 75,
  "unit": "$",
  "ticks": 4
 },
 "levels": [
  {
   "y": 58,
   "tone": "loss",
   "label": "Último mínimo 58 $",
   "align": "left",
   "below": true,
   "step": 2
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 52],
    [1, 50],
    [2, 55],
    [3, 60],
    [4, 57],
    [5, 54],
    [6, 59],
    [7, 65],
    [8, 61],
    [9, 58],
    [10, 63],
    [11, 70],
    [12, 64],
    [13, 59],
    [14, 55]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [11]
  }
 ],
 "marks": [
  {
   "x": 1,
   "y": 50,
   "dir": "up",
   "len": 14,
   "label": "50 $",
   "anchor": "middle",
   "tone": "blue",
   "step": 1
  },
  {
   "x": 5,
   "y": 54,
   "dir": "up",
   "len": 14,
   "label": "54 $",
   "anchor": "middle",
   "tone": "blue",
   "step": 1
  },
  {
   "x": 9,
   "y": 58,
   "dir": "up",
   "len": 14,
   "label": "58 $",
   "anchor": "middle",
   "tone": "blue",
   "step": 1
  },
  {
   "x": 3,
   "y": 60,
   "dir": "down",
   "len": 14,
   "label": "60 $",
   "anchor": "middle",
   "step": 1
  },
  {
   "x": 7,
   "y": 65,
   "dir": "down",
   "len": 14,
   "label": "65 $",
   "anchor": "middle",
   "step": 1
  },
  {
   "x": 11,
   "y": 70,
   "dir": "down",
   "len": 14,
   "label": "70 $",
   "anchor": "middle",
   "step": 1
  }
 ],
 "steps": [
  {
   "note": "Cada mínimo es más alto que el anterior, y cada máximo también: una **tendencia alcista**."
  },
  {
   "note": "El precio cae a **55 $**, por debajo del último mínimo de 58 $. La estructura alcista se **rompe**."
  }
 ],
 "provenance": {
  "constructed": true
 }
}
```

## La estructura depende del marco temporal

El mismo gráfico puede mostrar una tendencia alcista en el diario y una bajista en el de 15 minutos. Di siempre a qué marco temporal te refieres. Un hábito habitual es leer primero el marco temporal mayor y después acercarte.

## Errores comunes

- Dibujar los puntos de oscilación a posteriori, cuando la respuesta es obvia. Practica con un gráfico que avanzas una vela cada vez.
- Marcar como oscilación cada pequeño vaivén. Elige un marco temporal e ignora el ruido por debajo de él.
- Tratar una ruptura como una certeza.

## Profundiza

<details><summary>Por qué los traders buscan «retrocesos»</summary><p>En una tendencia alcista, una caída que se mantiene por encima del mínimo de oscilación anterior se llama <strong>retroceso</strong> (pullback). Algunos traders los esperan en lugar de comprar tras una larga subida. Nada garantiza que un retroceso se detenga donde ellos esperan. Solo da un punto claro donde la idea es errónea.</p></details>

## Compruébalo tú

<details><summary>1. ¿Qué hace una tendencia alcista?</summary><p>Máximos más altos y mínimos más altos.</p></details>

<details><summary>2. Mínimos en 20 $, 18 $, 15 $. Máximos en 25 $, 22 $, 19 $. ¿Tendencia?</summary><p>Bajista: máximos más bajos y mínimos más bajos.</p></details>

<details><summary>3. ¿Qué te dice una ruptura de estructura?</summary><p>La pauta que definía la tendencia ha fallado. Es una advertencia, no un pronóstico.</p></details>

<details><summary>4. ¿Puede un gráfico estar a la vez en una tendencia alcista y en una bajista?</summary><p>Sí, en marcos temporales distintos.</p></details>

<details><summary>5. ¿Por qué marcar las oscilaciones en un gráfico que descubres una vela cada vez?</summary><p>Marcarlas con perspectiva hace que todo parezca obvio. En directo, no lo es.</p></details>

## Pruébalo (sin dinero real)

Abre un gráfico diario. Marca los últimos seis máximos y mínimos de oscilación. Decide la tendencia. Después descubre las diez velas siguientes y anota si la estructura aguantó o se rompió.

**Idea clave:** Una tendencia son máximos más altos y mínimos más altos (o al revés). La estructura te ayuda a ver cuándo tu idea es errónea, no lo que viene después.
