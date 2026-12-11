---
title: "El proceso por encima del resultado: juzgar decisiones, no resultados"
module: the-traders-mind
order: 190
summary: Una buena decisión puede perder y una mala puede ganar. Aprende a calificar tus operaciones por cómo las tomaste, no por cómo terminaron.
date: 2026-11-22
needs: think-in-probabilities
section: Protect yourself
---

La idea más liberadora del trading: **un solo resultado te dice muy poco sobre si tu decisión fue buena.**

## La suerte forma parte de toda operación

Incluso un buen plan pierde a menudo. Incluso un plan pobre gana a veces. En una operación o en diez, la suerte puede aplastar a la habilidad.

> **Ejemplo hipotético.** Un trader rompe sus reglas, compra por un rumor sin stop, y sube un 30 %. Otro sigue el plan a la perfección y le salta el stop con una pérdida pequeña. El primero «ganó» y el segundo «perdió». ¿Cuál debería sentirse bien y cuál debería preocuparse?

El segundo tomó una buena decisión y asumió una pérdida normal. El primero tuvo un mal proceso y tuvo suerte. Si el primero lo repite, la suerte acaba por agotarse.

## Las cuatro casillas

| | Buen resultado | Mal resultado |
| --- | --- | --- |
| **Buen proceso** | Ganancia merecida | Mala suerte: sigue adelante |
| **Mal proceso** | Suerte tonta: peligrosa | Pérdida merecida: arréglalo |

La mayoría de los traders sienten las casillas de arriba a la izquierda y de abajo a la derecha. Las otras dos son donde están las lecciones de verdad.

```viz
{
 "type": "flow",
 "title": "Las cuatro casillas",
 "arrows": false,
 "items": [
  {
   "title": "Ganancia merecida",
   "tone": "gain",
   "text": "Buen proceso, buen resultado.",
   "label": "Buen proceso"
  },
  {
   "title": "Mala suerte: sigue",
   "tone": "blue",
   "text": "Buen proceso, mal resultado.",
   "label": "Buen proceso"
  },
  {
   "title": "Suerte tonta: peligrosa",
   "tone": "loss",
   "text": "Mal proceso, buen resultado. Enseña la lección equivocada.",
   "label": "Mal proceso"
  },
  {
   "title": "Pérdida merecida: corrígela",
   "tone": "loss",
   "text": "Mal proceso, mal resultado.",
   "label": "Mal proceso"
  }
 ]
}
```

## Qué cuenta como buen proceso

- La operación encajaba con un **setup escrito**.
- El riesgo estaba **dentro de tu límite** y el stop estaba puesto.
- Los costes eran **conocidos**.
- Estabas **tranquilo y descansado**, sin perseguir nada.
- **Seguiste** tus reglas de salida.
- La **anotaste** en el diario.

Si puedes marcar todo eso, fue una buena operación, sea cual sea el resultado.

## Cómo calificarte

En tu diario, da a cada operación dos notas separadas:

1. **Nota de proceso** (por ejemplo de 0 a 5, según la lista de arriba).
2. **Resultado** (en R).

En tu revisión semanal, mira primero las notas de proceso. Los resultados van después. Apunta a subir la nota media de proceso. Con el tiempo, los resultados tienden a seguir, pero tú controlas el proceso y no el resultado.

## Por qué ayuda a tu mente

- Dejas de oscilar entre la euforia y la desesperación en cada operación.
- Puedes asumir una pérdida sin dudar de todo.
- Puedes rechazar una ganancia afortunada como motivo para saltarte las reglas.
- Puedes seguir operando durante una mala racha normal.

## Lo que no es

El proceso no excusa un sistema que nunca funciona. Si tus conjuntos de operaciones, seguidos a la perfección, pierden dinero en una muestra **grande**, el sistema debe cambiar (mira la lección de cuándo cambiar tus reglas). El proceso por encima del resultado se aplica a operaciones sueltas y rachas cortas, no a ignorar los datos para siempre.

## Errores comunes

- Felicitarte por ganancias afortunadas.
- Culparte por pérdidas normales.
- Cambiar el sistema tras una pérdida.
- No tener nota de proceso, así que no hay nada que mejorar.

## Profundiza

<details><summary>Resulting</summary><p>Los jugadores de póker lo llaman «resulting»: juzgar una decisión por su resultado. Es uno de los errores de pensamiento más comunes en cualquier campo con incertidumbre. Notar que lo haces es el primer paso para dejarlo.</p></details>

## Compruébalo tú

<details><summary>1. Un trader rompe las reglas y gana. ¿Es una buena operación?</summary><p>No. El resultado fue bueno, el proceso no.</p></details>

<details><summary>2. Un trader sigue el plan y asume una pérdida pequeña. ¿Buena o mala operación?</summary><p>Una buena operación. El proceso fue correcto y la pérdida es normal.</p></details>

<details><summary>3. ¿Con qué calificas cada operación?</summary><p>Una nota de proceso y un resultado.</p></details>

<details><summary>4. ¿Qué es «resulting»?</summary><p>Juzgar una decisión por cómo salió en lugar de por cómo se tomó.</p></details>

<details><summary>5. ¿Cuándo debe cambiar el propio sistema?</summary><p>Cuando una muestra grande de operaciones seguidas muestra que no funciona, no tras una pérdida.</p></details>

## Pruébalo (sin dinero real)

Mira tus últimas cinco operaciones (reales o de práctica). Da a cada una una nota de proceso de 0 a 5 usando la lista y luego anota el resultado. ¿En qué casilla de las cuatro cayó cada una?

```practice
{
 "id": "mind-process-score",
 "title": "Califica una operación por su proceso",
 "intro": "Elige una operación reciente, real o de práctica. Puntúa la decisión, no el resultado.",
 "fields": [
  {
   "key": "trade",
   "type": "text",
   "label": "Qué operación"
  },
  {
   "key": "score",
   "type": "number",
   "label": "Nota de proceso, de 0 a 5",
   "hint": "Un punto por cada punto de la lista que seguí.",
   "min": 0,
   "max": 5,
   "step": 1
  },
  {
   "key": "result",
   "type": "text",
   "label": "Resultado, con palabras (ganó, perdió, cuánto)"
  },
  {
   "key": "lesson",
   "type": "long",
   "label": "Qué repetiría y qué cambiaría"
  }
 ],
 "revisit": {
  "days": 14,
  "prompt": "Puntúa tu siguiente operación igual. ¿Un mal proceso a veces gana? ¿Qué te dice eso?"
 }
}
```

**Idea clave:** Califica la decisión, no el resultado. El buen proceso gana con el tiempo; la suerte se compensa.
