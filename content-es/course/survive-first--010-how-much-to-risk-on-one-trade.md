---
title: "Cuánto arriesgar en una operación: la idea del 1 %"
module: survive-first
order: 20
summary: Por qué los traders prudentes deciden lo máximo que pueden perder antes de pensar en lo que podrían ganar, y por qué un pequeño porcentaje fijo te mantiene en el juego.
date: 2026-11-21
needs: why-a-correct-forecast-can-still-lose-money
---

La primera lección mostró que una gran pérdida puede deshacer muchos buenos pronósticos. Esta lección te da la herramienta más simple para evitarlo: decidir tu pérdida *antes* de operar.

## Primero, dos palabras

La **cuenta** es todo el dinero que has apartado para operar. No tus ahorros, no el alquiler: solo la parte que puedes permitirte perder.

El **riesgo por operación** es lo máximo que estás dispuesto a perder en una operación si sale mal. Lo eliges antes de entrar.

## La idea del 1 %

Muchos traders prudentes arriesgan en torno al **1 % de su cuenta** en cada operación. Algunos usan el 0,5 %, otros el 2 %. El número exacto importa menos que dos cosas: que sea **pequeño** y que sea **el mismo cada vez**.

> **Ejemplo hipotético.** La cuenta es inventada, pero la aritmética es exacta.

- Tu cuenta es de **2.000 $**.
- El 1 % de 2.000 $ es **20 $**.
- Así que en cualquier operación, si te equivocas, pierdes unos **20 $**. No 200 $. No «lo que pase».

<div class="calc" data-calc="risk-amount">
  <p class="calc-row"><label>Mi cuenta es de $<input data-in="account" type="number" min="1" value="2000" inputmode="decimal"></label></p>
  <p class="calc-row"><label>Arriesgaré un <input data-in="risk" type="number" min="0.1" max="100" step="0.1" value="1" inputmode="decimal">% por operación</label></p>
  <p class="calc-out">Lo máximo que pierdo en una operación es unos <strong data-out="loss">$20</strong>. Haría falta perder <b data-out="streak">69</b> operaciones seguidas para reducir mi cuenta a la mitad.</p>
</div>

## ¿Por qué tan poco?

Porque nadie sabe qué operaciones perderán. Incluso los buenos traders pierden a menudo 4, 6 o 10 operaciones seguidas. Un riesgo pequeño convierte esa mala semana en un rasguño en lugar de una herida.

| Riesgo por operación (hipotético) | Tras 10 pérdidas seguidas, te queda aproximadamente |
| --- | --- |
| 1 % | El 90 % de tu cuenta |
| 2 % | El 82 % |
| 5 % | El 60 % |
| 10 % | El 35 % |

Recuerda la primera lección: recuperarte desde un 35 % restante (una pérdida del 65 %) requiere una ganancia de aproximadamente el **186 %**. Recuperarte desde el 90 % requiere aproximadamente un **11 %**.

```viz
{
 "type": "chart",
 "x": "index",
 "title": "2000 $, y luego diez pérdidas seguidas",
 "alt": "Gráfico de líneas: una cuenta de 2000 $ tras 0 a 10 operaciones perdedoras seguidas. Arriesgando el 1 % por operación termina cerca de 1809 $, el 2 % cerca de 1634 $, el 5 % cerca de 1197 $ y el 10 % cerca de 697 $.",
 "padRight": 150,
 "xLabel": "Pérdidas seguidas",
 "xTicks": [
  {
   "x": 0,
   "label": "0"
  },
  {
   "x": 2,
   "label": "2"
  },
  {
   "x": 4,
   "label": "4"
  },
  {
   "x": 6,
   "label": "6"
  },
  {
   "x": 8,
   "label": "8"
  },
  {
   "x": 10,
   "label": "10"
  }
 ],
 "y": {
  "min": 0,
  "max": 2000,
  "unit": "$"
 },
 "series": [
  {
   "kind": "line",
   "data": [
    [
     0,
     2000
    ],
    [
     1,
     1980
    ],
    [
     2,
     1960
    ],
    [
     3,
     1941
    ],
    [
     4,
     1921
    ],
    [
     5,
     1902
    ],
    [
     6,
     1883
    ],
    [
     7,
     1864
    ],
    [
     8,
     1845
    ],
    [
     9,
     1827
    ],
    [
     10,
     1809
    ]
   ],
   "tone": "blue",
   "step": 1,
   "end": "1 %: 1809 $ (−10 %)",
   "endShort": "1 %: −10 %",
   "endTone": "loss",
   "endDy": -2
  },
  {
   "kind": "line",
   "data": [
    [
     0,
     2000
    ],
    [
     1,
     1960
    ],
    [
     2,
     1921
    ],
    [
     3,
     1882
    ],
    [
     4,
     1845
    ],
    [
     5,
     1808
    ],
    [
     6,
     1772
    ],
    [
     7,
     1736
    ],
    [
     8,
     1702
    ],
    [
     9,
     1667
    ],
    [
     10,
     1634
    ]
   ],
   "tone": "ink",
   "step": 2,
   "end": "2 %: 1634 $ (−18 %)",
   "endShort": "2 %: −18 %",
   "endTone": "loss",
   "endDy": 4
  },
  {
   "kind": "line",
   "data": [
    [
     0,
     2000
    ],
    [
     1,
     1900
    ],
    [
     2,
     1805
    ],
    [
     3,
     1715
    ],
    [
     4,
     1629
    ],
    [
     5,
     1548
    ],
    [
     6,
     1470
    ],
    [
     7,
     1397
    ],
    [
     8,
     1327
    ],
    [
     9,
     1260
    ],
    [
     10,
     1197
    ]
   ],
   "tone": "muted",
   "step": 3,
   "end": "5 %: 1197 $ (−40 %)",
   "endShort": "5 %: −40 %",
   "endTone": "loss",
   "endDy": 0
  },
  {
   "kind": "line",
   "data": [
    [
     0,
     2000
    ],
    [
     1,
     1800
    ],
    [
     2,
     1620
    ],
    [
     3,
     1458
    ],
    [
     4,
     1312
    ],
    [
     5,
     1181
    ],
    [
     6,
     1063
    ],
    [
     7,
     957
    ],
    [
     8,
     861
    ],
    [
     9,
     775
    ],
    [
     10,
     697
    ]
   ],
   "tone": "muted",
   "step": 4,
   "end": "10 %: 697 $ (−65 %)",
   "endShort": "10 %: −65 %",
   "endTone": "loss",
   "endDy": 0
  }
 ],
 "compact": {
  "padRight": 92
 },
 "steps": [
  {
   "note": "Arriesgando el **1 %** por operación: diez pérdidas dejan unos 1809 $ (−10 %)."
  },
  {
   "note": "**2 %**: unos 1634 $ (−18 %)."
  },
  {
   "note": "**5 %**: unos 1197 $ (−40 %)."
  },
  {
   "note": "**10 %**: unos 697 $ (−65 %). Volver a 2000 $ desde aquí exige ganar alrededor de un 186 %."
  }
 ],
 "caption": "Cada pérdida es el mismo porcentaje de lo que queda, como en la tabla de arriba.",
 "provenance": {
  "math": true
 }
}
```

## «¡Pero el 1 % es tan poco!»

Esta es la objeción más común, y es razonable. En una cuenta de 2.000 $, 20 $ parecen nada. Dos respuestas honestas:

- **No es toda la operación, es la pérdida si te equivocas.** Tu operación puede ser mucho mayor que 20 $. La lección de tamaño de posición muestra cómo.
- **Un riesgo pequeño es lo que te permite aprender.** Mientras eres nuevo, tus operaciones son sobre todo lecciones. Las lecciones deberían ser baratas.

También hay un coste real: con un riesgo pequeño, tu cuenta crece despacio. Es el equilibrio, y la mayoría de los traders con experiencia lo aceptan con gusto.

## Lo que el 1 % no hace

Siendo honestos sobre los límites:

- No convierte una mala estrategia en buena. Solo hace que la mala estrategia falle despacio, lo que te da tiempo para darte cuenta.
- Solo funciona si de verdad te detienes en tu pérdida planificada. Eso requiere un stop, que se trata en la lección de stops.
- Las comisiones y el deslizamiento (mira la lección de costes ocultos) pueden convertir una pérdida de 20 $ en 22 $ o 25 $. Prevé un poco de más.

## Errores comunes

- Arriesgar del 5 al 10 % por operación porque te sientes seguro.
- Cambiar el tamaño del riesgo tras ganancias o pérdidas.
- Decir que es demasiado poco y pensar que no merece la pena.

## Profundiza

<details><summary>Riesgo por operación frente a riesgo de ruina</summary><p>Cuanto menor es tu riesgo fijo, más pérdidas seguidas puedes sobrevivir. Con un 1 % harían falta decenas de pérdidas consecutivas para salir muy dañado. Con un 10 %, bastan unas pocas.</p></details>

## Compruébalo tú

<details><summary>1. Tu cuenta es de 5.000 $ y arriesgas un 1 % por operación. ¿Cuál es lo máximo que planeas perder en una operación?</summary><p>50 $. Es el 1 % de 5.000 $.</p></details>

<details><summary>2. ¿Arriesgar un 1 % significa que solo puedes meter 50 $ en la operación?</summary><p>No. Los 50 $ son lo que pierdes si la operación sale mal. Lo grande que sea la operación depende de dónde esté tu stop. Eso es la lección de tamaño de posición.</p></details>

<details><summary>3. ¿Por qué los traders mantienen el mismo porcentaje cada vez?</summary><p>Porque nunca sabes qué operación perderá. Un pequeño porcentaje fijo evita que una mala operación, o una mala racha, haga un daño serio.</p></details>

<details><summary>4. Cuenta de 8.000 $, riesgo del 0,5 %. ¿Cuánto arriesgas?</summary><p>40 $.</p></details>

<details><summary>5. ¿Por qué mantener el mismo porcentaje de riesgo en cada operación?</summary><p>Evita que una racha afortunada o desafortunada distorsione cuánto estás dispuesto a perder.</p></details>

## Pruébalo (sin dinero real)

Anota el tamaño de tu cuenta de trading, aunque sea imaginaria. Calcula el 1 % de ella. Después escribe una frase: «En cualquier operación, no perderé más de ___ $.» Ponla donde la veas.

```practice
{
 "id": "survive-risk-per-trade",
 "title": "Fija tu riesgo por operación",
 "intro": "Usa tu cuenta real o una imaginaria. Elige el porcentaje que arriesgarás en cada operación y mira cuánto son en dólares.",
 "fields": [
  {
   "key": "account",
   "type": "number",
   "label": "Mi cuenta",
   "unit": "$"
  },
  {
   "key": "pct",
   "type": "number",
   "label": "Arriesgaré esto en una operación",
   "unit": "%",
   "hint": "Muchos traders prudentes usan en torno al 1 %.",
   "min": 0.1,
   "max": 100
  },
  {
   "key": "sentence",
   "type": "text",
   "label": "Mi frase: «En cualquier operación no perderé más de…»",
   "placeholder": "…y qué hago si una operación pierde más"
  }
 ],
 "calc": "risk-amount",
 "revisit": {
  "days": 7,
  "prompt": "Mira todas las operaciones de la última semana, reales o de práctica. ¿Alguna perdió más que tu límite? Si fue así, ¿qué pasó?"
 }
}
```

**Idea clave:** Decide lo que puedes perder antes de pensar en lo que podrías ganar. Mantenlo pequeño y mantenlo igual.
