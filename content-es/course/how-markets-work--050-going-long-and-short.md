---
title: "Ir largo e ir corto"
module: how-markets-work
order: 50
summary: Puedes ganar tanto si los precios suben como si bajan. Esto es lo que significan realmente ir largo e ir corto, y por qué el corto es más arriesgado.
date: 2026-11-21
needs: order-types
---

Mucha gente piensa que operar solo significa comprar y esperar que suba. También puedes tomar una posición que gana cuando el precio **cae**.

## Largo: ganas cuando el precio sube

Ir **largo** significa comprar. Tienes algo que quieres que valga más.

> **Ejemplo hipotético.** Compras 10 monedas a 100 $ y vendes a 110 $. Ganaste 10 $ por moneda, o sea **100 $**. Si cae a 90 $, has perdido **100 $**.

Lo máximo que puedes perder en un largo simple (sin apalancamiento) es lo que pagaste. Una moneda no puede bajar de 0 $.

## Corto: ganas cuando el precio cae

Ir **corto** significa vender algo que todavía no posees y recomprarlo más tarde, con suerte más barato.

Cómo funciona con un activo prestado: pides prestadas 10 monedas y las vendes a 100 $ (recibes 1.000 $). Si el precio cae a 90 $, compras 10 monedas por 900 $ y las devuelves. Te quedas con la diferencia de **100 $**.

> **Ejemplo hipotético.** La misma operación, pero esta vez sube a 110 $. Recomprar cuesta 1.100 $, así que pierdes **100 $**. Si subiera a 200 $, perderías 1.000 $.

```viz
{
 "type": "bars",
 "unit": "$",
 "signed": true,
 "title": "10 monedas a 100 $: largo o corto",
 "alt": "Gráfico de barras: el largo gana 100 $ si el precio sube a 110 $ y pierde 100 $ a 90 $. El corto gana 100 $ a 90 $, pierde 100 $ a 110 $ y pierde 1000 $ a 200 $.",
 "rows": [
  {
   "label": "Largo, el precio sube a 110 $",
   "value": 100,
   "tone": "gain"
  },
  {
   "label": "Largo, el precio cae a 90 $",
   "value": -100,
   "tone": "loss"
  },
  {
   "label": "Corto, el precio cae a 90 $",
   "value": 100,
   "tone": "gain"
  },
  {
   "label": "Corto, el precio sube a 110 $",
   "value": -100,
   "tone": "loss"
  },
  {
   "label": "Corto, el precio sube a 200 $",
   "value": -1000,
   "tone": "loss"
  }
 ],
 "caption": "Un largo puede perder como mucho lo que pagó. Un corto no tiene techo: cuanto más sube el precio, mayor es la pérdida.",
 "provenance": {
  "math": true
 }
}
```

## Por qué el corto es más arriesgado

- **Un largo puede caer a cero; un corto no tiene techo.** Un precio puede subir sin límite, así que una pérdida puede crecer en teoría sin límite.
- **Costes de préstamo.** A menudo pagas una comisión o una tasa de financiación por mantener un corto.
- **Squeezes.** Si muchos cortos se ven obligados a recomprar a la vez, el precio puede dispararse, lo que obliga a comprar aún más.
- **No siempre disponible.** Algunos activos o brókeres no permiten ir corto.

Por eso los stops importan aún más en corto, y por eso la mayoría de los principiantes deberían aprender primero el largo.

## Ir corto en la práctica

Normalmente no pides prestadas monedas a mano. Las vías habituales son:

- **Trading con margen** en un exchange, pidiendo prestado para ir corto.
- **Futuros perpetuos** o **futuros**, un contrato que gana cuando el precio cae. (Se tratan en una lección posterior.)
- **Productos inversos** que suben cuando cae el mercado.

**Míralo en acción.** Cómo es un short squeeze: [Lee el caso de GameStop](/course/going-further/case-study-gamestop-squeeze/).

## Errores comunes

- Ir corto solo porque «no puede subir más».
- No usar stop en un corto.
- Ignorar las comisiones de financiación o de préstamo.
- Llamar «sobrevalorado» a un mercado y tratarlo como razón para ir corto. Los mercados pueden seguir sobrevalorados mucho tiempo.

## Profundiza

<details><summary>Cobertura (hedging)</summary><p>Una <strong>cobertura</strong> es una posición que tomas para compensar otra. Si tienes monedas y temes una caída a corto plazo, un pequeño corto puede amortiguarla. También elimina parte de las ganancias, así que es un seguro, no dinero gratis.</p></details>

## Compruébalo tú

<details><summary>1. Compras a 20 $ y vendes a 25 $. ¿Largo o corto? ¿Ganancia o pérdida por unidad?</summary><p>Largo, con una ganancia de 5 $ por unidad.</p></details>

<details><summary>2. Vas corto a 20 $ y recompras a 25 $. ¿Ganancia o pérdida por unidad?</summary><p>Una pérdida de 5 $ por unidad.</p></details>

<details><summary>3. ¿Por qué un corto puede perder más que la cantidad puesta?</summary><p>Los precios pueden subir sin límite, y tienes que recomprar al precio más alto.</p></details>

<details><summary>4. ¿Qué es un short squeeze?</summary><p>Los cortos obligados a recomprar a la vez empujan el precio al alza, lo que obliga a comprar aún más.</p></details>

<details><summary>5. Nombra un coste de mantener un corto.</summary><p>Una comisión de préstamo o una tasa de financiación.</p></details>

## Pruébalo (sin dinero real)

En una cuenta de trading en simulado, abre un largo hipotético y un corto hipotético sobre el mismo activo con el mismo tamaño. Mueve el precio mentalmente un 5 % al alza y un 5 % a la baja y anota el resultado de cada uno.

**Idea clave:** El largo gana cuando el precio sube y el corto gana cuando baja. Un largo puede perder como máximo lo que pusiste; un corto puede perder más, así que requiere un cuidado extra.
