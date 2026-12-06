---
title: "¿Quién está al otro lado de tu operación?"
module: how-markets-really-work
order: 30
summary: Minoristas, ballenas, creadores de mercado, fondos y exchanges: quiénes son, qué quieren y por qué ayuda saber que no estás solo.
date: 2026-11-26
needs: what-a-price-is
---

Toda operación tiene dos lados. Cuando compras, alguien vende. Ayuda saber quién puede ser, porque a menudo está mejor informado, mejor financiado o simplemente juega a otro juego.

## Los principales actores

- **Traders minoristas:** particulares como tú, normalmente con cuentas pequeñas y a menudo reaccionando a noticias y redes sociales.
- **Ballenas:** tenedores de cantidades muy grandes. Una sola orden de una ballena puede mover un mercado pequeño.
- **Creadores de mercado:** empresas que publican continuamente precios de compra y de venta, y ganan la pequeña diferencia (el diferencial). Se les paga por dar liquidez, no por apostar a la dirección.
- **Fondos e instituciones:** dinero profesional con investigación, reglas y tamaño. Suelen operar por trozos para no mover el precio.
- **Exchanges:** los lugares que emparejan órdenes y ganan comisiones. Algunos también operan por cuenta propia.
- **Mineros, validadores y desarrolladores:** personas que reciben monedas por su trabajo y a veces las venden.

## Qué quieren

> **Ejemplo hipotético.** Un creador de mercado publica una compra a 99,95 $ y una venta a 100,05 $. Si alguien le vende y otro le compra, gana 0,10 $ por moneda sin importarle adónde vaya el precio después.

Un creador de mercado quiere el **diferencial** y una rotación rápida. Un fondo puede querer construir una posición en silencio durante días. Una ballena puede querer vender sin hundir el precio, así que reparte la venta. Un minorista a menudo quiere una ganancia rápida.

Objetivos distintos significan comportamientos distintos, lo que explica en parte por qué los precios se mueven como lo hacen.

```viz
{
 "type": "flow",
 "title": "Cómo gana el spread un creador de mercado",
 "arrows": true,
 "items": [
  {
   "title": "Publica los dos precios",
   "tone": "ink",
   "text": "Compra a 99,95 $, vende a 100,05 $.",
   "label": "1"
  },
  {
   "title": "Alguien le vende",
   "tone": "ink",
   "text": "A 99,95 $.",
   "label": "2"
  },
  {
   "title": "Otro le compra",
   "tone": "ink",
   "text": "A 100,05 $.",
   "label": "3"
  },
  {
   "title": "+0,10 $ por moneda",
   "tone": "gain",
   "text": "Haga lo que haga el precio después.",
   "label": "4"
  }
 ],
 "caption": "El spread lo paga quien opera con prisa, con órdenes a mercado.",
 "provenance": {
  "constructed": true,
  "text": "Ejemplo construido: los precios son inventados."
 }
}
```

## Qué significa esto para ti

- Alguien suele tener **más información, rapidez o tamaño** que tú. No necesitas ganarles. Necesitas evitar operar cuando estás en desventaja.
- Ten cuidado en mercados finos: puede que le vendas a alguien que sabe más que tú.
- Las carteras grandes son visibles en algunas cadenas de bloques. Es una pista, pero no una señal: el dueño puede estar moviendo fondos entre sus propias cuentas.
- Una moneda con pocos grandes tenedores puede ser **manejada** por ellos.

## Por qué los precios pueden parecer «manipulados»

En monedas pequeñas, los grandes actores pueden mover el precio con relativamente poco dinero. Desconfía especialmente de las subidas repentinas en mercados finos y de quien promociona una moneda que tiene. Es un **dato de seguridad**, no una acusación: así funcionan los mercados pequeños y finos.

## Errores comunes

- Suponer que todos los demás son tan pequeños y lentos como tú.
- Seguir la cartera de una ballena sin saber por qué movió.
- Operar monedas finas dominadas por unos pocos tenedores.

## Para profundizar

<details><summary>¿Quién paga la liquidez?</summary><p>Los creadores de mercado ganan el diferencial, y lo paga quien opera con impaciencia con órdenes de mercado. Es otra razón por la que las órdenes limitadas pueden bajar tus costes.</p></details>

## Compruébalo tú mismo

<details><summary>1. ¿De qué gana un creador de mercado?</summary><p>Del diferencial entre los precios a los que compra y vende.</p></details>

<details><summary>2. ¿Por qué operan los fondos por trozos?</summary><p>Para no mover el precio en su contra.</p></details>

<details><summary>3. ¿Qué es una ballena?</summary><p>Un tenedor de una cantidad muy grande, capaz de mover un mercado pequeño.</p></details>

<details><summary>4. ¿Por qué tener cuidado en mercados finos?</summary><p>Unos pocos grandes actores pueden mover el precio, y quien está al otro lado puede saber más.</p></details>

<details><summary>5. ¿Una cartera grande que mueve monedas siempre significa venta?</summary><p>No. Puede ser una transferencia entre sus propias cuentas.</p></details>

## Pruébalo (sin dinero real)

Elige una moneda y busca sus mayores tenedores en un explorador de bloques. Anota cuánto tienen los 10 primeros y si te preocupa.

**Idea clave:** cada operación tiene otro lado con sus propios objetivos, así que evita peleas en las que estás en desventaja.
