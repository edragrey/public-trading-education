---
title: "Ciclos de mercado: por qué los mercados van en olas"
module: how-markets-really-work
order: 60
summary: Fases alcistas y bajistas, el ciclo de cuatro etapas, el halving y los ciclos del dinero, y qué puede y qué no puede decirte un ciclo.
date: 2026-11-26
needs: sentiment-and-market-cycles
---

Los mercados rara vez suben para siempre o caen para siempre. Se mueven en **olas**, del optimismo al miedo y vuelta. Conocer la forma ayuda a mantener la calma, pero no es un calendario.

## Primero, dos palabras

Un **mercado alcista** (bull) es un periodo largo de precios en general al alza. Un **mercado bajista** (bear) es un periodo largo de precios en general a la baja.

Un **ciclo** es un vaivén completo desde un mínimo, subiendo hasta un máximo y volviendo a bajar.

## Las cuatro fases

1. **Acumulación:** tras una larga caída, los precios están bajos y tranquilos. Pocos se interesan. Los compradores pacientes empiezan a construir posiciones.
2. **Subida (alcista):** los precios suben, las noticias mejoran y se une más gente.
3. **Distribución:** los precios se estancan cerca de máximos. La euforia es máxima y quienes compraron pronto venden en silencio a los compradores tardíos.
4. **Caída (bajista):** los precios bajan, la esperanza se vuelve miedo y muchos venden con pérdidas.

> **Ejemplo hipotético.** Una moneda pasa meses cerca de 10 $ sin que nadie hable de ella (acumulación). Luego sube a 50 $ al notarla más gente (subida). Después zigzaguea entre 45 $ y 55 $ durante semanas con titulares brillantes (distribución) y finalmente se desliza a 15 $ (caída).

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "Un ciclo en cuatro fases",
 "alt": "Animación de la moneda hipotética: tranquila cerca de 10 $ (acumulación), sube hasta 50 $ (subida), zigzaguea entre 45 $ y 55 $ (distribución) y después cae hasta 15 $ (bajada).",
 "y": {
  "min": 0,
  "max": 60,
  "unit": "$",
  "ticks": 4
 },
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 10],
    [1, 10.5],
    [2, 9.6],
    [3, 10.4],
    [4, 9.9],
    [5, 10.2],
    [6, 14],
    [7, 20],
    [8, 27],
    [9, 35],
    [10, 43],
    [11, 50],
    [12, 46],
    [13, 54],
    [14, 47],
    [15, 55],
    [16, 45],
    [17, 52],
    [18, 44],
    [19, 36],
    [20, 29],
    [21, 22],
    [22, 18],
    [23, 15]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [5, 11, 17]
  }
 ],
 "steps": [
  {
   "note": "**Acumulación:** cerca de 10 $ durante meses. A poca gente le interesa."
  },
  {
   "note": "**Subida:** hasta 50 $ a medida que más gente se fija."
  },
  {
   "note": "**Distribución:** entre 45 $ y 55 $ durante semanas, con titulares brillantes. Los primeros compradores venden a los últimos."
  },
  {
   "note": "**Bajada:** una caída hasta 15 $, un −70 % desde arriba."
  }
 ],
 "caption": "En un gráfico real las fases solo se ven claras después. Nadie avisa del giro.",
 "provenance": {
  "constructed": true,
  "text": "Ejemplo construido: los precios son inventados."
 }
}
```

## Por qué ocurren los ciclos

- **Psicología:** el miedo y la codicia se alimentan a sí mismos.
- **Dinero:** el crédito barato y más dinero en el sistema tienden a apoyar los activos de riesgo; lo contrario les perjudica (las lecciones de macro).
- **Apalancamiento:** la deuda se acumula en los buenos tiempos y se deshace en los malos.
- **Oferta:** en Bitcoin, la recompensa por crear monedas nuevas se reduce aproximadamente cada cuatro años (el **halving**). Muchos traders vigilan los ciclos alrededor de él. Es una idea popular, pero existen pocos ciclos, así que sé humilde.

## Qué puede y qué no puede decirte un ciclo

- Puede recordarte que **los extremos no duran** y que los mínimos tranquilos siguen a los máximos ruidosos.
- No puede decirte **cuándo** llegará el giro. Mucha gente lleva años acertando y fallando techos y suelos.
- Cada ciclo difiere en tamaño, velocidad y causas.

## Cómo usar la idea con sensatez

- En la euforia, pregunta qué puede salir mal. En la desesperación, pregunta qué está ya descontado.
- Usa posiciones menores al final de una larga subida.
- No hagas apuestas grandes y totales basadas en una teoría de ciclos.

## Errores comunes

- Tratar un ciclo pasado como una plantilla exacta.
- Comprar en el techo porque «es un mercado alcista».
- Vender en el suelo porque «es un mercado bajista».
- Confundir un retroceso con el final del ciclo.

## Para profundizar

<details><summary>Ciclos en otros mercados</summary><p>Las acciones y la vivienda también tienen ciclos, aunque suelen ser más largos. Las mueven las mismas emociones humanas. Es una de las razones por las que libros antiguos sobre mercados aún parecen modernos.</p></details>

## Compruébalo tú mismo

<details><summary>1. Nombra las cuatro fases.</summary><p>Acumulación, subida, distribución, caída.</p></details>

<details><summary>2. ¿Qué fase tiene la mayor euforia?</summary><p>La distribución, cerca de los máximos.</p></details>

<details><summary>3. ¿Qué es el halving?</summary><p>Aproximadamente cada cuatro años, la recompensa por crear Bitcoin nuevo se reduce a la mitad.</p></details>

<details><summary>4. ¿Puede un ciclo decirte cuándo es el techo?</summary><p>No. Muestra la forma, no el momento.</p></details>

<details><summary>5. Nombra dos causas de los ciclos.</summary><p>Por ejemplo la psicología, las condiciones del dinero, el apalancamiento o cambios en la oferta.</p></details>

## Pruébalo (sin dinero real)

En un gráfico largo de una moneda grande, marca dónde crees que ocurrió cada fase. Luego escribe cuál era el ánimo de las noticias en cada una.

**Idea clave:** los mercados se mueven en olas movidas por la emoción, el dinero y el apalancamiento, pero un ciclo muestra la forma, no el calendario.
