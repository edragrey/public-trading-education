---
title: "Consistencia: opera la serie, no la operación"
module: the-traders-mind
order: 70
summary: Hacer lo mismo sensato una y otra vez es donde una ventaja da fruto. Así se ve en el día a día.
date: 2026-11-22
needs: think-in-probabilities, a-pre-trade-checklist
section: Understand yourself
---

**Consistencia** significa seguir tu plan de la misma manera cada vez, sea cual sea el último resultado. Es menos emocionante de lo que suena. Ese es el sentido.

## Piensa en conjuntos de operaciones

En lugar de preguntarte «¿ganará esta operación?», pregúntate «si hago mis próximos 20 setups exactamente según las reglas, ¿cómo espero que vaya?»

> **Ejemplo hipotético.** Plan: 40 % de acierto, beneficio de 2 a 1, riesgo del 1 %. En 20 operaciones esperarías unas 8 ganadoras y 12 perdedoras: 8 × 2 − 12 × 1 = +4R. Pero unas 20 concretas podrían verse bastante distintas. El objetivo es hacer las 20 de la misma manera.

```viz
{
 "type": "chart",
 "x": "index",
 "padRight": 30,
 "title": "8 ganadoras, 12 perdedoras y aun así +4R",
 "alt": "Total acumulado de 20 operaciones hipotéticas con un 40 % de aciertos y beneficio 2 a 1: 8 ganadoras de +2R y 12 perdedoras de −1R. Baja de cero al principio y termina en +4R.",
 "xLabel": "Número de operación",
 "y": {
  "min": -4,
  "max": 6,
  "ticks": 6
 },
 "levels": [
  {
   "y": 0,
   "tone": "muted"
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 0],
    [1, -1],
    [2, 1],
    [3, 0],
    [4, -1],
    [5, -2],
    [6, 0],
    [7, -1],
    [8, -2],
    [9, 0],
    [10, -1],
    [11, 1],
    [12, 0],
    [13, -1],
    [14, 1],
    [15, 0],
    [16, 2],
    [17, 1],
    [18, 3],
    [19, 2],
    [20, 4]
   ],
   "tone": "ink",
   "step": 1,
   "end": "+4R"
  }
 ],
 "caption": "8 × 2R - 12 × 1R = +4R. Sáltate tres de las ganadoras por dudas y la misma serie termina en −2R.",
 "provenance": {
  "constructed": true,
  "text": "Ejemplo construido: las operaciones son inventadas."
 }
}
```

## Qué incluye la consistencia

- El mismo riesgo por operación (un porcentaje fijo).
- La misma lista antes de entrar.
- Las mismas reglas de salida, incluidos los stops.
- La misma entrada de diario después.
- Hacer **todos** los setups válidos, y **solo** los setups válidos.

## Qué la rompe

- Rachas ganadoras que suben la confianza y el tamaño.
- Rachas perdedoras que te hacen dudar de un buen plan.
- El aburrimiento que te empuja a operaciones de baja calidad.
- Cambiar las reglas a mitad de operación.

## Lo aburrido es bueno

Cuando tu trading se siente rutinario, con los mismos pasos y poco drama, suele ser señal de que lo haces bien. La emoción y el pavor sugieren que las emociones están al volante.

## Revisa por lotes

Revisa el plan tras un número fijo de operaciones (digamos 20 o 30), no tras cada una. Si los datos dicen que no funciona, cámbialo deliberadamente, una cosa cada vez, como describen las lecciones anteriores sobre revisiones y cambios de reglas.

## Errores comunes

- Cambiar el tamaño según los resultados recientes.
- Saltarte setups válidos tras una pérdida.
- Revisar el plan tras cada operación.

## Profundiza

<details><summary>Varianza y tamaño de muestra</summary><p>Cuantas menos operaciones, más amplio el abanico de resultados posibles. Por eso los lotes de 20 a 30 son un mínimo para un primer vistazo, y más es mejor.</p></details>

## Compruébalo tú

<details><summary>1. ¿Qué significa «operar la serie»?</summary><p>Juzgar y seguir tu plan a lo largo de un conjunto de operaciones, no operación por operación.</p></details>

<details><summary>2. Plan: 40 % de acierto, beneficio de 2 a 1. ¿Cuál es aproximadamente el resultado esperado en 20 operaciones, en R?</summary><p>8 ganadoras × 2 − 12 perdedoras × 1 = +4R, aunque el resultado real puede diferir.</p></details>

<details><summary>3. Nombra dos cosas que incluye la consistencia.</summary><p>Por ejemplo riesgo fijo por operación, la misma lista, las mismas salidas, la misma entrada de diario.</p></details>

<details><summary>4. ¿Por qué puede ser buena señal una sensación rutinaria y aburrida?</summary><p>Sugiere que las emociones no dirigen las decisiones.</p></details>

<details><summary>5. ¿Cuándo debes revisar el plan?</summary><p>Tras un lote fijo de operaciones (por ejemplo 20 o 30), no tras cada operación.</p></details>

## Pruébalo (sin dinero real)

Escribe tu propia lista de consistencia: riesgo, lista, salidas, diario. Márcala en cada operación de práctica.

**Idea clave:** La consistencia es hacer lo mismo sensato, operación tras operación, y dejar que la ventaja se desarrolle.


*Esta lección está inspirada en las ideas de *Trading in the Zone*, de Mark Douglas. Está escrita con nuestras propias palabras, y el libro merece mucho la pena leído entero.*

**Contenido educativo, no asesoramiento financiero.**
