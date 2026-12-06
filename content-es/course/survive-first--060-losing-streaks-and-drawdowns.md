---
title: Las rachas perdedoras y los drawdowns les pasan a todos
module: survive-first
order: 70
summary: Por qué las rachas de pérdidas son normales incluso en una buena estrategia, hasta dónde pueden llegar y cómo planificarlas antes de que lleguen.
date: 2026-11-21
needs: win-rate-and-expectancy
---

Tarde o temprano perderás cinco, seis, quizá diez operaciones seguidas. Se siente como algo personal. Normalmente no lo es. Esta lección muestra por qué las rachas son normales y cómo asegurarte de que una no ponga fin a tu trading.

## Primero, dos palabras

La **racha perdedora** es una serie de operaciones perdedoras una tras otra.

El **drawdown** es cuánto ha caído tu cuenta desde su último máximo. Si estabas en 2.000 $ y ahora estás en 1.700 $, eso es un drawdown del 15 %.

## Las rachas son normales, incluso en buenas estrategias

> **Ejemplo hipotético.** Son probabilidades aproximadas de la probabilidad simple, no un pronóstico para ninguna estrategia real.

Si ganas el **50 %** de las operaciones, entonces en **100 operaciones** es probable que en algún momento aparezca una racha de unas **5 o 6 pérdidas seguidas**. Si ganas el **40 %**, las rachas de **7 u 8** no son raras.

No es porque la estrategia se haya roto. Es lo que parece el azar. Las monedas caen en cruz seis veces seguidas más a menudo de lo que la gente cree.

## ¿Qué profundidad alcanza el hoyo?

Depende casi por completo de cuánto arriesgas por operación (la lección del 1 %).

| Pérdidas seguidas | Con 1 % de riesgo | Con 2 % de riesgo | Con 5 % de riesgo | Con 10 % de riesgo |
| --- | --- | --- | --- | --- |
| 5 | −5 % | −10 % | −23 % | −41 % |
| 10 | −10 % | −18 % | −40 % | −65 % |
| 15 | −14 % | −26 % | −54 % | −79 % |

Se usa el mismo porcentaje de lo que queda tras cada pérdida, así que los números son algo menores que una simple multiplicación.

<div class="calc" data-calc="streak">
  <p class="calc-row"><label>Arriesgo un <input data-in="risk" type="number" min="0.1" max="50" step="0.1" value="2" inputmode="decimal">% por operación</label></p>
  <p class="calc-row"><label>y pierdo <input data-in="n" type="number" min="1" max="50" step="1" value="10" inputmode="numeric"> operaciones seguidas</label></p>
  <p class="calc-out">Mi cuenta cae aproximadamente un <strong data-out="dd">18%</strong>. Para recuperarme necesito una ganancia de aproximadamente <b data-out="back">22%</b>.</p>
</div>

```viz
{
 "type": "pairs",
 "title": "Remontar siempre cuesta más que caer",
 "alt": "Barras por parejas. Caer un 10 % exige ganar un 11 % para volver. Caer un 18 % exige un 22 %. Caer un 40 % exige un 67 %. Caer un 65 % exige un 186 %.",
 "leftTitle": "Caída",
 "rightTitle": "Ganancia para volver",
 "rows": [
  {
   "label": "10 pérdidas arriesgando el 1 %",
   "a": -10,
   "b": 11
  },
  {
   "label": "10 pérdidas arriesgando el 2 %",
   "a": -18,
   "b": 22
  },
  {
   "label": "10 pérdidas arriesgando el 5 %",
   "a": -40,
   "b": 67
  },
  {
   "label": "10 pérdidas arriesgando el 10 %",
   "a": -65,
   "b": 186
  }
 ],
 "caption": "La fila de 10 pérdidas de la tabla, y lo que exige cada caída para volver a donde empezaste.",
 "provenance": {
  "math": true
 }
}
```

## Planificarlo por adelantado

El momento de decidir qué harás en un drawdown es **antes** de que ocurra, mientras estás tranquilo. Algunas reglas habituales que la gente escribe:

- **Reducir el tamaño en un drawdown.** Por ejemplo: «Si estoy un 10 % por debajo de mi máximo, reduzco a la mitad mi riesgo por operación hasta recuperarme.»
- **Hacer una pausa tras una racha.** Por ejemplo: «Tras 5 pérdidas seguidas, paro por hoy y reviso.»
- **Un suelo duro.** Por ejemplo: «Si estoy un 20 % por debajo, dejo de operar con dinero real durante un mes y vuelvo al simulado.»

Los números exactos los eliges tú. Lo que importa es tenerlos escritos.

## Lo que una racha puede decirte

Normalmente una racha es solo ruido. Pero merece una comprobación honesta: **¿seguí mi plan en estas operaciones?** Si lo hiciste, probablemente sea varianza normal. Si no (moviste stops, operaste más grande, te saltaste tu lista de comprobación), el problema no es la estrategia. El módulo La mente del trader trata esto.

## Errores comunes

- Subir el riesgo tras una pérdida para recuperarte.
- Tomar una racha normal como prueba de que el sistema está roto.
- No tener un plan escrito para un drawdown.

## Profundiza

<details><summary>Longitud típica de una racha</summary><p>Con una tasa de acierto del 50 %, una racha de seis o siete pérdidas en algún punto de 100 operaciones es normal. Con un 40 %, espera rachas más largas. Planifica para más de lo que hayas visto.</p></details>

## Compruébalo tú

<details><summary>1. Ganas la mitad de tus operaciones. Acabas de perder 6 seguidas. ¿Está rota tu estrategia?</summary><p>No necesariamente. En 100 operaciones, una racha de 5 o 6 pérdidas es bastante probable incluso con una tasa de acierto del 50 %. Comprueba si seguiste tu plan.</p></details>

<details><summary>2. 10 pérdidas seguidas con un riesgo del 10 % por operación te dejan aproximadamente cuánto por debajo?</summary><p>Aproximadamente un 65 %. Recuperarte requeriría una ganancia de casi el 190 %.</p></details>

<details><summary>3. ¿Cuándo deberías decidir qué hacer en un drawdown?</summary><p>Antes de que empiece, mientras estás tranquilo, y escríbelo.</p></details>

<details><summary>4. Arriesgas un 2 % y pierdes 10 seguidas. ¿Más o menos cuánto queda?</summary><p>Aproximadamente el 82 % de la cuenta, una caída de aproximadamente el 18 %.</p></details>

<details><summary>5. Nombra una regla que podrías escribir por adelantado para un drawdown.</summary><p>Por ejemplo, reducir el tamaño a la mitad tras un drawdown del 10 %, o hacer una pausa tras cinco pérdidas.</p></details>

## Pruébalo (sin dinero real)

Escribe tus propias tres reglas de drawdown: cuándo reduces el tamaño, cuándo haces una pausa y tu suelo duro. Guárdalas junto a tu frase del 1 % de la lección del 1 %.

**Idea clave:** Las rachas perdedoras forman parte de operar, no son señal de que hayas fracasado. Un riesgo pequeño las hace sobrevivibles, y las reglas escritas por adelantado te mantienen tranquilo.
