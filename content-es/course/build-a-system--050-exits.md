---
title: "Salidas: stops, objetivos y saber cuándo irse"
module: build-a-system
order: 50
summary: Toda operación tiene dos salidas. Aprende a planificar ambas antes de entrar y los compromisos honestos de los objetivos, los stops dinámicos y las salidas por tiempo.
date: 2026-11-21
needs: stop-losses, risk-and-reward
---

Los principiantes planifican la entrada y esperan lo mejor de la salida. Un sistema planifica **primero ambas salidas**.

## Las dos salidas

1. **La salida de pérdida (stop):** donde la idea es errónea. Te protege. Mira la lección de stops.
2. **La salida de ganancia:** cómo y dónde tomas beneficios.

## Formas de tomar beneficios

- **Objetivo fijo:** un precio fijado, a menudo elegido a partir de un máximo reciente o de un múltiplo de tu riesgo (por ejemplo 2R, el doble de lo que arriesgaste). Claro y sencillo. Puedes dejar ganancias sobre la mesa si el movimiento sigue.
- **Stop dinámico (trailing):** el stop sigue al precio hacia arriba mientras se mueve a tu favor. Puedes mantenerte en una tendencia larga, pero devuelves parte de la ganancia cuando gira.
- **Salidas parciales:** vendes una parte en un objetivo y dejas correr el resto. Cambia algo de potencial por nervios más calmados.
- **Salida por tiempo:** te vas tras un número fijo de días si no ha pasado nada. Evita que el dinero se quede en operaciones muertas.
- **Salida por señal:** te vas cuando falla una condición (por ejemplo, el precio cierra por debajo de una media móvil).

> **Ejemplo hipotético.** Compras a 50 $ con un stop a 48 $ (riesgo 2 $, así que 1R = 2 $). Un objetivo fijo a 2R es 54 $. Como alternativa, cuando el precio llega a 52 $ subes el stop a 50 $ (tu entrada), de modo que la operación ya no puede perder, y la dejas correr con un stop dinámico.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "Las dos salidas, planificadas antes de entrar",
 "alt": "Animación: compra en 50 $ con stop en 48 $ y objetivo en 54 $, que es 2R. Cuando el precio llega a 52 $, el stop sube a 50 $, la entrada, y la operación ya no puede perder. Después el precio llega al objetivo de 54 $.",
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
   "label": "Objetivo 54 $ (2R)",
   "align": "left"
  },
  {
   "y": 48,
   "tone": "loss",
   "label": "Stop 48 $",
   "align": "left",
   "below": true
  },
  {
   "y": 50,
   "tone": "blue",
   "label": "Stop subido a 50 $",
   "align": "right",
   "below": true,
   "step": 2
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 50],
    [1, 50.6],
    [2, 49.4],
    [3, 50.8],
    [4, 51.5],
    [5, 52.1],
    [6, 51.4],
    [7, 52.6],
    [8, 53.2],
    [9, 52.7],
    [10, 54]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [5]
  }
 ],
 "steps": [
  {
   "note": "Compras a **50 $**. 1R = 2 $, así que el stop está en 48 $ y un objetivo de 2R en 54 $."
  },
  {
   "note": "A **52 $** subes el stop a tu entrada, **50 $**. Lo peor que puede pasar ahora es quedarte igual."
  },
  {
   "note": "El precio llega a **54 $**: el objetivo, +2R."
  }
 ],
 "provenance": {
  "constructed": true
 }
}
```

## Los compromisos

Ninguna salida es la mejor. Cada una cuesta algo:

- Stop ajustado: más pérdidas pequeñas.
- Stop amplio: pérdidas mayores, pero requiere una posición más pequeña.
- Objetivos tempranos: mayor tasa de acierto, pero cada ganancia es pequeña.
- Dejar correr las ganancias: menos aciertos, pero mayores.

La lección de tasa de acierto y expectativa muestra que lo que importa es la **combinación** de cuántas veces ganas y cuánto ganas o pierdes.

## Nunca alejes un stop

Puedes mover un stop para **reducir** el riesgo (por ejemplo, hasta el punto de equilibrio). Alejarlo porque no quieres asumir la pérdida convierte una pérdida planificada en una abierta.

## Errores comunes

- Fijar objetivos por esperanza en lugar de por estructura.
- Tomar pequeñas ganancias pronto y mantener las perdedoras.
- Ampliar el stop «solo esta vez».
- No tener salida para una operación ganadora y devolverlo todo.

## Profundiza

<details><summary>¿Qué es R?</summary><p><strong>R</strong> es la cantidad que arriesgas en una operación. Si arriesgas 50 $ y ganas 100 $, eso es +2R. Medir en R te permite comparar operaciones de distinto tamaño.</p></details>

## Compruébalo tú

<details><summary>1. ¿Cuáles son las dos salidas que tiene toda operación?</summary><p>Una salida de pérdida (stop) y una salida de ganancia.</p></details>

<details><summary>2. Entrada 20 $, stop 19 $, objetivo 22 $. ¿Cuál es la relación beneficio/riesgo?</summary><p>Riesgo 1 $, beneficio 2 $: 2 a 1 (2R).</p></details>

<details><summary>3. ¿Qué hace un stop dinámico?</summary><p>Sigue al precio hacia arriba para que puedas mantenerte en una tendencia mientras proteges las ganancias.</p></details>

<details><summary>4. ¿Cuándo es aceptable mover un stop?</summary><p>Cuando lo mueves para reducir el riesgo, nunca más lejos.</p></details>

<details><summary>5. ¿Para qué sirve una salida por tiempo?</summary><p>Para salir de las operaciones que no van a ninguna parte y que el dinero no se quede atascado.</p></details>

## Pruébalo (sin dinero real)

Añade dos líneas de salida a tu plan de operaciones: tu regla de stop y tu regla de beneficios. Pruébalas en tres setups pasados en un gráfico y anota qué habría hecho cada una.

**Idea clave:** Planifica ambas salidas antes de entrar. Cada estilo de salida tiene un coste, así que elige uno, escríbelo y mantenlo.
