---
title: Tu plan de operaciones en una página
module: build-a-system
order: 20
summary: Una plantilla para rellenar que convierte todo lo de los dos primeros módulos en una página que puedes revisar antes de cada operación.
date: 2026-11-21
needs: why-a-written-system, size-your-trade-from-your-stop, stop-losses
---

La lección anterior dijo que un sistema tiene que estar escrito. Esta lección te da la página donde escribirlo. Mantenlo en **una sola página**: si no cabe, es demasiado complicado para seguirlo bajo presión.

## Dos palabras primero

**Plan de operaciones** es tu sistema en una página: las reglas que se aplican a cada operación.

**Setup** (configuración) es la situación concreta que buscas antes de plantearte una operación. Por ejemplo, «el precio retrocede a una zona de soporte en una tendencia alcista en el gráfico diario».

## La plantilla

Cópiala en un lugar donde la veas. Rellena cada línea.

```
MI PLAN DE OPERACIONES
Versión: ___   Fecha: ________

1. Mercados que opero:  ____________
2. Marco temporal: ______
   También miro: ______
3. Mi setup, en una frase:
   ___________________________
4. Entro cuando: ____________
5. Mi stop va: _____________
6. Mi objetivo va: ___________
7. Riesgo por operación: ___%
8. Máx. de operaciones al día: ___
9. Paro por hoy tras
   perder: ___%
10. No opero cuando:
   ___________________________
```
## Un ejemplo relleno

> **Ejemplo hipotético.** Un posible plan de principiante, para mostrar el nivel de detalle. No es una recomendación, y no se afirma que el setup sea rentable.

1. **Mercados:** solo dos monedas grandes y líquidas.
2. **Marco temporal:** diario. También miro el semanal.
3. **Setup:** en una tendencia alcista semanal, el precio retrocede a una zona donde dio la vuelta al alza al menos dos veces antes.
4. **Entrada:** cuando una vela diaria cierra de nuevo por encima de esa zona.
5. **Stop:** justo por debajo del mínimo del retroceso.
6. **Objetivo:** cerca del último máximo antes del retroceso. Si es menos de 2:1, me salto la operación.
7. **Riesgo:** 1 % de mi cuenta.
8. **Máx. de operaciones al día:** 1.
9. **Paro del día tras perder:** 2 %.
10. **No opero:** en las 24 horas previas a una decisión importante de tipos de interés, ni cuando estoy cansado, disgustado o intentando recuperar una pérdida.

Fíjate en que cada línea enlaza con una lección anterior: marcos temporales, soporte, stops, riesgo y beneficio, riesgo por operación, grandes eventos.

```viz
{
 "type": "flow",
 "title": "Una regla que otra persona podría seguir",
 "arrows": false,
 "items": [
  {
   "title": "«Cuando tenga buena pinta»",
   "tone": "loss",
   "text": "Un estado de ánimo, no una regla. Dos personas harían operaciones distintas.",
   "label": "Vaga"
  },
  {
   "title": "«Cuando una vela diaria cierre de nuevo por encima de la zona»",
   "tone": "gain",
   "text": "Cualquiera que la lea hace la misma operación.",
   "label": "Concreta"
  }
 ]
}
```

## Reglas para las reglas

- **Lo concreto vence a lo vago.** «Cuando se ve bien» no es una regla. «Cuando una vela diaria cierra de nuevo por encima de la zona» sí lo es.
- **Menos mercados es más fácil.** Uno o dos mercados conocidos y líquidos te dan menos que vigilar y operaciones más comparables.
- **Fecha cada versión.** La cambiarás (la lección sobre cambiar tus reglas explica cuándo). Ponerle fecha te permite comparar.
- **Planifica el «no».** La línea 10 es tan importante como la 4. La mayoría de los buenos sistemas pasan la mayor parte del tiempo diciendo que no.

## Errores comunes

- Escribir un plan tan largo que nunca se lee.
- Dejar el stop fuera de la plantilla.
- No comprobar si podrías seguirlo un mal día.

## Profundiza

<details><summary>Haz las reglas binarias</summary><p>Una buena regla es una a la que puedes responder sí o no. «Compra cuando se vea fuerte» es vago. «Compra cuando el precio cierre por encima de la media de 20 días» se puede comprobar.</p></details>

## Compruébalo tú

<details><summary>1. ¿Es «compro cuando el gráfico parece alcista» una regla utilizable?</summary><p>No. Es demasiado vaga. Otra persona no podría seguirla y obtener la misma operación. Describe exactamente lo que ves.</p></details>

<details><summary>2. ¿Por qué mantener el plan en una página?</summary><p>Para poder revisarlo de verdad antes de cada operación, también cuando estás estresado.</p></details>

<details><summary>3. ¿Por qué poner fecha a cada versión de tu plan?</summary><p>Para saber qué operaciones se hicieron con qué reglas y poder comparar versiones con justicia.</p></details>

<details><summary>4. ¿Por qué mantener el plan en una página?</summary><p>Un plan corto se puede seguir bajo presión.</p></details>

<details><summary>5. ¿Qué hace que una regla sea «seguible»?</summary><p>Se puede responder sí o no sin interpretación.</p></details>

## Pruébalo (sin dinero real)

Rellena la plantilla con tus propias respuestas, usando la Operación 1 de Cómo funcionan los mercados como ejemplo. Donde aún no lo sepas, escribe tu mejor suposición y márcala con un signo de interrogación. Luego léela como si fuera de un desconocido: ¿podría seguirla?

```practice
{
 "id": "system-trade-plan",
 "title": "Escribe tu plan de operaciones de una página",
 "intro": "Rellena las diez líneas de la plantilla. Donde aún no lo sepas, escribe tu mejor suposición con un signo de interrogación. Podrás cambiarlo después.",
 "fields": [
  {
   "key": "markets",
   "type": "text",
   "label": "1. Mercados en los que opero"
  },
  {
   "key": "timeframe",
   "type": "text",
   "label": "2. Marco temporal y qué más reviso"
  },
  {
   "key": "setup",
   "type": "long",
   "label": "3. Mi setup, en una frase"
  },
  {
   "key": "entry",
   "type": "text",
   "label": "4. Entro cuando"
  },
  {
   "key": "stop",
   "type": "text",
   "label": "5. Mi stop va"
  },
  {
   "key": "target",
   "type": "text",
   "label": "6. Mi objetivo va"
  },
  {
   "key": "risk",
   "type": "number",
   "label": "7. Riesgo por operación",
   "unit": "%",
   "min": 0.1,
   "max": 100
  },
  {
   "key": "trades",
   "type": "number",
   "label": "8. Máximo de operaciones al día",
   "min": 1,
   "step": 1
  },
  {
   "key": "daystop",
   "type": "number",
   "label": "9. Paro el día después de perder",
   "unit": "%",
   "min": 0.1,
   "max": 100
  },
  {
   "key": "never",
   "type": "long",
   "label": "10. No opero cuando"
  }
 ],
 "revisit": {
  "days": 7,
  "prompt": "Vuelve a leer el plan tras tus próximas operaciones. ¿Qué línea rompiste primero? Arregla esa línea o arregla el hábito."
 }
}
```

**Idea clave:** Pon todo tu sistema en una página. Si una regla no se puede escribir con claridad, no se puede seguir bajo presión.
