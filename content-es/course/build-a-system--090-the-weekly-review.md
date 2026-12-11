---
title: La revisión semanal
module: build-a-system
order: 90
summary: Una rutina semanal de 20 minutos que convierte tu diario en lecciones, sin reaccionar de forma exagerada a una semana buena o mala.
date: 2026-11-21
needs: keeping-a-trading-journal
---

Un diario por sí solo es solo un montón de notas. Una vez a la semana, te sientas y lo lees. Esa es la **revisión semanal**: el momento en que tus operaciones se convierten en lecciones.

## Una palabra primero

**Revisión** aquí significa mirar atrás las operaciones de la semana con ojos frescos, fuera del horario de mercado, para detectar pautas. No trata del resultado. Trata de cómo llegaste a él.

## La rutina de 20 minutos

Elige una hora fija en la que los mercados estén tranquilos para ti, como el domingo por la mañana. Luego repasa cinco preguntas.

**1. Los números (5 minutos).**
¿Cuántas operaciones? ¿Resultado total en R? ¿Mayor ganancia y pérdida en R? ¿Alguna pérdida mayor que −1R?

**2. ¿Seguí el plan? (5 minutos)**
Cuenta las operaciones en que respondiste «no». Suma sus resultados por separado. Suele ser el número más útil de la semana.

**3. Pautas (5 minutos).**
¿Algo que se repite? ¿La misma hora del día, el mismo estado de ánimo, el mismo error, el mismo mercado?

**4. Una cosa que mantener, una cosa que cambiar (3 minutos).**
Solo una de cada. No una lista.

**5. La próxima semana (2 minutos).**
¿Grandes eventos programados (ver la lección de noticias y grandes eventos)? ¿Alguna regla a la que prestarás especial atención?

## Una revisión hipotética

> **Ejemplo hipotético.** Una semana inventada para un principiante inventado.

- **Números:** 6 operaciones, total −1,4R. Una pérdida de −1,8R.
- **Plan seguido:** 4 operaciones sí (total +0,9R), 2 operaciones no (total −2,3R).
- **Pauta:** las dos infracciones ocurrieron en la hora siguiente a una pérdida.
- **Mantener:** esperar al cierre diario antes de entrar. **Cambiar:** tras una pérdida, ninguna operación nueva hasta el día siguiente.
- **Próxima semana:** decisión de tipos de interés el miércoles; sin operaciones nuevas ese día.

La semana fue a la baja. Pero las operaciones del sistema fueron al alza, y toda la pérdida vino de dos operaciones impulsivas. Es una lección muy distinta de «mi estrategia no funciona».

```viz
{
 "type": "bars",
 "title": "De dónde salió la pérdida de la semana",
 "alt": "Gráfico de barras: 4 operaciones que siguieron el plan ganaron +0,9R, 2 que lo rompieron perdieron 2,3R y la semana terminó en menos 1,4R.",
 "rows": [
  {
   "label": "4 operaciones, plan seguido",
   "value": 0.9,
   "text": "+0,9R",
   "tone": "gain"
  },
  {
   "label": "2 operaciones, plan roto",
   "value": -2.3,
   "text": "−2,3R"
  },
  {
   "label": "Toda la semana",
   "value": -1.4,
   "text": "−1,4R"
  }
 ],
 "caption": "Las operaciones del sistema ganaron. Toda la pérdida vino de dos operaciones impulsivas.",
 "provenance": {
  "constructed": true,
  "text": "Ejemplo construido: las operaciones son inventadas."
 }
}
```

## No reacciones de más a una sola semana

Una semana es una muestra diminuta. Una mala semana **siguiendo tu plan** no es motivo para cambiar el plan. Una buena semana **rompiendo tu plan** no es motivo para seguir rompiéndolo. La lección sobre cambiar tus reglas cubre cuándo están justificados los cambios.

## Errores comunes

- Revisar solo las mayores ganancias y pérdidas.
- Cambiar varias cosas tras una semana.
- Saltarte la revisión cuando los resultados son buenos.

## Profundiza

<details><summary>Compara el proceso, no solo el beneficio</summary><p>Separa las operaciones en «seguí el plan» y «rompí el plan». Si las infracciones cuestan dinero, arregla el comportamiento antes de cambiar el sistema.</p></details>

## Compruébalo tú

<details><summary>1. Tu semana fue a la baja en total, pero todas las operaciones que siguieron tu plan fueron al alza. ¿Cuál es la lección?</summary><p>Las pérdidas vinieron de romper el plan. Arregla el comportamiento, no el sistema.</p></details>

<details><summary>2. ¿Cuántas cosas debes cambiar tras una revisión semanal?</summary><p>Una. Cambiar muchas a la vez hace imposible saber qué ayudó.</p></details>

<details><summary>3. Tuviste una gran semana ignorando tus reglas de stop. ¿Debes seguir haciéndolo?</summary><p>No. Una buena semana tiene mucho de suerte. Romper las reglas de stop es como ocurren las grandes pérdidas de Survive first.</p></details>

<details><summary>4. ¿Cuántas cosas debes cambiar tras una revisión?</summary><p>Una como máximo.</p></details>

<details><summary>5. ¿Por qué separar las operaciones de plan seguido y plan roto?</summary><p>Muestra si el problema es el sistema o tu comportamiento.</p></details>

## Pruébalo (sin dinero real)

Pon en tu calendario una revisión semanal de 20 minutos a la misma hora cada semana. Usa las cinco preguntas, aunque solo tengas operaciones de práctica.

```practice
{
 "id": "system-weekly-review",
 "title": "Haz tu primera revisión semanal",
 "intro": "Veinte minutos con tu diario. Cuenta con honestidad y elige un cambio como máximo. Cada revisión nueva sustituye a esta respuesta.",
 "fields": [
  {
   "key": "when",
   "type": "text",
   "label": "Mi día y hora de revisión"
  },
  {
   "key": "followed",
   "type": "number",
   "label": "Operaciones en las que seguí el plan",
   "min": 0,
   "step": 1
  },
  {
   "key": "broke",
   "type": "number",
   "label": "Operaciones en las que rompí el plan",
   "min": 0,
   "step": 1
  },
  {
   "key": "change",
   "type": "long",
   "label": "Lo único que cambio esta semana (o «nada»)"
  }
 ],
 "revisit": {
  "days": 7,
  "prompt": "Una semana después: ¿ayudó el cambio? Mantenlo, quítalo o prueba otra cosa."
 }
}
```

**Idea clave:** Una vez a la semana, lee tu diario, separa plan seguido de plan roto y cambia una cosa como máximo.
