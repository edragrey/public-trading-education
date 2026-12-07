---
title: "Cuando cripto cae por su cuenta"
module: the-big-markets
order: 174
summary: Algunas caídas de Bitcoin ocurren mientras la bolsa sube; otras llegan con una venta general. Episodios reales para distinguirlas y lo que dice la investigación sobre la relación.
date: 2026-12-07
section: Putting it together
needs: which-liquidity, what-a-stock-index-is
---

Cuando Bitcoin cae con fuerza, la primera pregunta es sencilla: **¿cayeron también otros mercados?** La respuesta te lleva a explicaciones muy distintas.

## Primero, dos palabras

Una **caída solo de cripto** es aquella en la que cripto baja mientras la bolsa y la economía en general aguantan. La causa suele estar dentro de cripto: un exchange que quiebra, un gran proyecto que se hunde, una norma dirigida a cripto.

Una **caída de todo el mercado** es aquella en la que cripto baja junto con la bolsa, a menudo mientras suben los tipos de interés. La causa suele ser el precio del dinero o un miedo que se extiende por todos los mercados.

## Tres episodios reales

Para comparar lo mismo con lo mismo, cada barra es el cambio del **precio medio mensual** desde el mes del máximo de Bitcoin hasta el mes de su mínimo. El Nasdaq es un índice bursátil de EE. UU. lleno de empresas tecnológicas.

```viz
{
 "type": "bars",
 "unit": "%",
 "dec": 1,
 "signed": true,
 "title": "Bitcoin y el Nasdaq en los mismos meses",
 "alt": "Barras de tres episodios, con medias mensuales. De diciembre de 2013 a enero de 2015: Bitcoin −68,4 %, Nasdaq +14,7 %. De abril a julio de 2021: Bitcoin −39,7 %, Nasdaq +5,3 %. De noviembre de 2021 a noviembre de 2022: Bitcoin −71,0 %, Nasdaq −30,6 %.",
 "rows": [
  {"label": "dic 2013 → ene 2015: Bitcoin", "value": -68.4},
  {"label": "dic 2013 → ene 2015: Nasdaq", "value": 14.7, "tone": "gain"},
  {"label": "abr → jul 2021: Bitcoin", "value": -39.7},
  {"label": "abr → jul 2021: Nasdaq", "value": 5.3, "tone": "gain"},
  {"label": "nov 2021 → nov 2022: Bitcoin", "value": -71.0},
  {"label": "nov 2021 → nov 2022: Nasdaq", "value": -30.6}
 ],
 "caption": "Dos caídas solo de cripto y luego una en la que cayeron los dos. Las medias mensuales son más suaves que los cierres de máximo a mínimo de la lección de mercados bajistas, por eso aquí las caídas parecen menores.",
 "provenance": {"sources": [{"name": "Coin Metrics (Bitcoin)", "url": "https://github.com/coinmetrics/data"}, {"name": "OKX (Bitcoin, contraste 2021–22)", "url": "https://www.okx.com/api/v5/market/history-candles?instId=BTC-USDT&bar=1Dutc"}, {"name": "FRED, NASDAQCOM (Nasdaq)", "url": "https://fred.stlouisfed.org/series/NASDAQCOM"}], "checked": "2026-12-07", "note": "Las medias mensuales de Bitcoin de 2021–22 coinciden en Coin Metrics y OKX. Los cierres de máximo y mínimo de 2013–15 coinciden también con Galaxy Research."}
}
```

**2013–15: cripto sola.** Bitcoin cayó mientras la bolsa de EE. UU. subía y el balance de la Reserva Federal crecía un 12,9 %. La caída coincidió con el hundimiento de Mt. Gox, que había sido el mayor exchange de Bitcoin, a principios de 2014.

**2021: cripto sola.** De abril a julio, la media de Bitcoin cayó alrededor de un 40 % mientras el Nasdaq subía un 5 % y el balance de la Fed crecía. La caída coincidió con la ofensiva de China contra la minería de Bitcoin.

**2021–22: los dos, pero cripto más.** La Fed subió los tipos muy deprisa durante 2022 y la rentabilidad real a 10 años pasó del −1,06 % al +1,52 % (medias de noviembre). La bolsa cayó y cripto también. Además, cripto tuvo sus propias quiebras: [Terra](/course/going-further/case-study-terra-ust-collapse/) en mayo y [FTX](/course/going-further/case-study-ftx-failure/) en noviembre.

## El orden de los mínimos en 2022

```viz
{
 "type": "flow",
 "title": "Tres mercados, tres mínimos distintos",
 "items": [
  {"label": "18 jun 2022", "tone": "loss", "title": "Cierre mínimo de Ether", "text": "992,79 $, un mes después de la caída de Terra."},
  {"label": "12 oct 2022", "tone": "loss", "title": "Cierre mínimo del S&P 500", "text": "3577,03, mientras seguían las subidas de tipos."},
  {"label": "9 nov 2022", "tone": "loss", "title": "Cierre mínimo de Bitcoin", "text": "15.758 $, durante la quiebra de FTX."}
 ],
 "caption": "Bitcoin marcó su mínimo casi un mes después que la bolsa de EE. UU., durante un suceso solo de cripto.",
 "provenance": {"sources": [{"name": "Coin Metrics", "url": "https://github.com/coinmetrics/data"}, {"name": "FRED, SP500", "url": "https://fred.stlouisfed.org/series/SP500"}], "checked": "2026-12-07"}
}
```

## Qué ha encontrado la investigación

- **La relación con la bolsa creció.** El FMI midió la correlación de los movimientos diarios de Bitcoin y el S&P 500: 0,01 en 2017–19 y 0,36 en 2020–21. De ninguna relación a una clara.
- **Cripto comparte un gran movimiento común.** Un documento de trabajo del FMI (2023) encontró que un solo factor común explica alrededor del 80 % de los cambios de precio entre criptomonedas, que una política monetaria más dura en EE. UU. lo empuja a la baja y que su relación con la bolsa creció con la llegada de inversores institucionales. Por eso la mayoría de monedas caen juntas, y por eso tener varias te protege poco (mira [diversificación y correlación](/course/survive-first/diversification-and-correlation/)).
- **Las quiebras de cripto se quedaron casi dentro de cripto.** El BIS (Banco de Pagos Internacionales) estudió Terra y FTX y encontró poco efecto en las condiciones financieras generales. También vio que los grandes tenedores vendieron mientras los usuarios pequeños tendían a comprar.

## Cómo usarlo

Cuando cripto cae con fuerza, revisa tres cosas en pocos minutos:

1. ¿Cayeron el S&P 500 o el Nasdaq en los mismos días?
2. ¿Subieron con fuerza la rentabilidad real o el dólar?
3. ¿Hay una noticia de cripto: un exchange, una stablecoin, un hackeo, una norma dirigida a cripto?

Si solo se cumple la tercera, lo más probable es que sea una caída solo de cripto. Algunas de ellas han estado entre las más profundas, porque el problema está dentro del mercado que tienes.

## Errores comunes

- Culpar a «la Fed» de cada caída de cripto sin mirar si se movió la bolsa.
- Suponer que una caída solo de cripto tiene que ser pequeña porque «la economía va bien». 2013–15 dice lo contrario.
- Comparar un cierre de máximo a mínimo de Bitcoin con una media mensual de la bolsa. Usa la misma medida para los dos.

## Compruébalo tú mismo

<details><summary>1. ¿Qué es una caída solo de cripto?</summary><p>Cripto baja mientras la bolsa y la economía aguantan, normalmente por un problema dentro de cripto.</p></details>

<details><summary>2. Pon un ejemplo real de caída solo de cripto.</summary><p>De dic 2013 a ene 2015 (Bitcoin −68,4 %, Nasdaq +14,7 %) o de abril a julio de 2021 (Bitcoin alrededor del −40 %, Nasdaq +5,3 %).</p></details>

<details><summary>3. En 2022, ¿qué llegó antes: el mínimo de Bitcoin o el del S&P 500?</summary><p>El del S&P 500 (12 oct). El de Bitcoin llegó el 9 nov, durante FTX.</p></details>

<details><summary>4. ¿Por qué tener varias monedas te protege poco?</summary><p>Un factor común explica alrededor del 80 % de los movimientos de precio en cripto, así que la mayoría de monedas caen juntas.</p></details>

## Pruébalo (sin dinero real)

Elige el último día en que Bitcoin cayó más de un 5 %. Apunta qué hicieron ese día el S&P 500 y la rentabilidad a 10 años, y si hubo noticias de cripto. ¿Qué tipo de caída fue?

**Idea clave:** pregunta primero si cayeron también otros mercados. Las caídas de todo el mercado apuntan al dinero y los tipos; las caídas solo de cripto apuntan a problemas dentro de cripto, y pueden ser las más profundas.
