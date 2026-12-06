---
title: Capitalización de mercado, oferta y desbloqueos de tokens
module: read-the-market
order: 70
summary: Por qué una moneda de 0,01 $ no es «barata», cómo calcular lo que vale el conjunto y cómo la oferta nueva puede pesar sobre un precio.
date: 2026-11-21
section: The story
needs: what-a-market-is
---

«¡Solo vale un céntimo, imagina si llega a un dólar!» Es uno de los pensamientos más comunes entre principiantes en cripto. Esta lección explica por qué el precio de una sola moneda casi no te dice si es barata o cara.

## Primero, las palabras

La **capitalización de mercado** (market cap) es el valor total de todo lo que hay ahí fuera: **precio × número de monedas (o acciones) en circulación**.

La **oferta circulante** es cuántas monedas están realmente en el mercado ahora.

La **oferta total o máxima** es cuántas existirán al final, incluidas las que aún no se han liberado.

El **valor totalmente diluido (FDV)** es el precio × la oferta máxima: lo que valdría el conjunto si todas las monedas ya estuvieran en circulación.

Un **desbloqueo** (unlock) es cuando se liberan monedas que estaban retenidas (a menudo para el equipo, los primeros inversores o recompensas) y pueden venderse.

## El precio solo no significa nada

> **Ejemplo hipotético.** Dos monedas inventadas.

| | Moneda A | Moneda B |
| --- | --- | --- |
| Precio | 0,01 $ | 50 $ |
| Oferta circulante | 500.000 millones | 10 millones |
| Capitalización | **5.000 millones $** | **500 millones $** |

La moneda A parece barata a un céntimo. Pero el mercado ya la valora en **diez veces** la moneda B. Para que la moneda A llegue a 1 $, su capitalización tendría que ser de **500.000 millones $**, más que la mayoría de las empresas del planeta.

<div class="calc" data-calc="market-cap">
  <p class="calc-row"><label>Precio $<input data-in="price" type="number" min="0" step="any" value="0.01" inputmode="decimal"></label></p>
  <p class="calc-row"><label>Oferta circulante <input class="wide" data-in="circ" type="number" min="0" step="any" value="500000000000" inputmode="decimal"></label></p>
  <p class="calc-row"><label>Oferta máxima <input class="wide" data-in="max" type="number" min="0" step="any" value="1000000000000" inputmode="decimal"></label></p>
  <p class="calc-out">Capitalización: <strong data-out="mcap">$5 billion</strong>. Valor totalmente diluido: <b data-out="fdv">$10 billion</b>. Aún por liberar: <b data-out="locked">50%</b> de la oferta.</p>
</div>

```viz
{
 "type": "bars",
 "unit": "$",
 "title": "Precio por moneda frente al valor total",
 "alt": "Gráfico de barras de capitalización: la moneda A a 0,01 $ con 500.000 millones de monedas vale 5000 millones $. La moneda B a 50 $ con 10 millones de monedas vale 500 millones $.",
 "rows": [
  {
   "label": "Moneda A: 0,01 $ × 500.000 millones",
   "value": 5000,
   "text": "5000 millones $"
  },
  {
   "label": "Moneda B: 50 $ × 10 millones",
   "value": 500,
   "text": "500 millones $"
  }
 ],
 "caption": "La moneda «barata» ya vale diez veces más que la otra.",
 "provenance": {
  "math": true
 }
}
```

## Las acciones funcionan igual

Una acción de 500 $ no es más «cara» que una de 5 $. Lo que importa es el valor total de la empresa comparado con lo que gana y posee. Los sitios que listan empresas por capitalización lo muestran lado a lado.

## Oferta que aún no ha llegado

Aquí es donde importa el FDV. Si una moneda tiene solo el **20 %** de su oferta en circulación, el otro **80 %** llegará con el tiempo. Cada desbloqueo añade monedas que sus dueños pueden querer vender.

Esto no significa que el precio deba caer el día del desbloqueo. A veces los desbloqueos se esperan y ya están reflejados en el precio. Pero **más oferta necesita más compradores solo para mantener el precio**. Una gran diferencia entre capitalización y FDV conviene conocerla antes de comprar.

## Dónde encontrarlo

La mayoría de los sitios de datos cripto muestran la oferta circulante, la máxima, la capitalización y el FDV de cada moneda, y muchos muestran el calendario de desbloqueos. Los propios documentos del proyecto suelen listar quién tiene qué y cuándo se desbloquea. Trata cualquier fuente única como punto de partida y comprueba una segunda.

## Errores comunes

- Juzgar una moneda como «barata» porque su precio es bajo.
- Ignorar la diferencia entre capitalización y valor totalmente diluido.
- No mirar el calendario de desbloqueos.

## Profundiza

<details><summary>Oferta circulante frente a total</summary><p>La oferta circulante es lo que se puede negociar ahora. La oferta total incluye monedas aún no liberadas. Una moneda con poca oferta circulante puede parecer más barata de lo que es sobre una base totalmente diluida.</p></details>

## Compruébalo tú

<details><summary>1. Una moneda cuesta 0,001 $. ¿Es barata?</summary><p>No puedes saberlo por el precio. Multiplícalo por la oferta circulante para obtener la capitalización y compara eso.</p></details>

<details><summary>2. Capitalización de 200 millones $, FDV de 2.000 millones $. ¿Qué te dice la diferencia?</summary><p>Solo está en circulación cerca del 10 % de la oferta. El otro 90 % se liberará con el tiempo, lo que añade posibles vendedores.</p></details>

<details><summary>3. Para que una moneda de 0,01 $ con 500.000 millones en circulación llegue a 1 $, ¿cuál tendría que ser su capitalización?</summary><p>500.000 millones $ (500.000 millones × 1 $).</p></details>

<details><summary>4. Una moneda cuesta 0,01 $ y tiene 100.000 millones en circulación. ¿Cuál es su capitalización?</summary><p>1.000 millones $. El precio solo no dice nada del valor.</p></details>

<details><summary>5. ¿Por qué puede importar un desbloqueo para el precio?</summary><p>Llega oferta nueva y algunos poseedores pueden querer vender, así que hacen falta más compradores para sostener el precio.</p></details>

## Pruébalo (sin dinero real)

Elige una moneda que conozcas. Busca su precio, su oferta circulante y su oferta máxima. Usa la calculadora para sacar la capitalización, el FDV y cuánto queda por liberar.

**Idea clave:** Un precio suelto no te dice nada del valor. Mira la capitalización y cuánta oferta está aún en camino.
