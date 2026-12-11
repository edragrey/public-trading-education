---
title: Reproduce la narrativa y revisa tu decisión
module: memes-and-narratives
order: 40
summary: Decide con la evidencia disponible en ese momento, descubre el resultado y evalúa tu proceso.
date: 2026-12-11
needs: write-a-trade-or-pass-plan
---

## Detén la sesión al mediodía

Esta es una **simulación hipotética**. El token A es una memecoin ficticia. Los precios y las cotizaciones son inventados. No leas lo que pasó después hasta que hayas escrito tu decisión.

| Hora (UTC) | Precio del gráfico | Qué puedes ver |
|---|---:|---|
| 09:00 | 0,42 $ | Una comunidad empieza a compartir un meme. |
| 10:30 | 0,56 $ | Una cuenta grande lo difunde. La mayoría de las menciones remiten a la misma publicación. |
| 12:00 | 0,70 $ | La historia se extiende. Empeora la cotización de salida para la cantidad que estás valorando. |

Al mediodía, una compra simulada costaría **80 $** con comisiones. La salida normal devolvería **74 $** netos. La salida con poca liquidez devolvería **66 $** netos. La regla del ejercicio descarta una operación cuya pérdida en el escenario de poca liquidez supere **8 $**.

```viz
{
  "type": "chart",
  "x": "index",
  "title": "Token A al mediodía",
  "alt": "El precio hipotético sube de 0,42 $ a las 09:00 a 0,70 $ a las 12:00 UTC.",
  "xTicks": [
    {
      "x": 9,
      "label": "09:00"
    },
    {
      "x": 10.5,
      "label": "10:30"
    },
    {
      "x": 12,
      "label": "12:00"
    }
  ],
  "xLabel": "UTC",
  "y": {
    "unit": "usd",
    "tickDecimals": 2
  },
  "series": [
    {
      "kind": "line",
      "tone": "blue",
      "data": [
        [
          9,
          0.42
        ],
        [
          10.5,
          0.56
        ],
        [
          12,
          0.7
        ]
      ]
    }
  ],
  "provenance": {
    "constructed": true
  }
}
```

## Toma una decisión

Anota qué respalda la evidencia, una incertidumbre, las dos pérdidas posibles y si decides **simular, esperar o pasar**. Si decides esperar, indica qué dato nuevo te haría reconsiderar.

<details>
<summary>Descubre el resto de la sesión</summary>

A las 13:00, el gráfico llega a 0,90 $. La cotización de venta de toda la posición simulada sería de 89 $ netos. A las 16:00, el gráfico marca 0,56 $ y esa misma venta se cotiza a 51 $ netos. Si se hubieran mantenido esas cotizaciones, la misma entrada de 80 $ habría dado una ganancia de 9 $ en la primera observación o una pérdida de 29 $ en la segunda. Ninguna de las dos cotizaciones estaba disponible al mediodía.

</details>

<details>
<summary>Lee la revisión resuelta</summary>

Al mediodía había evidencia de que el meme se difundía. La demanda independiente seguía siendo incierta porque muchas publicaciones venían de la misma fuente. La pérdida normal estimada era de **6 $** y la de poca liquidez, de **14 $**. Pasar encaja con la regla de 8 $. Esperar también encajaría si hubieras indicado qué observar, por ejemplo una cotización neta de venta para la misma cantidad que modifique la estimación de riesgo. La cotización posterior de 89 $ no justifica haber incumplido la regla.

</details>

## Compruébalo tú

<details>
<summary>¿Qué debes puntuar en tu revisión?</summary>

Date un punto por cada cosa: usar solo la evidencia disponible al mediodía, calcular las pérdidas después de comisiones, respetar la regla escrita e indicar qué te haría cambiar de decisión. Puntúa la decisión antes de mirar la ganancia o pérdida simulada.

</details>
