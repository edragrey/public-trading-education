---
title: "La curva de tipos y qué significa que se invierta"
module: the-big-markets
order: 60
summary: La curva de tipos compara los rendimientos según el plazo. Cómo es una curva normal, qué significa invertida y por qué es una señal para mirar con más atención, no un reloj.
date: 2026-12-07
section: Bonds and credit
needs: credit-risk-and-spreads
---

Un Estado se endeuda por plazos distintos: tres meses, dos años, diez años, treinta años. Cada plazo tiene su propio rendimiento. Si los pones uno junto a otro, tienes la **curva de tipos** (o curva de rendimientos).

## Una curva normal

Lo normal es que los préstamos más largos paguen más. Los prestamistas piden un extra por inmovilizar el dinero más tiempo y por la incertidumbre de muchos años. Por eso la curva sube **hacia arriba**: por ejemplo, 2 años al 3,0 % y 10 años al 4,0 %.

## Una curva invertida

A veces los rendimientos cortos suben **por encima** de los largos. La curva está **invertida**. Una razón habitual: el mercado espera que el banco central mantenga los tipos cortos altos ahora, pero que los baje más adelante porque la economía se frenará. Esa expectativa empuja a la baja los rendimientos largos.

**Por qué se vigila:** una curva invertida ha aparecido a menudo antes de desaceleraciones. «A menudo» no es «siempre», y el tiempo que pasa hasta entonces puede ser largo e impredecible. Trátala como una señal para investigar, no como un reloj.

## Un ejemplo real

El gráfico muestra la diferencia entre el rendimiento del bono del Tesoro de EE. UU. a 10 años y el de 2 años al final de cada mes. Por encima de cero la curva es normal. Por debajo, está invertida.

```viz
{
 "type": "chart",
 "title": "Curva de tipos del Tesoro de EE. UU.: 10 años menos 2 años, 2021 a 2026",
 "alt": "Gráfico de líneas del rendimiento a 10 años menos el de 2 años del Tesoro al cierre de cada mes. Es de cerca de 1,6 puntos en marzo de 2021, baja de cero en julio de 2022, llega a menos 1,06 en junio de 2023, vuelve a cero en agosto de 2024 y es 0,19 en noviembre de 2026.",
 "padRight": 18,
 "compact": {"padLeft": 44},
 "y": {"min": -1.5, "max": 2, "unit": " pts", "ticks": 4},
 "levels": [{"y": 0, "tone": "muted", "label": "Cero: la curva es plana", "align": "right", "below": true}],
 "series": [{"kind": "line", "data": "@t10y2y-month-end-2021-2026", "tone": "ink"}],
 "marks": [
  {"x": "2021-03-01", "y": 1.58, "dir": "down", "len": 14, "label": "Mar 2021: +1,58", "anchor": "start"},
  {"x": "2023-06-01", "y": -1.06, "dir": "up", "len": 16, "label": "Jun 2023: −1,06", "anchor": "middle", "tone": "loss"}
 ],
 "caption": "Valores de fin de mes. De mediados de 2022 a mediados de 2024 la curva estuvo invertida en todos los cierres de mes. Este gráfico no dice qué pasó después con la economía.",
 "provenance": {"sources": "@t10y2y-month-end-2021-2026"}
}
```

## Errores comunes

- Tratar una inversión como la fecha de una recesión.
- Mirar un solo par de plazos y llamarlo «la curva». La diferencia entre 10 y 2 años es solo la más citada.
- Olvidar que la curva refleja expectativas, y las expectativas cambian.

## Idea clave

La curva es el precio del tiempo. Invertida significa que los tipos cortos superan a los largos, y el siguiente paso es preguntarte por qué.
