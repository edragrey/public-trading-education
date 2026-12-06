---
title: Cómo leer una vela japonesa
module: how-markets-work
order: 60
summary: La forma de gráfico más común, explicada pieza a pieza. Qué muestran el cuerpo y las mechas, y qué no muestran.
date: 2026-11-21
needs: what-a-price-is
---

Abre casi cualquier gráfico de trading y verás filas de pequeñas barras de colores con líneas que sobresalen. Son las **velas japonesas**, o simplemente velas. Cada una reúne cuatro precios en una sola forma. Cuando sabes leer una, sabes leer cualquier gráfico.

## Una vela, un período

Cada vela muestra lo que pasó durante **un bloque de tiempo**: un minuto, una hora, un día, lo que tenga configurado el gráfico. (Los marcos temporales son la próxima lección.)

Muestra cuatro precios:

- **Apertura (open)**: el primer precio de ese período.
- **Máximo (high)**: el precio más alto alcanzado.
- **Mínimo (low)**: el precio más bajo alcanzado.
- **Cierre (close)**: el último precio de ese período.

Los traders lo llaman **OHLC** (por sus siglas en inglés).

```viz
{
 "type": "candle-build",
 "title": "Mira cómo se forma una vela",
 "alt": "Animación: a la izquierda, el precio durante un período pasa de 100 $ a 110 $, baja a 97 $ y termina en 106 $. A la derecha, la vela de ese período crece con el precio y termina verde, con el cuerpo de 100 $ a 106 $ y mechas de 97 $ a 110 $.",
 "path": [
  100,
  102,
  105,
  110,
  107,
  103,
  97,
  99,
  103,
  106
 ],
 "leftTitle": "Precio durante el período",
 "rightTitle": "La vela",
 "labels": {
  "open": "Apertura",
  "high": "Máximo",
  "low": "Mínimo",
  "close": "Cierre"
 },
 "steps": [
  {
   "at": 3,
   "label": "high",
   "note": "El período abre en **100 $**. El precio sube hasta **110 $**: ese es el **máximo**, el extremo de la mecha superior."
  },
  {
   "at": 6,
   "label": "low",
   "note": "Después cae a **97 $**, por debajo de la apertura. Ese es el **mínimo**, el extremo de la mecha inferior. De momento la vela es roja."
  },
  {
   "at": 9,
   "label": "close",
   "note": "El período termina en **106 $**: el **cierre**. El cierre está por encima de la apertura, así que la vela terminada es verde."
  }
 ],
 "caption": "Los mismos precios que la vela de abajo. Las mechas guardan los extremos; el cuerpo, solo la apertura y el cierre.",
 "provenance": {
  "constructed": true
 }
}
```

## El cuerpo y las mechas

La parte gruesa es el **cuerpo**. Va de la apertura al cierre.

Las líneas finas por encima y por debajo son las **mechas** (o sombras). Llegan hasta el máximo y hasta el mínimo.

<figure class="fig"><svg viewBox="0 0 320 200" role="img" aria-label="Una vela verde: el mínimo en la base de la mecha inferior, la apertura en la base del cuerpo, el cierre en la parte superior del cuerpo, el máximo en el extremo de la mecha superior."><line class="up wick" x1="110" y1="20" x2="110" y2="180"/><rect class="up" x="90" y="55" width="40" height="85" rx="3"/><line class="guide" x1="130" y1="20" x2="200" y2="20"/><line class="guide" x1="130" y1="55" x2="200" y2="55"/><line class="guide" x1="130" y1="140" x2="200" y2="140"/><line class="guide" x1="130" y1="180" x2="200" y2="180"/><text class="lbl" x="206" y="24">Máximo 110 $</text><text class="lbl" x="206" y="59">Cierre 106 $</text><text class="lbl" x="206" y="144">Apertura 100 $</text><text class="lbl" x="206" y="184">Mínimo 97 $</text></svg><figcaption>Una vela verde (alcista). Precios hipotéticos.</figcaption></figure>

## Verde y roja

- **Verde** (o blanca, en algunos gráficos): el cierre fue **más alto** que la apertura. El precio subió durante el período.
- **Roja** (o negra): el cierre fue **más bajo** que la apertura. El precio bajó.

En una vela roja, la apertura está en la **parte superior** del cuerpo y el cierre en la inferior.

<figure class="fig"><svg viewBox="0 0 320 200" role="img" aria-label="Una vela roja: apertura en la parte superior del cuerpo, cierre en la parte inferior, con mechas hasta el máximo y el mínimo."><line class="down wick" x1="110" y1="20" x2="110" y2="180"/><rect class="down" x="90" y="45" width="40" height="95" rx="3"/><line class="guide" x1="130" y1="20" x2="200" y2="20"/><line class="guide" x1="130" y1="45" x2="200" y2="45"/><line class="guide" x1="130" y1="140" x2="200" y2="140"/><line class="guide" x1="130" y1="180" x2="200" y2="180"/><text class="lbl" x="206" y="24">Máximo 108 $</text><text class="lbl" x="206" y="49">Apertura 106 $</text><text class="lbl" x="206" y="144">Cierre 99 $</text><text class="lbl" x="206" y="184">Mínimo 96 $</text></svg><figcaption>Una vela roja (bajista). Ahora la apertura está arriba. Precios hipotéticos.</figcaption></figure>

Los colores se pueden cambiar en los ajustes del gráfico, así que comprueba siempre cuál es cuál en un gráfico nuevo.

## Qué te dice una vela

Una vela es el resumen de una pelea entre compradores y vendedores durante ese período:

- **Un cuerpo grande, mechas pequeñas:** un bando controló la mayor parte del tiempo.
- **Un cuerpo pequeño:** el precio terminó cerca de donde empezó. Ningún bando ganó mucho.
- **Una mecha larga:** el precio fue muy lejos en una dirección y luego volvió. Esa dirección se probó y se rechazó.

<figure class="fig"><svg viewBox="0 0 320 200" role="img" aria-label="Una vela con un cuerpo pequeño cerca de la parte superior y una mecha inferior larga."><line class="up wick" x1="160" y1="30" x2="160" y2="185"/><rect class="up" x="140" y="40" width="40" height="22" rx="3"/><text class="lbl" x="192" y="56">Cuerpo pequeño</text><text class="lbl" x="192" y="150">Mecha inferior larga</text></svg><figcaption>El precio cayó mucho durante el período y después casi toda la caída se recompró antes del cierre.</figcaption></figure>

```viz
{
 "type": "chart",
 "title": "Velas reales: bitcoin, del 10 al 30 de noviembre de 2026",
 "alt": "Velas diarias de bitcoin del 10 al 30 de noviembre de 2026. El precio baja de unos 75.000 $ a unos 60.000 $. El 21 de noviembre una vela tiene una mecha inferior larga que llega a unos 55.100 $, con el cierre cerca de 60.200 $.",
 "series": [
  {
   "kind": "candles",
   "data": "@btc-daily-2026-11",
   "from": "2026-11-10",
   "to": "2026-11-30"
  }
 ],
 "y": {
  "min": 45000,
  "max": 76000,
  "unit": "$"
 },
 "marks": [
  {
   "x": "2026-11-21",
   "y": 55134,
   "dir": "up",
   "label": "21 nov: mínimo unos 55.100 $,\ncierre unos 60.200 $",
   "tone": "ink",
   "len": 26
  }
 ],
 "caption": "Una vela por día (UTC). El **21 de noviembre** el precio cayó a unos 55.100 $ durante el día y cerró cerca de 60.200 $: una mecha inferior larga. Describe ese día. No le dijo a nadie qué harían los días siguientes.",
 "provenance": {
  "sources": "@btc-daily-2026-11",
  "note": "Bitcoin en USDT, una stablecoin ligada al dólar. Los valores son de OKX; los de CoinGecko coinciden con un margen del 0,7 %."
 }
}
```

## Qué no te dice una vela

Siendo honestos: una sola vela **describe el pasado**. No predice la siguiente. Verás libros y publicaciones llenos de «patrones» de velas con nombre (martillos, dojis, envolventes). Son palabras útiles para describir lo que pasó, pero ninguna dice de forma fiable lo que pasará después. Trátalas como vocabulario, no como señales.

Una vela también oculta el orden de los acontecimientos. Una vela verde con mechas largas a ambos lados pudo subir primero, o bajar primero. No se puede saber por la forma.

## Tres palabras que encontrarás pronto

- **Mínimo de oscilación (swing low):** el fondo de una caída, con precios más altos a ambos lados.
- **Máximo de oscilación (swing high):** la cima de una subida, con precios más bajos a ambos lados.
- **Soporte:** una zona de precios donde las caídas se han detenido antes.

Los usarás al colocar stops en Sobrevive primero. Lee el mercado los explica en detalle.

## Errores comunes

- Leer una sola vela como un pronóstico.
- Ignorar el marco temporal al que pertenece la vela.
- Tratar el color por sí solo como si significara más de lo que muestran el cuerpo y las mechas.

## Profundiza

<details><summary>Los colores de las velas son una convención</summary><p>Verde para subida y rojo para bajada es lo habitual, pero algunas plataformas usan otros colores o los invierten (por ejemplo, en algunos mercados asiáticos). Comprueba siempre qué usa tu gráfico.</p></details>

## Compruébalo tú

<details><summary>1. Una vela abre a 50 $ y cierra a 47 $. ¿De qué color es, normalmente?</summary><p>Roja, porque cerró más bajo de lo que abrió.</p></details>

<details><summary>2. En una vela verde, ¿qué extremo del cuerpo es el cierre?</summary><p>El superior. En una vela verde el cierre es más alto que la apertura.</p></details>

<details><summary>3. Una vela tiene una mecha superior larga. ¿Qué pasó durante ese período?</summary><p>El precio subió mucho en algún momento y luego cayó antes del cierre. Se probaron precios más altos y se rechazaron.</p></details>

<details><summary>4. Una vela tiene una mecha superior larga y un cuerpo pequeño cerca del mínimo. ¿Qué pasó en ese período?</summary><p>El precio subió mucho y luego los vendedores lo empujaron de nuevo hacia abajo. Describe lo que pasó, no lo que viene después.</p></details>

<details><summary>5. ¿Qué cuatro precios resume una vela?</summary><p>Apertura, máximo, mínimo y cierre de su período.</p></details>

## Pruébalo (sin dinero real)

Abre un gráfico diario de lo que quieras. Elige una vela y, sin mirar los números, di en voz alta: ¿subió o bajó? ¿Dónde abrió y cerró? ¿Fue mucho más arriba o más abajo en algún momento? Después pasa el cursor sobre ella y comprueba los valores OHLC.

**Idea clave:** Cada vela muestra cuatro precios: apertura, máximo, mínimo y cierre. Describe lo que pasó, no lo que viene después.
