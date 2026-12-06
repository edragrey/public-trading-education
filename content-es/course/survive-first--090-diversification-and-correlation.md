---
title: "Diversificación y correlación: por qué cinco operaciones no son cinco apuestas"
module: survive-first
order: 100
summary: Repartir el riesgo solo ayuda si lo que tienes no se mueve todo a la vez. Esto es lo que significa la correlación y cómo evitar la concentración oculta.
date: 2026-11-22
needs: how-much-to-risk-on-one-trade
section: The basics
---

Has aprendido a limitar el riesgo de una operación. Pero ¿y si tienes cinco operaciones que pierden todas por la misma razón?

## Diversificación

**Diversificar** significa no poner todo tu dinero en una sola cosa. Si una posición falla, las demás pueden amortiguarlo.

## Correlación

La **correlación** describe cuánto se mueven juntas dos cosas.

- **Alta (positiva):** cuando una sube, la otra normalmente también. Muchas monedas se mueven así, sobre todo en un desplome.
- **Baja:** se mueven de forma más independiente.
- **Negativa:** tienden a moverse en sentidos opuestos.

La idea es simple, pero esconde una trampa: **cinco posiciones con alta correlación se comportan como una sola posición grande.**

> **Ejemplo hipotético.** Tienes cinco monedas pequeñas distintas y arriesgas un 1 % en cada una, o sea un 5 % en total. Llega una venta masiva en todo el mercado y las cinco caen a sus stops a la vez. Pierdes aproximadamente un 5 %, no un 1 %. Es una misma apuesta repetida cinco veces.

```viz
{
 "type": "chart",
 "padRight": 70,
 "compact": {
  "padRight": 62,
  "padLeft": 44
 },
 "title": "Tres monedas distintas, una dirección: noviembre de 2026",
 "alt": "Cierres diarios de bitcoin, ether y solana del 1 al 30 de noviembre de 2026, cada uno empezando en 100. Los tres caen juntos: bitcoin termina cerca de 76, ether cerca de 73 y solana cerca de 77.",
 "yLabel": "Inicio = 100",
 "y": {
  "min": 65,
  "max": 105,
  "ticks": 5
 },
 "levels": [
  {
   "y": 100,
   "tone": "muted"
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": "@coins-close-2026-11",
   "column": 2,
   "rebase": true,
   "tone": "muted",
   "end": "ETH",
   "endDy": 10
  },
  {
   "kind": "line",
   "data": "@coins-close-2026-11",
   "column": 3,
   "rebase": true,
   "tone": "blue",
   "end": "SOL",
   "endDy": -2
  },
  {
   "kind": "line",
   "data": "@coins-close-2026-11",
   "column": 1,
   "rebase": true,
   "tone": "ink",
   "end": "BTC",
   "endDy": -12
  }
 ],
 "caption": "Tener las tres no habría repartido el riesgo ese mes: bitcoin −24 %, ether −27 %, solana −23 %. Tres posiciones se comportaron como una.",
 "provenance": {
  "sources": "@coins-close-2026-11",
  "note": "Cierres diarios en USDT (UTC); cada línea dividida por su cierre del 1 de noviembre. Los valores son de OKX; los de CoinGecko coinciden con un margen del 0,3 %."
 }
}
```

## De dónde viene la concentración oculta

- **El mismo mercado:** la mayoría de las criptomonedas caen juntas en un movimiento fuerte.
- **El mismo tema:** varias monedas de una misma narrativa (por ejemplo, un sector de moda) son una sola idea disfrazada.
- **La misma dirección:** cinco posiciones largas en un mercado que de repente cae.
- **La misma moneda:** muchos activos cotizan en dólares y responden a las mismas noticias.
- **El apalancamiento:** pedir prestado amplifica cada una de ellas (mira las lecciones de apalancamiento).

## Cómo limitarla

1. **Cuenta el riesgo abierto, no las operaciones.** Suma el riesgo de todas las posiciones abiertas. Muchos traders ponen un tope al total (por ejemplo, del 3 al 5 % de la cuenta).
2. **Agrupa por tema.** Trata las posiciones similares como una sola al contar.
3. **Mezcla direcciones o mercados** solo si entiendes de verdad ambos.
4. **Haz una prueba de estrés:** «Si todo cayera el mismo día, ¿cuánto perdería?»
5. **Mantén algo de efectivo.** No estar invertido también es una posición.

## Lo que la diversificación no puede hacer

- No puede eliminar el riesgo de todo el mercado. En un desplome, las correlaciones suelen subir hacia 1, así que cosas que creías distintas caen juntas.
- Repartir demasiado puede significar que no puedes seguir nada. Diez posiciones que no puedes vigilar es peor que tres que entiendes.

**Míralo en acción.** Cuando todo cae junto: [Lee el caso de marzo de 2020](/course/going-further/case-study-march-2020/).

## Errores comunes

- Contar monedas en lugar de contar riesgo.
- Pensar que nombres distintos significan riesgos distintos.
- Añadir una posición para «equilibrar» sin comprobar con qué se correlaciona.
- Ignorar que toda tu cuenta está expuesta a una sola plataforma.

## Profundiza

<details><summary>Riesgo de plataforma y de custodia</summary><p>Aunque tengas muchos activos, si todos están en un solo exchange, asumes el riesgo de quiebra de ese exchange. Diversificar los lugares y la custodia forma parte del cuadro, como explica la lección de dónde operas.</p></details>

## Compruébalo tú

<details><summary>1. ¿Qué significa alta correlación?</summary><p>Dos cosas tienden a moverse en la misma dirección al mismo tiempo.</p></details>

<details><summary>2. Arriesgas un 1 % en cada una de 4 operaciones muy correlacionadas. ¿Más o menos cuánto podría costar un mal día?</summary><p>Cerca del 4 %, ya que pueden saltar todas sus stops a la vez.</p></details>

<details><summary>3. ¿Por qué suben a menudo las correlaciones en un desplome?</summary><p>El miedo hace que la gente venda casi todo, así que los activos caen juntos.</p></details>

<details><summary>4. ¿Qué es mejor que contar posiciones?</summary><p>Contar el riesgo abierto total entre todas las posiciones.</p></details>

<details><summary>5. ¿Se puede estar demasiado diversificado?</summary><p>Sí. Demasiadas posiciones que seguir significa que no puedes gestionar bien ninguna.</p></details>

## Pruébalo (sin dinero real)

Haz una lista de tus posiciones actuales (o imaginadas). Agrúpalas por tema y mercado. Suma el riesgo de cada grupo. Anota el total si todo saliera mal a la vez.

**Idea clave:** Varias posiciones que se mueven juntas son una sola apuesta grande. Cuenta el riesgo abierto total, no el número de operaciones.
