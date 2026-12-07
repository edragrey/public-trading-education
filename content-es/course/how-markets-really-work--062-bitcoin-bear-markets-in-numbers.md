---
title: "Los mercados bajistas de Bitcoin, en números"
module: how-markets-really-work
order: 62
summary: Cuánto cayeron las grandes caídas de Bitcoin, cuánto duraron y cuánto tardó en volver el máximo anterior, con cierres diarios reales desde 2011.
date: 2026-12-07
needs: market-cycles, losing-streaks-and-drawdowns
---

La lección anterior mostraba la **forma** de un ciclo. Esta pone números reales a la parte de bajada, solo para Bitcoin, para que sepas cómo han sido las malas rachas del pasado.

## Primero, dos palabras

Un **drawdown** (caída desde máximos) es cuánto está un precio por debajo de su último máximo, en porcentaje. Si Bitcoin cerró a 100 $ en su máximo y ahora cierra a 40 $, el drawdown es del −60 %.

Aquí un **mercado bajista** es una caída del 50 % o más desde un máximo histórico que dura más de 90 días. Es la definición que usa Galaxy Research, y todas las cifras usan **cierres diarios** (el precio a medianoche UTC), no los mínimos breves dentro de un día.

## Seis bajistas terminados y uno abierto

| Bajista | Cierre en el máximo | Cierre en el mínimo | Caída | Días del máximo al mínimo | Máximo anterior recuperado tras |
| --- | --- | --- | --- | --- | --- |
| 2011 | 8 jun 2011, 29,03 $ | 18 nov 2011, 2,11 $ | −92,7 % | 163 | 622 días |
| 2013 | 9 abr 2013, 230,68 $ | 6 jul 2013, 66,34 $ | −71,2 % | 88 | 210 días |
| 2013–15 | 4 dic 2013, 1135 $ | 14 ene 2015, 176 $ | −84,5 % | 406 | 1177 días |
| 2017–18 | 16 dic 2017, 19.641 $ | 15 dic 2018, 3185 $ | −83,8 % | 364 | 1080 días |
| 2021 | 13 abr 2021, 63.446 $ | 20 jul 2021, 29.767 $ | −53,1 % | 98 | 189 días |
| 2021–22 | 8 nov 2021, 67.542 $ | 9 nov 2022, 15.758 $ | −76,7 % | 366 | 847 días |
| 2025–26 (abierto) | 6 oct 2025, 124.824 $ | 5 dic 2026, unos 43.000 $ | en torno al −65 % | 425 hasta ahora | todavía no |

«Recuperado tras» cuenta los días desde el máximo hasta un cierre diario por encima de él.

```viz
{
 "type": "bars",
 "unit": "%",
 "dec": 1,
 "title": "Cuánto cayó cada bajista de Bitcoin, del cierre máximo al cierre mínimo",
 "alt": "Barras rojas con la caída de cada mercado bajista de Bitcoin: 2011 −92,7 %, 2013 −71,2 %, 2013–15 −84,5 %, 2017–18 −83,8 %, 2021 −53,1 %, 2021–22 −76,7 % y el bajista abierto de 2025–26 −65,5 % al cierre del 5 de diciembre de 2026.",
 "rows": [
  {"label": "2011", "value": -92.7},
  {"label": "2013", "value": -71.2},
  {"label": "2013–15", "value": -84.5},
  {"label": "2017–18", "value": -83.8},
  {"label": "2021", "value": -53.1},
  {"label": "2021–22", "value": -76.7},
  {"label": "2025–26, al cierre del 5 dic 2026", "value": -65.5}
 ],
 "caption": "Los cuatro bajistas largos (2011, 2013–15, 2017–18, 2021–22) cayeron entre el −76,7 % y el −92,7 %. La cifra de 2025–26 es provisional: está medida al cierre del 5 dic 2026.",
 "provenance": {"sources": "@btc-bear-markets", "note": "Cierres diarios, UTC."}
}
```

## Qué muestran los números

- **Profundidad.** Los cuatro bajistas largos cayeron entre el 77 % y el 93 %. Los dos cortos, dentro de una subida mayor (2013 y 2021), cayeron entre el 53 % y el 71 %.
- **Tiempo cayendo.** Los tres bajistas largos posteriores a 2011 tocaron mínimo entre 364 y 406 días después del máximo, más o menos un año.
- **Tiempo para volver.** En esos mismos tres, el máximo anterior volvió **entre 847 y 1177 días** después del pico, es decir, entre dos años y medio y tres años y cuarto.
- **La aritmética de la vuelta.** Una caída del −84 % necesita una subida de alrededor del +525 % para volver al punto de partida, porque la subida empieza desde un número mucho menor (mira [rachas perdedoras y drawdowns](/course/survive-first/losing-streaks-and-drawdowns/)).

```viz
{
 "type": "bars",
 "unit": "",
 "title": "Días desde el máximo hasta recuperar el máximo anterior",
 "alt": "Barras azules con los días desde cada máximo de Bitcoin hasta un cierre diario por encima: 2011 622 días, 2013 210, 2013–15 1177, 2017–18 1080, 2021 189, 2021–22 847.",
 "rows": [
  {"label": "2011", "value": 622, "text": "622 días"},
  {"label": "2013", "value": 210, "text": "210 días"},
  {"label": "2013–15", "value": 1177, "text": "1177 días"},
  {"label": "2017–18", "value": 1080, "text": "1080 días"},
  {"label": "2021", "value": 189, "text": "189 días"},
  {"label": "2021–22", "value": 847, "text": "847 días"}
 ],
 "caption": "Quien compró en el máximo de uno de los tres bajistas largos posteriores a 2011 esperó entre 847 y 1177 días para quedarse como estaba.",
 "provenance": {"sources": "@btc-bear-markets"}
}
```

## Por qué tan pocos datos piden prudencia

Seis bajistas terminados son una muestra muy pequeña. Cada uno tuvo un contexto distinto, por ejemplo el hundimiento del exchange Mt. Gox en 2014 o las quiebras de [Terra](/course/going-further/case-study-terra-ust-collapse/) y [FTX](/course/going-further/case-study-ftx-failure/) en 2022. Una tabla de caídas pasadas cuenta lo que **ya ha ocurrido**: sirve para saber lo mal que han ido las cosas, no para pronosticar lo mal que irán. Tampoco puede decirte si una caída en curso ha terminado.

## Qué puede sacar de aquí un trader

- Dimensiona tus posiciones en cripto para que una caída del 70 % al 90 % te duela pero no te rompa. Esas caídas han ocurrido cuatro veces.
- Prepárate para años, no meses, hasta que vuelva un máximo anterior.
- El apalancamiento y un bajista largo no casan: una posición a 3× se liquida con una caída de alrededor de un tercio.

## Errores comunes

- Usar el mínimo breve dentro del día en lugar del cierre y compararlo con una tabla hecha con cierres.
- Tomar «siempre ha vuelto» como una promesa. La muestra son seis bajistas de un solo activo.
- Pensar que una caída en curso «ya es tan profunda como la anterior, así que tiene que ser el suelo».

## Compruébalo tú mismo

<details><summary>1. ¿Qué es un drawdown?</summary><p>Cuánto está un precio por debajo de su último máximo, en porcentaje.</p></details>

<details><summary>2. ¿Cuánto cayeron los cuatro bajistas largos de Bitcoin?</summary><p>Entre el −76,7 % y el −92,7 % en cierres diarios.</p></details>

<details><summary>3. En los tres bajistas largos posteriores a 2011, ¿cuánto tardó en volver el máximo anterior?</summary><p>Entre 847 y 1177 días desde el pico.</p></details>

<details><summary>4. ¿Por qué una tabla de caídas pasadas no es un pronóstico?</summary><p>Solo tiene seis casos terminados, con causas distintas, y describe lo que ya ocurrió.</p></details>

## Pruébalo (sin dinero real)

Elige una fecha en la que te habría gustado comprar Bitcoin. Busca el siguiente bajista en la tabla y calcula cuánto habrías esperado para quedarte como estabas.

**Idea clave:** los bajistas largos de Bitcoin han caído entre el 77 % y el 93 % y han tardado años en recuperarse. Dimensiona tus posiciones pensando en esa historia, y recuerda en cuán pocos casos se apoya.
