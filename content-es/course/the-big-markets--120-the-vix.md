---
title: "El VIX: un indicador de oscilaciones esperadas"
module: the-big-markets
order: 120
summary: Qué mide el VIX, cómo convertirlo en un rango esperado, por qué suele dispararse cuando las acciones caen y por qué no dice hacia dónde irá el mercado.
date: 2026-12-07
section: Gauges and plumbing
needs: market-breadth
---

Las noticias a veces llaman al **VIX** el «indicador del miedo». El apodo es pegadizo pero engañoso, así que aquí va exactamente qué es.

## Qué mide

El **VIX** es un índice publicado por Cboe. Se calcula a partir de los precios de las **opciones** sobre el S&P 500. (Una opción es un contrato cuyo precio sube cuando los traders esperan movimientos mayores. Mira [Futuros y opciones](/course/how-markets-work/futures-and-options/).) Con esos precios estima cuánto se espera que oscile el S&P 500 durante los próximos 30 días, como porcentaje anual. Ese tamaño esperado de las oscilaciones se llama **volatilidad implícita**.

**Por qué se construye así:** cuando los inversores esperan grandes oscilaciones, pagan más por protección, así que suben los precios de las opciones y también el VIX.

El VIX dice **cómo de grande** es el movimiento que espera el mercado de opciones. **No** dice si el índice subirá o bajará.

## Convertirlo en un rango aproximado

Puedes reducir la cifra anual a 30 días: VIX × √(30 ÷ 365).

> **Ejemplo hipotético.** Un VIX de 20 da 20 × √(30 ÷ 365) ≈ **5,7 %**. Las opciones están poniendo precio a un movimiento típico de unos 5,7 % en 30 días, hacia arriba o hacia abajo. Es un tamaño aproximado de una desviación típica, así que superarlo no es raro. No es una promesa de que el índice se quede dentro.

## Cómo se ve en una crisis

En febrero de 2020 el VIX cerraba cerca de 14. En la caída del mercado de marzo de 2020, cerró en 82,69 el 16 de marzo, y a finales de mayo estaba otra vez cerca de 27,5.

```viz
{
 "type": "chart",
 "title": "El VIX, de febrero a mayo de 2020",
 "alt": "Gráfico de líneas de los cierres diarios del VIX. Está cerca de 14 a mediados de febrero de 2020, supera 40 a finales de febrero y principios de marzo, cierra en 82,69 el 16 de marzo y baja a cerca de 27,5 el 29 de mayo.",
 "padRight": 18,
 "compact": {"padLeft": 44},
 "y": {"min": 0, "max": 90, "unit": "", "ticks": 4},
 "series": [{"kind": "line", "data": "@vix-daily-2020", "tone": "ink"}],
 "marks": [
  {"x": "2020-02-14", "y": 13.68, "dir": "down", "len": 22, "label": "14 feb: 13,68", "anchor": "start"},
  {"x": "2020-03-16", "y": 82.69, "dir": "down", "len": 12, "label": "16 mar: 82,69", "anchor": "end", "tone": "loss"},
  {"x": "2020-05-29", "y": 27.51, "dir": "up", "len": 22, "label": "29 may: 27,51", "anchor": "end"}
 ],
 "caption": "En esas mismas semanas el S&P 500 cayó cerca de un tercio. Un VIX al alza muestra a los traders pagando más por protección mientras las acciones caían.",
 "provenance": {"sources": "@vix-daily-2020"}
}
```

## Límites que conviene recordar

- **Las acciones y el VIX no siempre se mueven en sentidos opuestos.** Normalmente sí, porque la caída de las acciones aumenta la demanda de protección, pero también pueden subir juntos o bajar juntos.
- **No puedes comprar el VIX en sí.** Es un cálculo. Los productos ligados a él usan futuros y tienen costes y complicaciones extra.
- **Un VIX bajo no es seguridad.** Solo dice que el mercado de opciones no espera grandes oscilaciones ahora mismo.

## Idea clave

El VIX mide el tamaño de las oscilaciones que reflejan las opciones, no su dirección.
