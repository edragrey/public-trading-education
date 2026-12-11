---
title: El apalancamiento en palabras sencillas
module: survive-first
order: 110
section: Leverage
summary: Qué son el apalancamiento y el margen, por qué hacen mayores las ganancias y las pérdidas a la misma velocidad y qué cuestan.
date: 2026-11-23
needs: going-long-and-short, size-your-trade-from-your-stop
---

Verás el apalancamiento por todas partes en cripto: «10x», «50x», «100x» en la pantalla de trading de cada exchange. Esta lección corta explica lo que hace realmente, antes de que la siguiente muestre lo que pasa cuando sale mal.

## Dos palabras

- El **margen** es el dinero que pones para abrir una operación. Piénsalo como un depósito.
- El **apalancamiento** te permite abrir una operación mayor que ese depósito. En una operación con préstamo de margen, pides fondos prestados. En los futuros, el margen es la garantía de un contrato que te da exposición a una posición mayor.

Con **5x**, 100 $ de margen abren una **posición de 500 $**. Con **10x**, los mismos 100 $ abren **1.000 $**.

## Hace mayores las dos direcciones

> **Ejemplo hipotético.** Los números son inventados, pero la aritmética es exacta. Se dejan fuera las comisiones.

Pones **100 $** con **5x**, así que tu posición es de **500 $**.

| El precio se mueve | Tu posición | Sobre tus 100 $ |
| --- | --- | --- |
| sube un 4 % | +20 $ | **+20 %** |
| baja un 4 % | −20 $ | **−20 %** |
| baja un 20 % | −100 $ | **−100 %, todo** |

El apalancamiento no hace que tengas más razón. Hace que cada movimiento, bueno o malo, golpee más fuerte tu margen. Un pequeño movimiento en tu contra se convierte en una gran pérdida de tu depósito.

```viz
{
 "type": "bars",
 "unit": "%",
 "signed": true,
 "title": "100 $ de margen a 5x: qué le hace cada movimiento",
 "alt": "Gráfico de barras: con 100 $ a 5x, una subida del 4 % da +20 % sobre tu dinero, una bajada del 4 % da menos 20 % y una bajada del 20 % da menos 100 %, todo.",
 "rows": [
  {
   "label": "El precio sube un 4 %",
   "value": 20,
   "tone": "gain"
  },
  {
   "label": "El precio baja un 4 %",
   "value": -20,
   "tone": "loss"
  },
  {
   "label": "El precio baja un 20 %",
   "value": -100,
   "tone": "loss"
  }
 ],
 "caption": "Cada movimiento pesa cinco veces más sobre tus 100 $. Una caída del 20 % del precio se lo lleva todo.",
 "provenance": {
  "math": true
 }
}
```

## Dónde te lo encuentras

El apalancamiento suele venir con los **futuros** (a menudo llamados «perps» en cripto) y el **trading con margen**. Comprar una moneda o una acción directamente, con tu propio dinero, no tiene apalancamiento: eso es 1x.

## Qué cuesta

- **Comisiones sobre la posición completa.** Normalmente pagas comisiones de trading sobre los 500 $, no sobre tus 100 $.
- **Financiación.** Muchos futuros de cripto cobran o pagan una pequeña comisión de «financiación» cada pocas horas mientras mantienes la posición.
- **Modo de margen.** Margen «aislado» significa que solo puede perderse el margen que elegiste para esta operación. Margen «cruzado» significa que todo tu saldo respalda la operación, así que una mala operación puede consumirlo todo. Comprueba cuál está activado antes de operar.

## ¿Deberías usarlo?

Mientras aprendes, este curso sugiere que no. No porque el apalancamiento sea malo, sino porque añade una nueva forma de perder (que el exchange te cierre) además de todo lo demás. La siguiente lección muestra exactamente cómo funciona eso, y la única comprobación que evita que te sorprenda.

**Míralo en acción.** El apalancamiento y las compras forzadas en un hecho real: [Lee el caso de GameStop](/course/going-further/case-study-gamestop-squeeze/).

## Errores comunes

- Usar un apalancamiento alto porque el tamaño de la posición parece pequeño.
- Tratar el apalancamiento como una forma de acertar más a menudo.
- Abrir una operación apalancada sin stop.

## Profundiza

<details><summary>Apalancamiento y margen</summary><p>El margen es el dinero que pones. Un apalancamiento de 10x significa una posición que vale diez veces tu margen. Un movimiento de aproximadamente el 10 % en tu contra puede borrar el margen.</p></details>

## Compruébalo tú

<details><summary>1. Pones 200 $ con 3x. ¿De qué tamaño es tu posición?</summary><p>600 $ (200 × 3).</p></details>

<details><summary>2. Con 10x, el precio se mueve un 2 % en tu contra. ¿Más o menos cuánto de tu margen has perdido?</summary><p>Aproximadamente el 20 % (2 % × 10), antes de comisiones.</p></details>

<details><summary>3. ¿El apalancamiento hace que aciertes más a menudo?</summary><p>No. Solo hace que cada movimiento cuente más.</p></details>

<details><summary>4. ¿Qué hace un apalancamiento de 5x con un movimiento del 4 % en tu contra?</summary><p>Actúa como un movimiento del 20 % sobre tu margen.</p></details>

<details><summary>5. ¿Cambia el apalancamiento tus probabilidades de acertar?</summary><p>No. Cambia el tamaño de la oscilación, no las probabilidades.</p></details>

**Idea clave:** El apalancamiento hace tu operación mayor que tu dinero, así que cada movimiento en tu contra golpea más fuerte tu margen. Cambia el tamaño de la oscilación, no las probabilidades de acertar.
