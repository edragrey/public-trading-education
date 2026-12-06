---
title: Tendencias, rangos, soporte y resistencia
module: read-the-market
order: 20
summary: Cuatro palabras que usan los traders para describir lo que ha hecho un gráfico, lo que significan de verdad y por qué son zonas a vigilar, no promesas.
date: 2026-11-21
section: The chart
needs: how-to-read-a-candlestick, timeframes, stop-losses
---

Ahora que sabes leer velas y elegir un marco temporal, puedes empezar a describir lo que ha hecho un gráfico. Los traders usan cuatro palabras para esto todo el tiempo. Esta lección las explica con claridad y es honesta sobre lo que no pueden hacer.

## Tendencia

Una **tendencia** es una dirección general a lo largo del tiempo.

- **Tendencia alcista:** el precio hace máximos más altos y mínimos más altos. Cada retroceso se detiene por encima del anterior.
- **Tendencia bajista:** máximos más bajos y mínimos más bajos. Cada rebote se detiene por debajo del anterior.

Una tendencia es una descripción del pasado. Puede continuar, hacer una pausa o revertirse, y nadie sabe por adelantado cuál.

## Rango

Un **rango** es cuando el precio se mueve de lado, rebotando entre un techo y un suelo aproximados, sin ir claramente arriba ni abajo. Muchos mercados pasan mucho tiempo en rangos.

## Soporte y resistencia

El **soporte** es una zona de precios donde las caídas se han detenido antes, porque entraron compradores.

La **resistencia** es una zona de precios donde las subidas se han detenido antes, porque entraron vendedores.

> **Ejemplo hipotético.** Una moneda inventada a lo largo de tres meses.

- Cayó hasta unos **48 $** tres veces, y cada vez rebotó. Los traders llamarían a **48 $ una zona de soporte**.
- Subió hasta unos **60 $** dos veces, y cada vez retrocedió. La llamarían **60 $ una zona de resistencia**.
- Entre ambas, la moneda estaba en un **rango** de aproximadamente 48 $ a 60 $.

```viz
{
 "type": "chart",
 "x": "index",
 "title": "Un rango, paso a paso",
 "alt": "Animación de la moneda hipotética durante tres meses: el precio se mueve entre unos 48 $ y 60 $. Se dibuja una línea de soporte en 48 $, donde rebotó tres veces, y una de resistencia en 60 $, donde se dio la vuelta dos veces.",
 "padRight": 130,
 "compact": {
  "padRight": 116,
  "padLeft": 44
 },
 "xTicks": [
  {
   "x": 0,
   "label": "Mes 1"
  },
  {
   "x": 13,
   "label": "Mes 2"
  },
  {
   "x": 26,
   "label": "Mes 3"
  }
 ],
 "y": {
  "min": 44,
  "max": 64,
  "unit": "$"
 },
 "series": [
  {
   "kind": "line",
   "data": [
    [
     0,
     54
    ],
    [
     1,
     55.5
    ],
    [
     2,
     56.8
    ],
    [
     3,
     58
    ],
    [
     4,
     59.2
    ],
    [
     5,
     59.8
    ],
    [
     6,
     59.6
    ],
    [
     7,
     58
    ],
    [
     8,
     56
    ],
    [
     9,
     53.8
    ],
    [
     10,
     51.5
    ],
    [
     11,
     49.6
    ],
    [
     12,
     48.3
    ],
    [
     13,
     49.8
    ],
    [
     14,
     52
    ],
    [
     15,
     54.5
    ],
    [
     16,
     56.9
    ],
    [
     17,
     58.6
    ],
    [
     18,
     59.5
    ],
    [
     19,
     59.8
    ],
    [
     20,
     58.2
    ],
    [
     21,
     55.6
    ],
    [
     22,
     53
    ],
    [
     23,
     50.5
    ],
    [
     24,
     48.9
    ],
    [
     25,
     47.9
    ],
    [
     26,
     48.6
    ],
    [
     27,
     50.6
    ],
    [
     28,
     53
    ],
    [
     29,
     55.2
    ],
    [
     30,
     56.1
    ],
    [
     31,
     54.6
    ],
    [
     32,
     52.4
    ],
    [
     33,
     50.2
    ],
    [
     34,
     48.8
    ],
    [
     35,
     48.4
    ],
    [
     36,
     49.5
    ],
    [
     37,
     50.8
    ],
    [
     38,
     51.5
    ]
   ],
   "tone": "ink",
   "step": 1
  }
 ],
 "levels": [
  {
   "y": 48,
   "label": "Soporte ~48 $",
   "tone": "blue",
   "align": "out",
   "step": 2
  },
  {
   "y": 60,
   "label": "Resistencia ~60 $",
   "tone": "blue",
   "align": "out",
   "step": 3
  }
 ],
 "marks": [
  {
   "x": 12,
   "y": 48.3,
   "dir": "up",
   "label": "",
   "tone": "blue",
   "step": 2,
   "len": 18
  },
  {
   "x": 25,
   "y": 47.9,
   "dir": "up",
   "label": "",
   "tone": "blue",
   "step": 2,
   "len": 18
  },
  {
   "x": 35,
   "y": 48.4,
   "dir": "up",
   "label": "",
   "tone": "blue",
   "step": 2,
   "len": 18
  },
  {
   "x": 5,
   "y": 59.8,
   "dir": "down",
   "label": "",
   "tone": "blue",
   "step": 3,
   "len": 18
  },
  {
   "x": 19,
   "y": 59.8,
   "dir": "down",
   "label": "",
   "tone": "blue",
   "step": 3,
   "len": 18
  }
 ],
 "steps": [
  {
   "note": "Tres meses de una moneda inventada."
  },
  {
   "note": "Cayó a unos **48 $** tres veces y rebotó: una zona de **soporte**."
  },
  {
   "note": "Subió a unos **60 $** dos veces y volvió a bajar: una zona de **resistencia**."
  },
  {
   "note": "Entre ambas, la moneda se movió de lado: un **rango** de unos 48 $ a 60 $. El gráfico describe solo el pasado."
  }
 ],
 "caption": "",
 "provenance": {
  "constructed": true
 }
}
```

## Por qué estas zonas pueden importar

No hay magia en un número. Estas zonas importan solo porque **la gente las recuerda**. Los compradores que se perdieron el último rebote en 48 $ pueden colocar órdenes ahí. Los vendedores que se quedaron atascados en 60 $ pueden vender cuando recuperen su dinero. Mucha gente mirando la misma zona puede hacer que actúe como suelo o techo, durante un tiempo.

## Zonas, no líneas

El soporte y la resistencia son **zonas**, no precios exactos. Un precio puede rebotar en 48,30 $ una vez y en 47,60 $ la siguiente. Dibujar una línea fina y esperar que el precio la respete al céntimo lleva a la frustración.

## Se rompen

Todo soporte acaba rompiéndose y toda resistencia acaba cediendo. Cuando se rompe un soporte, a veces se convierte después en resistencia (y al revés), pero no siempre. **Nada de esta página te dice lo que hará el precio a continuación.**

## Cómo te ayuda esto, con honestidad

El uso real de estas ideas para un principiante es **planificar**, no predecir:

- **Colocar stops.** Sobrevive primero dijo: pon tu stop donde tu idea queda demostrada como errónea. Si tu idea es «los compradores siguen entrando en torno a 48 $», entonces una ruptura clara por debajo de esa zona es donde te equivocas.
- **Elegir objetivos.** Un objetivo realista suele estar cerca de la última zona donde el precio dio la vuelta, no en un número al que te gustaría que llegara.
- **Quedarte fuera.** Si el precio está en medio de un rango, sin una zona clara cerca de tu entrada, puede que no haya ninguna operación. Está bien.

## Errores comunes

- Tratar el soporte y la resistencia como líneas exactas.
- Suponer que un nivel que aguantó dos veces aguantará una tercera.
- Operar un rango como si fuera una tendencia.

## Profundiza

<details><summary>Inversión de papeles</summary><p>Cuando un soporte se rompe puede convertirse en resistencia, y al revés. Algunos traders esperan que el precio vuelva a probar un nivel roto, pero los retrocesos no siempre ocurren.</p></details>

## Compruébalo tú

<details><summary>1. Un gráfico hace máximos más bajos y mínimos más bajos. ¿Cómo lo llamarías?</summary><p>Una tendencia bajista.</p></details>

<details><summary>2. ¿Por qué aguantan a veces las zonas de soporte y resistencia?</summary><p>Porque mucha gente las recuerda y coloca órdenes a su alrededor. No hay nada especial en el número en sí.</p></details>

<details><summary>3. ¿Una zona de soporte significa que el precio rebotará ahí otra vez?</summary><p>No. Es una zona a vigilar, no una promesa. Los soportes se rompen, y tu stop debería estar preparado para ello.</p></details>

<details><summary>4. ¿Por qué llamarlas zonas y no líneas?</summary><p>El precio reacciona en torno a una zona, no en un número exacto.</p></details>

<details><summary>5. ¿Qué es un rango?</summary><p>Un período en el que el precio se mueve de lado entre un máximo y un mínimo sin una tendencia clara.</p></details>

## Pruébalo (sin dinero real)

En un gráfico diario, encuentra una zona donde el precio diera la vuelta al menos dos veces. Márcala como una zona, no como una línea. Si tienes una Operación 1, comprueba si su stop está en una zona sensata. Después pregúntate: si comprara cerca de aquí, ¿dónde quedaría demostrada errónea mi idea? Ese es tu stop.

**Idea clave:** Las tendencias, los rangos, el soporte y la resistencia describen dónde ha estado un precio. Úsalos para planificar stops y objetivos, nunca como promesas de adónde va.
