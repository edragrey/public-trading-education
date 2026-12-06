---
title: "Leer un gráfico de arriba abajo, de principio a fin"
module: read-the-market
order: 65
section: The chart
summary: Un orden repetible para leer cualquier gráfico, de la visión general a un plan, desarrollado con un ejemplo hipotético.
date: 2026-11-26
needs: trends-ranges-support-resistance, volatility-and-atr
---

Ya conoces varias herramientas. La habilidad está en usarlas en un **orden** sensato, para no saltar directamente a un gráfico diminuto y perderte. Esta lección las junta.

## Primero, dos palabras

**De arriba abajo** (top-down) significa empezar por la visión general (un marco temporal largo) y acercarte paso a paso.

**Confluencia** significa varias pistas independientes que apuntan en la misma dirección. Una pista es débil; varias juntas son más fuertes. Ninguna es una garantía.

## Los seis pasos

1. **Marco temporal mayor: ¿cuál es la tendencia?** Semanal o diario. ¿Sube, baja o va de lado?
2. **Marca las zonas clave:** soportes, resistencias y líneas de tendencia.
3. **¿Dónde está el precio ahora?** ¿Cerca de una zona, o en medio de la nada?
4. **Comprueba los extras:** medias móviles, volumen, RSI. ¿Coinciden o no?
5. **Acércate para el momento:** un marco menor (4 horas o 1 hora) para una entrada y un stop precisos.
6. **Escribe el plan:** entrada, stop (dimensionado con el ATR), objetivo, tamaño.

## Un ejemplo desarrollado

> **Moneda hipotética, números inventados.**
> 1. **Semanal:** máximos y mínimos más altos durante meses. Tendencia alcista.
> 2. **Diario:** soporte hacia 80 $ (tocado tres veces); una línea de tendencia ascendente cercana; resistencia en 120 $.
> 3. **Ahora:** el precio ha retrocedido de 115 $ a unos 84 $, cerca de ese soporte y de la línea.
> 4. **Extras:** el retroceso vino con **menos volumen**; la media móvil de 50 días está cerca de 82 $; el RSI se ha enfriado de sobrecompra a la zona media. En general coinciden.
> 5. **4 horas:** el precio marcó un mínimo más alto y rebotó con una vela alcista en 85 $.
> 6. **Plan:** compra a 85 $. El ATR es 4 $, así que stop a 2 × ATR por debajo = **77 $**. Objetivo cerca de 115 $, unos 3,75R (riesgo 8 $, beneficio 30 $). Arriesga el 1 % de la cuenta.
>
> Varias pistas coinciden. Sigue siendo solo un plan. Si salta el stop, el plan era erróneo y la pérdida es pequeña.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "El ejemplo resuelto como plan",
 "alt": "La moneda hipotética retrocede de 115 $ a unos 84 $, cerca del soporte de 80 $. Plan: compra en 85 $, stop en 77 $ (2 × ATR de 4 $ por debajo), objetivo cerca de 115 $.",
 "y": {
  "min": 70,
  "max": 125,
  "unit": "$",
  "ticks": 5
 },
 "levels": [
  {
   "y": 115,
   "tone": "gain",
   "label": "Objetivo cerca de 115 $: +30 $",
   "align": "right"
  },
  {
   "y": 85,
   "tone": "blue",
   "label": "Compra 85 $",
   "align": "right"
  },
  {
   "y": 80,
   "tone": "muted",
   "label": "Soporte en torno a 80 $",
   "align": "left"
  },
  {
   "y": 77,
   "tone": "loss",
   "label": "Stop 77 $: −8 $",
   "align": "left",
   "below": true
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 92],
    [1, 100],
    [2, 108],
    [3, 115],
    [4, 109],
    [5, 102],
    [6, 95],
    [7, 89],
    [8, 84],
    [9, 85]
   ],
   "tone": "ink"
  }
 ],
 "caption": "Riesgo 8 $, recompensa 30 $: unos 3,75R. Varias pistas coinciden, y sigue siendo solo un plan.",
 "provenance": {
  "constructed": true
 }
}
```

## Qué haces cuando las pistas no coinciden

Si la tendencia semanal es bajista pero quieres una compra diaria, o el volumen sube en una caída, **espera** o sáltatela. Un gráfico con señales mezcladas no es un fracaso. Es un gráfico que te dice que no hay una operación clara.

## Errores comunes

- Empezar en un gráfico de 1 minuto.
- Contar indicadores en vez de entenderlos.
- Buscar solo las pistas que coinciden con lo que quieres.
- Saltarte el plan, así que no hay stop ni tamaño.

## Para profundizar

<details><summary>Por qué los marcos temporales coinciden o chocan</summary><p>Una compra en el gráfico de 1 hora dentro de una tendencia bajista semanal opera contra la corriente mayor. Puede funcionar, pero nadas río arriba, así que usa menos tamaño o sáltala.</p></details>

## Compruébalo tú mismo

<details><summary>1. ¿Qué compruebas primero, de arriba abajo?</summary><p>La tendencia en un marco temporal mayor.</p></details>

<details><summary>2. ¿Qué es la confluencia?</summary><p>Varias pistas independientes que apuntan en la misma dirección.</p></details>

<details><summary>3. ¿Por qué acercarte al final?</summary><p>El marco menor da mejor momento y un stop más ajustado, una vez clara la visión general.</p></details>

<details><summary>4. La tendencia semanal es bajista y quieres una compra diaria. ¿Qué haces?</summary><p>Ser prudente: esperar, saltártela o usar menos tamaño. Operas contra la tendencia mayor.</p></details>

<details><summary>5. ¿Qué cierra el proceso?</summary><p>Un plan escrito: entrada, stop, objetivo y tamaño.</p></details>

## Pruébalo (sin dinero real)

Elige una moneda. Recorre los seis pasos en papel, del semanal al de 4 horas, y escribe el plan. No operes; síguelo durante una semana.

**Idea clave:** lee un gráfico en orden, primero la visión general, luego las zonas, luego los extras, luego el momento, y termina con un plan escrito.
