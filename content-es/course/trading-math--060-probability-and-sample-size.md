---
title: "Probabilidad y tamaño de muestra"
module: trading-math
order: 60
summary: Por qué diez operaciones no prueban casi nada, cómo la suerte puede parecer habilidad y cuántas operaciones necesitas para creerte tus resultados.
date: 2026-11-26
needs: averages-ratios-and-r-multiples
---

Ganaste dinero en 7 de tus últimas 10 operaciones. ¿Eres bueno? Quizá. Quizá tuviste suerte. Esta lección te da una forma sencilla de distinguirlo.

## Primero, dos palabras

La **probabilidad** es la posibilidad de que algo ocurra, del 0 % (nunca) al 100 % (siempre). Tirar una moneda es el 50 %.

El **tamaño de muestra** es de cuántas operaciones (o tiradas) juzgas.

## La suerte parece habilidad en muestras pequeñas

> **Ejemplo hipotético.** Imagina un trader que de verdad es 50/50: sin ventaja alguna. En 10 operaciones ganará 7 o más alrededor del **17 % de las veces** (más o menos 1 de cada 6) solo por suerte. En 100 operaciones, ganar 70 o más es mucho más raro, muy por debajo de 1 entre 1000.

Con pocas operaciones puede pasar casi cualquier cosa por azar. Con muchas, los resultados se acercan a la verdad. Por eso una gran semana no prueba nada y una mala semana tampoco.

```viz
{
 "type": "bars",
 "unit": "%",
 "dec": 1,
 "animate": true,
 "title": "Un trader sin ventaja que gana el 70 % o más, por suerte",
 "alt": "Barras: en 10 operaciones, un trader 50/50 gana 7 o más en torno al 17,2 % de las veces; en 100 operaciones, ganar 70 o más ocurre en torno al 0,004 % de las veces, demasiado poco para verse.",
 "rows": [
  {
   "label": "De 10 operaciones: 7 o más ganadoras",
   "value": 17.2,
   "tone": "blue"
  },
  {
   "label": "De 100 operaciones: 70 o más ganadoras",
   "value": 0.004,
   "tone": "blue",
   "text": "0,004 %"
  }
 ],
 "caption": "Más o menos 1 de cada 6 en 10 operaciones. Más o menos 1 de cada 25.000 en 100. Las muestras pequeñas hacen pasar la suerte por talento.",
 "provenance": {
  "math": true,
  "note": "Probabilidades binomiales con un 50/50 justo."
 }
}
```

## Las rachas ocurren en datos aleatorios

Tira una moneda justa 100 veces y una racha de 6 o 7 caras o cruces seguidas es **normal**. Una racha perdedora no significa que estés roto, y una ganadora no significa que seas hábil. Por eso la lección de las rachas perdedoras te dice que planees tiradas de pérdidas.

## ¿Cuántas operaciones son suficientes?

No hay un número mágico, pero como guía aproximada:

- **10 operaciones:** casi nada.
- **30 operaciones:** una pista, nada más.
- **100 operaciones:** empieza a significar algo, si se anotaron con honestidad y el mercado no cambió mucho.
- **200 o más:** una imagen razonable.

Y los resultados solo cuentan si las operaciones siguieron las **mismas reglas**. Una mezcla de operaciones al azar no es una muestra de nada.

## Dos trampas

- **Falacia del jugador:** creer que una ganancia «toca» tras una racha de pérdidas. Cada operación es independiente. El mercado no te debe una ganancia.
- **Falacia de la mano caliente:** creer que estás en racha y puedes subir el tamaño. Las rachas son normales en datos aleatorios.

## Qué hacer con esto

- Juzga un sistema con 50 a 100 operaciones, no con una semana.
- Anota todas las operaciones, también las perdedoras, para que la muestra sea honesta.
- Cambia tus reglas poco, y solo tras suficientes operaciones (mira la lección sobre cuándo cambiar tus reglas).
- Mientras la muestra sea pequeña, opera en pequeño.

## Errores comunes

- Abandonar un buen sistema tras una mala racha corta.
- Subir el tamaño tras una buena racha corta.
- Tirar operaciones perdedoras de tu registro.

## Para profundizar

<details><summary>Por qué el 50/50 no siempre es la base</summary><p>En el trading, las ganancias y pérdidas rara vez son del mismo tamaño y las comisiones se llevan su parte. Un sistema puede tener un 40 % de aciertos y ser bueno, o un 60 % y ser malo. La expectativa te dice cuál. El tamaño de muestra te dice si creerlo.</p></details>

## Compruébalo tú mismo

<details><summary>1. Un trader gana 7 de 10. ¿Eso prueba habilidad?</summary><p>No. Alguien sin ventaja lo consigue más o menos 1 de cada 6 veces.</p></details>

<details><summary>2. Una moneda justa sale cara 6 veces seguidas. ¿La próxima tirada es más probable que sea cruz?</summary><p>No. Cada tirada es 50/50. Esa creencia es la falacia del jugador.</p></details>

<details><summary>3. ¿Cuántas operaciones honestas hacen falta, más o menos, para que un resultado signifique algo?</summary><p>Alrededor de 100, siguiendo las mismas reglas.</p></details>

<details><summary>4. Llevas 5 ganadoras seguidas. ¿Debes duplicar tu tamaño?</summary><p>No. Las rachas son normales en datos aleatorios y dicen poco de tu ventaja.</p></details>

<details><summary>5. ¿Por qué anotar también las operaciones perdedoras?</summary><p>Si guardas solo las ganadoras, tu muestra es inventada y tus números te mienten.</p></details>

## Pruébalo (sin dinero real)

Tira una moneda 20 veces y cuenta las caras como aciertos. Apunta la racha más larga que veas. Repite 3 veces más y compara.

**Idea clave:** las muestras pequeñas son sobre todo suerte, así que reúne muchas operaciones honestas antes de fiarte de un resultado.
