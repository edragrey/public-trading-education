---
title: "Tu primera operación en simulado, de principio a fin"
module: how-markets-work
order: 100
summary: Junta todo el módulo. Planifica, coloca y revisa una operación de práctica sin dinero real, con un plan escrito sencillo.
date: 2026-11-21
needs: order-types, going-long-and-short, how-to-read-a-candlestick
---

Ya sabes qué es un mercado, dónde se opera, qué es un precio, los tipos de orden, largo y corto, y cómo leer una vela. Es hora de usarlos, **sin dinero real**.

Una **operación en simulado** (paper trade) es una operación de práctica con dinero ficticio. Muchos brókeres y exchanges ofrecen una cuenta demo o de simulación. Si el tuyo no, sirve un cuaderno o una hoja de cálculo.

## Antes de hacer clic en nada: el plan

Escribe primero estas cinco líneas. Este es el hábito que más importa.

```
Mercado / activo:
Por qué la tomo (una frase):
Entrada (tipo de orden + precio):
Salida si me equivoco (precio del stop):
Salida si acierto (objetivo, o «lo reevaluaré»):
```

El módulo Sobrevive primero muestra cómo calcular el tamaño de una operación a partir de tu stop y por qué un riesgo de en torno al 1 % es un límite sensato. Por ahora, usa un riesgo ficticio **pequeño y fijo**.

## Un ejemplo resuelto (hipotético)

> **Ejemplo hipotético.** Cuenta ficticia: 10.000 $. Riesgo ficticio por operación: 100 $ (1 %).

| Línea | Respuesta |
| --- | --- |
| Activo | Una moneda que cotiza cerca de 50 $ |
| Por qué | El precio ha aguantado por encima de 48 $ varias veces y está rebotando |
| Entrada | Compra limitada a 50 $ |
| Salida si me equivoco | Stop loss a 48 $ (2 $ por debajo de la entrada) |
| Salida si acierto | Venta limitada a 54 $ (una ganancia de 4 $ por moneda) |

**Tamaño:** el stop está a 2 $. Aceptamos una pérdida de 100 $, así que 100 $ ÷ 2 $ = **50 monedas**.

- Si salta el stop: 50 × 2 $ = **−100 $**.
- Si se alcanza el objetivo: 50 × 4 $ = **+200 $**.

Es una relación de 2 a 1 respecto al riesgo. Aun así podría perder. Muchas operaciones sensatas pierden.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "La operación en papel en un gráfico",
 "alt": "Operación hipotética en papel: compra limitada a 50 $, stop de pérdidas a 48 $ (menos 100 $ con 50 monedas) y venta limitada a 54 $ (+200 $).",
 "y": {
  "min": 47,
  "max": 55,
  "unit": "$",
  "ticks": 5
 },
 "levels": [
  {
   "y": 54,
   "tone": "gain",
   "label": "Venta limitada 54 $: +200 $",
   "align": "left"
  },
  {
   "y": 50,
   "tone": "blue",
   "label": "Compra limitada 50 $",
   "align": "right",
   "below": true
  },
  {
   "y": 48,
   "tone": "loss",
   "label": "Stop 48 $: −100 $",
   "align": "left",
   "below": true
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 50.6],
    [1, 50.2],
    [2, 50],
    [3, 49.4],
    [4, 50.3],
    [5, 51.2],
    [6, 50.8],
    [7, 52.1],
    [8, 53],
    [9, 52.6],
    [10, 54]
   ],
   "tone": "ink"
  }
 ],
 "caption": "50 monedas, porque 100 $ ÷ 2 $ = 50. Recompensa de 200 $ para un riesgo de 100 $: 2 a 1. Aun así, puede perder.",
 "provenance": {
  "constructed": true
 }
}
```

## Paso a paso

1. **Elige un activo** que puedas seguir. Mira el gráfico en dos marcos temporales.
2. **Rellena el plan** de arriba antes de colocar nada.
3. **Calcula el tamaño** a partir de la distancia al stop y de tu riesgo ficticio.
4. **Coloca la entrada** con el tipo de orden que elegiste. Fíjate en si se ejecuta o no.
5. **Coloca el stop enseguida.** Una posición sin protección no es un plan.
6. **Déjala tranquila.** No alejes el stop porque tengas esperanza.
7. **Ciérrala** en el stop, en el objetivo o por tu motivo escrito.
8. **Revísala** en dos líneas: qué pasó y si seguí mi plan.

## Para qué sirve la revisión

El resultado importa menos que la revisión. Una operación que pierde siguiendo tu plan es una buena operación. Una que gana después de que rompieras tus propias reglas es una advertencia.

## Errores comunes

- Saltarte el plan «porque es solo de mentira». Si practicas sin cuidado, operarás sin cuidado.
- No colocar un stop en una operación en simulado.
- Tratar unas pocas ganancias seguidas como una prueba.
- Operar en simulado con tamaños ficticios enormes que nunca usarías.

## Profundiza

<details><summary>Por qué operar en simulado no es el cuadro completo</summary><p>Operar en simulado oculta las emociones del dinero real, y a menudo ejecuta las órdenes con más facilidad que un mercado real. Es perfecto para aprender la mecánica y los hábitos. Cuando pases a dinero real, empieza con muy poco. El módulo La mente del trader explica por qué.</p></details>

## Compruébalo tú

<details><summary>1. ¿Cuáles son las cinco líneas del plan de la operación?</summary><p>Activo, motivo, entrada, salida si me equivoco, salida si acierto.</p></details>

<details><summary>2. El riesgo ficticio es de 50 $. Entrada 20 $, stop 19 $. ¿Cuántas unidades?</summary><p>50 $ ÷ 1 $ = 50 unidades.</p></details>

<details><summary>3. ¿Cuándo debes colocar el stop?</summary><p>Justo después de que se ejecute la entrada, antes de hacer cualquier otra cosa.</p></details>

<details><summary>4. Una operación en simulado pierde pero seguiste tu plan. ¿Buena o mala operación?</summary><p>Una buena operación. El proceso fue correcto aunque esta perdiera.</p></details>

<details><summary>5. ¿Por qué empezar después con un tamaño real pequeño?</summary><p>El dinero real trae emociones que la práctica no tiene, así que aprendes cómo te comportas con poco en juego.</p></details>

## Pruébalo (sin dinero real)

Haz exactamente una operación en simulado siguiendo los pasos anteriores y escribe la revisión de dos líneas. Vuelve a ella pasada una semana y pregúntate si harías el mismo plan otra vez.

**Conserva esta operación.** Llámala «Operación 1» y guarda su entrada, su stop y tu revisión de dos líneas. Te acompaña a lo largo del curso: calcularás su tamaño en Sobrevive primero, elegirás su stop y su entrada en Lee el mercado, y escribirás su plan y su entrada de diario en Construye un sistema.

**Idea clave:** Primero el plan, el tamaño a partir de tu stop, proteger la operación y después revisar. Practica el proceso antes de que el dinero sea real.
