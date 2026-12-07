---
title: "El halving de Bitcoin, en números"
module: how-markets-really-work
order: 64
summary: Qué cambia de verdad el halving, sus cuatro fechas reales, qué hizo Bitcoin después y por qué cuatro casos no son un calendario.
date: 2026-12-07
needs: market-cycles
---

El halving es la razón más citada del «ciclo de cuatro años» de Bitcoin. Esta lección mira qué cambia, qué no cambia y qué muestra el historial.

## Primero, dos palabras

La red de Bitcoin añade un nuevo **bloque** de transacciones más o menos cada diez minutos. El ordenador que lo añade (el **minero**) cobra por ello bitcoins nuevos. Ese pago en monedas nuevas es la **recompensa por bloque** (en inglés, *block subsidy*).

El **halving** reduce esa recompensa a la mitad. Ocurre cada 210.000 bloques, lo que sale aproximadamente cada cuatro años. La regla está escrita en el software de Bitcoin, así que la fecha se conoce con años de antelación.

## Los cuatro halvings hasta hoy

```viz
{
 "type": "chart",
 "title": "Bitcoins nuevos pagados por bloque",
 "alt": "Gráfico en escalones de la recompensa por bloque de Bitcoin: 50 bitcoins nuevos por bloque desde 2009, 25 desde el 28 de noviembre de 2012, 12,5 desde el 9 de julio de 2016, 6,25 desde el 11 de mayo de 2020 y 3,125 desde el 20 de abril de 2024.",
 "yLabel": "Bitcoins nuevos por bloque",
 "y": {"min": 0, "max": 50, "ticks": 6},
 "padLeft": 48,
 "series": [
  {"kind": "step", "data": "@btc-halvings", "column": 1, "tone": "blue"}
 ],
 "marks": [
  {"x": "2012-11-28", "y": 25, "dir": "up", "label": "28 nov 2012: 25", "tone": "ink", "anchor": "start", "dx": 6, "len": 26},
  {"x": "2016-07-09", "y": 12.5, "dir": "up", "label": "9 jul 2016: 12,5", "tone": "ink", "anchor": "start", "dx": 6, "len": 26},
  {"x": "2020-05-11", "y": 6.25, "dir": "down", "label": "11 may 2020: 6,25", "tone": "ink", "anchor": "end", "dx": -4, "len": 40},
  {"x": "2024-04-20", "y": 3.125, "dir": "down", "label": "20 abr 2024: 3,125", "tone": "ink", "anchor": "end", "dx": -4, "len": 64}
 ],
 "compact": {"marks": [], "padLeft": 40},
 "caption": "Cada escalón es un halving: 50, luego 25, 12,5, 6,25 y 3,125 bitcoins nuevos por bloque.",
 "provenance": {"sources": "@btc-halvings", "note": "Fechas en UTC."}
}
```

## Qué cambia y qué no

**Cambia:** cuántas monedas **nuevas** aparecen cada día. Tras el halving de 2024, unos 450 bitcoins nuevos al día en lugar de unos 900 (144 bloques al día por 3,125).

**No cambia:**

- Las monedas que ya existen. Quien las tiene puede vender igual que antes.
- Las ganas de comprar. El precio sigue saliendo de compradores y vendedores (mira [oferta y demanda](/course/how-markets-really-work/supply-and-demand-in-plain-words/)).
- La sorpresa. Todo el mundo ve la fecha venir con años de antelación, así que parte del efecto puede estar **descontado** antes de que llegue.

## Qué hizo Bitcoin después

El cierre diario más alto de cada ciclo llegó bastante después de cada halving:

```viz
{
 "type": "bars",
 "unit": "",
 "title": "Días desde cada halving hasta el cierre más alto de ese ciclo",
 "alt": "Barras azules: 371 días desde el halving de 2012 hasta el máximo del 4 de diciembre de 2013, 525 días desde 2016 hasta el 16 de diciembre de 2017, 546 días desde 2020 hasta el 8 de noviembre de 2021, 534 días desde 2024 hasta el 6 de octubre de 2025.",
 "rows": [
  {"label": "Halving 2012 → máximo 4 dic 2013", "value": 371, "text": "371 días"},
  {"label": "Halving 2016 → máximo 16 dic 2017", "value": 525, "text": "525 días"},
  {"label": "Halving 2020 → máximo 8 nov 2021", "value": 546, "text": "546 días"},
  {"label": "Halving 2024 → máximo 6 oct 2025", "value": 534, "text": "534 días"}
 ],
 "caption": "Cuatro casos, entre 371 y 546 días. En 2024 Bitcoin ya había cerrado por encima de su récord anterior el 4 de marzo, seis semanas antes del halving.",
 "provenance": {"sources": [{"name": "Coin Metrics", "url": "https://github.com/coinmetrics/data"}, {"name": "mempool.space", "url": "https://mempool.space/api/v1/blocks/840000"}], "checked": "2026-12-07", "note": "Las fechas de los máximos son cierres diarios (mira la tabla de mercados bajistas, contrastada también con Galaxy Research); las de los halvings salen de los datos de bloques."}
}
```

## Por qué cuatro casos no son un calendario

- **Cuatro es una muestra minúscula.** Un patrón que encaja en cuatro puntos puede romperse en el quinto.
- **Otras cosas cambiaron a la vez.** Los tipos de interés, la llegada de fondos que tienen bitcoin y el número de usuarios se movieron entre ciclos. El halving es una causa entre varias, y los datos no pueden separarlas.
- **El efecto de las monedas nuevas es cada vez menor.** Cada halving quita menos monedas al día que el anterior, comparado con las que ya circulan.
- **2024 rompió el orden.** El récord llegó **antes** del halving, no después.

## Errores comunes

- Pensar que el halving reduce el precio a la mitad, o el número de monedas. Solo reduce a la mitad el flujo de monedas **nuevas**.
- Contar días desde un halving para «predecir» un techo o un suelo.
- Olvidar que los mineros y todos los demás ven la fecha venir.

## Compruébalo tú mismo

<details><summary>1. ¿Qué reduce a la mitad el halving?</summary><p>La recompensa por bloque: los bitcoins nuevos que cobran los mineros por cada bloque.</p></details>

<details><summary>2. ¿Cuándo fueron los cuatro halvings?</summary><p>28 nov 2012, 9 jul 2016, 11 may 2020 y 20 abr 2024.</p></details>

<details><summary>3. ¿Cuánto después de cada halving llegó el cierre más alto del ciclo?</summary><p>Entre 371 y 546 días en los cuatro casos.</p></details>

<details><summary>4. Di dos razones por las que el patrón no es un calendario.</summary><p>Por ejemplo: solo hay cuatro casos; otras causas cambiaron a la vez; la fecha se conoce de antemano; en 2024 el récord llegó antes del halving.</p></details>

## Pruébalo (sin dinero real)

Apunta tres cosas, además del halving, que cambiaron entre 2020 y 2024 y pudieron mover el precio de Bitcoin. Después pregúntate si podrías saber cuál pesó más.

**Idea clave:** el halving recorta el flujo de bitcoins nuevos con un calendario fijo. Es un cambio real de oferta, pero cuatro ciclos pasados no lo convierten en un calendario de precios.
