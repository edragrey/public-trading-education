---
title: Llevar un diario de trading (que de verdad mantengas)
module: build-a-system
order: 80
summary: Qué anotar de cada operación, una plantilla corta que lleva dos minutos y cómo mantener el hábito.
date: 2026-11-21
needs: a-pre-trade-checklist
---

Un sistema te dice qué hacer. Un diario te dice lo que **realmente hiciste**. Sin él, tu memoria reescribirá en silencio tus operaciones: las ganancias parecerán habilidad y las pérdidas mala suerte. Esta lección te da un diario lo bastante corto como para mantenerlo.

## Una palabra primero

**Diario de trading** es un registro de cada operación: el plan, lo que pasó y cómo te sentiste. En papel, en una hoja de cálculo o en una app, da igual. Lo que importa es que esté completo y sea honesto.

## Dos minutos por operación

Los diarios grandes se abandonan. Empieza con esto:

```
Fecha: ______  Mercado: ______
Versión del plan: ___

ANTES
Setup: _______________________
Entrada: ______  Stop: ______
Objetivo: ______
Tamaño: ______  Riesgo: $______
¿Las seis puertas en sí?   S / N
Cómo me siento (1 palabra): ________

DESPUÉS
Salida: ______  Resultado: $______
Resultado en R: ______
  (resultado ÷ riesgo)
¿Seguí mi plan?    S / N
Si no, qué rompí: _________
Una cosa que noté: _________
```
## Dos campos que importan más

**Resultado en R.** «R» significa una unidad de tu riesgo planificado. Si arriesgaste 20 $ y ganaste 40 $, eso es **+2R**. Si perdiste 20 $, eso es **−1R**. Medir en R te permite comparar operaciones de distinto tamaño, y muestra de inmediato si una pérdida fue mayor de la planificada (−1,6R significa deslizamiento, comisiones o un stop movido).

**¿Seguí mi plan?** Esta pregunta divide tus operaciones en dos grupos: los resultados del sistema y tus errores. La lección de expectativa en Survive first y la primera lección de este módulo dependen de ella.

```viz
{
 "type": "bars",
 "title": "Cinco operaciones, medidas en R",
 "alt": "Gráfico de barras de cinco operaciones hipotéticas en R: +2R, menos 1R, +0,5R, menos 1R, +3R.",
 "rows": [
  {
   "label": "Operación 1: arriesgó 20 $, ganó 40 $",
   "value": 2,
   "text": "+2R",
   "tone": "gain"
  },
  {
   "label": "Operación 2: arriesgó 20 $, perdió 20 $",
   "value": -1,
   "text": "−1R",
   "tone": "loss"
  },
  {
   "label": "Operación 3: arriesgó 50 $, ganó 25 $",
   "value": 0.5,
   "text": "+0,5R",
   "tone": "gain"
  },
  {
   "label": "Operación 4: arriesgó 50 $, perdió 50 $",
   "value": -1,
   "text": "−1R",
   "tone": "loss"
  },
  {
   "label": "Operación 5: arriesgó 10 $, ganó 30 $",
   "value": 3,
   "text": "+3R",
   "tone": "gain"
  }
 ],
 "caption": "Resultado ÷ riesgo. Importes distintos, una sola escala: así las operaciones se pueden comparar.",
 "provenance": {
  "constructed": true,
  "text": "Ejemplo construido: las operaciones son inventadas."
 }
}
```

## Rellena el «antes» antes

Escribe la parte del «antes» **antes** de entrar. Es tentador rellenarlo todo después, pero para entonces ya conoces el resultado, y el resultado cambia cómo recuerdas tus razones.

## Mantener el hábito

- **Apunta cada operación**, incluidas las pequeñas y las de práctica. Los huecos hacen inútiles los datos.
- **Mismo sitio, misma hora.** Justo después de entrar y justo después de salir.
- **Que sea aburrido.** Nada de ensayos. Si basta una línea, usa una línea.
- **Anota también las operaciones saltadas**, con la puerta que fallaron. Forman parte de la evidencia.

## Errores comunes

- Escribir el diario solo cuando ya conoces el resultado.
- Saltarte las operaciones perdedoras.
- Escribir entradas largas que nunca releerás.

## Profundiza

<details><summary>Qué registrar</summary><p>Setup, entrada, stop, tamaño, si seguiste el plan (sí o no), resultado en R y cómo te sentiste. Las capturas del gráfico ayudan en la revisión.</p></details>

## Compruébalo tú

<details><summary>1. Arriesgaste 25 $ y perdiste 40 $. ¿Cuánto es en R y qué te dice?</summary><p>−1,6R. La pérdida fue mayor de la planificada, así que algo falló: comisiones, deslizamiento o un stop movido o ausente.</p></details>

<details><summary>2. ¿Por qué rellenar el «antes» antes de entrar?</summary><p>Porque una vez que conoces el resultado, tu memoria de tus razones cambia.</p></details>

<details><summary>3. ¿Por qué anotar si seguiste tu plan?</summary><p>Separa los resultados del sistema de tus propios errores, así sabes cuál arreglar.</p></details>

<details><summary>4. ¿Qué dos campos importan más?</summary><p>Si seguiste el plan y cómo te sentiste.</p></details>

<details><summary>5. ¿Por qué rellenar el «antes» antes de la operación?</summary><p>Después la memoria reescribe lo que pensabas.</p></details>

## Pruébalo (sin dinero real)

Copia la plantilla en una nota o una hoja de cálculo. Empieza con la Operación 1 y úsala en tus próximas tres operaciones de práctica, incluidas las que te saltes.

**Idea clave:** Tu memoria reescribe tus operaciones. Un diario corto y honesto, rellenado antes y después, es el único registro en el que puedes confiar.
