---
title: "¿Qué «liquidez»? Cinco indicadores que pueden no coincidir"
module: the-big-markets
order: 172
summary: «Se está secando la liquidez» puede referirse a cinco mediciones distintas. Con Bitcoin entre octubre de 2025 y diciembre de 2026, mira cómo apuntaron en direcciones opuestas al mismo tiempo.
date: 2026-12-07
section: Putting it together
needs: macro-central-banks-rates-and-money, where-the-money-comes-from-and-goes, real-interest-rates
---

Cuando Bitcoin cae con fuerza, una explicación habitual es que «se está secando la liquidez». El problema es que **liquidez** se usa para varias cosas distintas, y no siempre se mueven juntas. Antes de aceptar la explicación, pregunta: **¿cuál de ellas?**

## Primero, dos palabras

En esta lección, **liquidez** significa lo fácil y barato que es que el dinero llegue a los activos de riesgo. (En [volumen y liquidez](/course/how-markets-work/volume-and-liquidity/) la misma palabra significa con qué facilidad un mercado absorbe una operación. Es otra idea.)

Un **indicador** es una medición que puedes consultar, con su fecha y su fuente.

## Cinco indicadores

1. **El tipo oficial.** El tipo de interés que fija el banco central: el precio de pedir dinero prestado (mira [Macro 1](/course/how-markets-really-work/macro-central-banks-rates-and-money/)).
2. **La rentabilidad real a 10 años.** Lo que paga un bono del Gobierno de EE. UU. a 10 años después de la inflación esperada (mira [tipos de interés reales](/course/the-big-markets/real-interest-rates/)). Cuanto más alta, más paga un activo seguro y menos atractivo resulta uno de riesgo que no paga nada.
3. **El balance del banco central.** Todo lo que posee la Reserva Federal. Cuando compra bonos, mete dinero en el sistema bancario; cuando deja que venzan, lo retira.
4. **La masa monetaria (M2).** El efectivo más los depósitos bancarios en EE. UU.
5. **Los flujos propios de cripto.** El valor de las stablecoins en dólares en circulación y el dinero que entra o sale de los fondos de Bitcoin (mira [flujos de dinero](/course/how-markets-really-work/where-the-money-comes-from-and-goes/)).

## Un caso real: del máximo de Bitcoin a diciembre de 2026

El cierre más alto de Bitcoin fue el 6 oct 2025. Al cierre del 5 dic 2026 estaba alrededor de un 65 % más abajo. Esto hizo cada indicador en aproximadamente el mismo periodo:

| Indicador | En torno al máximo | Diciembre de 2026 | Dirección para los activos de riesgo |
| --- | --- | --- | --- |
| Tipo oficial de la Fed (horquilla) | 4,00–4,25 % | 3,75–4,00 % | Más holgada: el dinero es más barato |
| Balance de la Fed | 6,59 billones $ (8 oct 2025) | 6,74 billones $ (2 dic 2026) | Más holgada: creció |
| Masa monetaria de EE. UU. (M2) | 22,22 billones $ (oct 2025) | 23,53 billones $ (oct 2026), +5,9 % | Más holgada: más dinero |
| Rentabilidad real a 10 años (media mensual) | 1,76 % (oct 2025) | 2,77 % (nov 2026) | Más tensa: los bonos seguros pagan más |
| Stablecoins en dólares | 291.100 millones $ (6 nov 2026) | 278.100 millones $ (6 dic 2026), −4,4 % | Más tensa: menos dinero en dólares dentro de cripto |
| Fondos de Bitcoin en EE. UU. | | Casi 7000 millones $ de salidas en el mes hasta el 7 dic 2026 | Más tensa: el dinero se va |

«Billón» aquí es el billón español: un millón de millones.

```viz
{
 "type": "flow",
 "arrows": false,
 "title": "Los mismos meses, lecturas opuestas",
 "items": [
  {"label": "Más holgada", "tone": "gain", "title": "Tipos, balance de la Fed, M2", "text": "Tipo oficial más bajo que en el máximo. Activos de la Fed y masa monetaria más altos."},
  {"label": "Más tensa", "tone": "loss", "title": "Rentabilidad real, stablecoins, flujos de fondos", "text": "Rentabilidad real a 10 años un punto más alta. Stablecoins −4,4 % en un mes. Casi 7000 millones $ fuera de los fondos de Bitcoin."}
 ],
 "caption": "«La liquidez está cayendo» era cierto para tres de las seis lecturas y falso para las otras tres.",
 "provenance": {"sources": [{"name": "FRED (FEDFUNDS, FII10, M2SL, WALCL)", "url": "https://fred.stlouisfed.org/series/WALCL"}, {"name": "Reserva Federal", "url": "https://www.federalreserve.gov/monetarypolicy/openmarket.htm"}, {"name": "DefiLlama", "url": "https://defillama.com/stablecoins"}, {"name": "Reuters, citando a LSEG/Lipper, 7 dic 2026", "url": "https://www.reuters.com/world/china/bitcoin-hovers-lowest-almost-3-years-hurt-by-ai-threat-encryption-2026-12-07/"}], "checked": "2026-12-07", "note": "Cada fila usa el último dato publicado a 7 dic 2026, así que las fechas varían un poco."}
}
```

## Cómo leer una división así

- **Nombra el indicador.** «La liquidez ha caído» sin una medida no se puede comprobar. «La rentabilidad real a 10 años subió del 1,76 % al 2,77 %» sí.
- **Unos indicadores están más cerca de cripto que otros.** La oferta de stablecoins y los flujos de fondos miden dinero dentro de cripto o justo al lado. La M2 mide depósitos bancarios de EE. UU., que en su mayoría nunca se acercan a cripto.
- **Moverse juntos no prueba la causa.** Los fondos pueden tener salidas **porque** el precio cae, no solo al revés. Los números de arriba no pueden decir cuánto de la caída de Bitcoin vino de cada indicador.
- **Mira las fechas.** Los datos mensuales llegan con semanas de retraso. Una historia de diciembre contada con un dato de octubre puede estar desfasada.

## Errores comunes

- Tomar un solo gráfico de «liquidez global» como la imagen completa.
- Suponer que un tipo oficial más bajo significa dinero más fácil en todas partes. La rentabilidad real a largo plazo puede subir mientras el tipo oficial baja.
- Leer una caída de las stablecoins solo como miedo. La oferta también cambia cuando los emisores reembolsan monedas o cuando cambia la lista de monedas que se cuentan.

## Compruébalo tú mismo

<details><summary>1. Nombra los cinco indicadores.</summary><p>Tipo oficial, rentabilidad real a 10 años, balance del banco central, masa monetaria (M2) y flujos propios de cripto (stablecoins y flujos de fondos).</p></details>

<details><summary>2. Del máximo de octubre de 2025 a diciembre de 2026, ¿qué indicadores apuntaban a más holgura?</summary><p>El tipo oficial, el balance de la Fed y la M2.</p></details>

<details><summary>3. ¿Cuáles apuntaban a más tensión?</summary><p>La rentabilidad real a 10 años, la oferta de stablecoins en dólares y los flujos de los fondos de Bitcoin.</p></details>

<details><summary>4. ¿Por qué las salidas de los fondos no prueban qué causó una caída?</summary><p>Los inversores pueden vender porque el precio ya está cayendo, así que la dirección de la causa no está clara.</p></details>

## Pruébalo (sin dinero real)

La próxima vez que leas «se está secando la liquidez», apunta a cuál de los cinco indicadores se refiere quien lo escribe. Si no lo sabes, consulta tú dos de ellos y mira si coinciden.

**Idea clave:** la liquidez son varias mediciones, no una. Nombra el indicador, mira su fecha y cuenta con que a veces no coincidan.
