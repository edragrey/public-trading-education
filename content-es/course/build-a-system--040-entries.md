---
title: "Entradas: decidir cuándo entrar"
module: build-a-system
order: 40
summary: Una buena entrada es un disparador claro y escrito. Aprende los tipos habituales y por qué la entrada importa menos de lo que creen la mayoría de los principiantes.
date: 2026-11-21
needs: market-structure, your-one-page-trade-plan
---

Una **entrada** es la regla de **cuándo abres una operación**. Los principiantes se obsesionan con ella. Importa, pero menos que el riesgo y las salidas. Lo que tiene que ser es **clara**, para que no decidas por una sensación.

## Qué tiene una entrada escrita

1. **Contexto:** la situación en la que ni siquiera miras (por ejemplo, «tendencia alcista diaria»).
2. **Disparador:** el evento exacto que dice «ahora».
3. **Tipo de orden:** cómo entrarás (de mercado o limitada).
4. **Stop:** dónde la idea es errónea, decidido **antes** de entrar.

## Tipos de entrada habituales

- **Ruptura:** entras cuando el precio supera un nivel claro. Entras cuando el movimiento empieza, pero las falsas rupturas son comunes.
- **Retroceso:** en una tendencia alcista, entras tras una bajada que se mantiene por encima del último mínimo de oscilación. Mejor precio, pero puede que nunca retroceda.
- **Borde de rango:** en un mercado lateral, compras cerca del fondo del rango y vendes cerca del techo. Deja de funcionar cuando el rango se rompe.
- **Reversión:** intentar pillar el giro. Tentador y a menudo lo más caro.

> **Ejemplo hipotético.** Contexto: tendencia alcista diaria (máximos y mínimos más altos). Disparador: el precio baja hasta la media de 20 días y cierra de nuevo por encima. Orden: compra limitada justo por encima del máximo de esa vela. Stop: por debajo del mínimo de oscilación. Si algo de eso no se cumple, no hay operación.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 70,
 "compact": {
  "padRight": 60,
  "padLeft": 44,
  "levels": [
   {
    "y": 45.6,
    "tone": "loss",
    "label": "Stop",
    "align": "right",
    "below": true
   }
  ]
 },
 "title": "Una entrada en retroceso, por escrito",
 "alt": "Tendencia alcista hipotética. El precio baja hasta su media de 20 días, vuelve a cerrar por encima y el trader compra justo por encima de esa vela, con el stop por debajo del mínimo del retroceso.",
 "y": {
  "min": 38,
  "max": 57,
  "unit": "$",
  "ticks": 5
 },
 "levels": [
  {
   "y": 45.6,
   "tone": "loss",
   "label": "Stop: bajo el mínimo del retroceso",
   "align": "right",
   "below": true
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 38.5],
    [1, 39.3],
    [2, 40.1],
    [3, 40.8],
    [4, 41.5],
    [5, 42.2],
    [6, 42.9],
    [7, 43.6],
    [8, 44.3],
    [9, 45],
    [10, 45.6],
    [11, 46.2],
    [12, 46.6],
    [13, 46.9],
    [14, 47.1],
    [15, 47.2],
    [16, 47.3],
    [17, 47.5],
    [18, 47.8],
    [19, 48.1],
    [20, 48.5],
    [21, 48.9],
    [22, 49.4]
   ],
   "tone": "blue",
   "end": "Media 20 d",
   "endDy": 10
  },
  {
   "kind": "line",
   "data": [
    [0, 40],
    [1, 41],
    [2, 42.5],
    [3, 42],
    [4, 43.5],
    [5, 45],
    [6, 44.5],
    [7, 46],
    [8, 47.5],
    [9, 47],
    [10, 48.5],
    [11, 50],
    [12, 49],
    [13, 48],
    [14, 47],
    [15, 46.2],
    [16, 46.9],
    [17, 48.4],
    [18, 49.6],
    [19, 51],
    [20, 52.5],
    [21, 53.2],
    [22, 54.8]
   ],
   "tone": "ink",
   "end": "Precio",
   "endDy": -4
  }
 ],
 "marks": [
  {
   "x": 15,
   "y": 46.2,
   "dir": "up",
   "len": 26,
   "label": "Toca la media",
   "anchor": "middle"
  },
  {
   "x": 17,
   "y": 48.4,
   "dir": "down",
   "len": 34,
   "tone": "gain",
   "label": "Cierra por encima: compra",
   "anchor": "end"
  }
 ],
 "caption": "Contexto (una tendencia alcista), disparador (el cierre por encima), orden y stop: los cuatro decididos antes de operar.",
 "provenance": {
  "constructed": true
 }
}
```

## Perseguir el precio

Entrar tras un gran movimiento porque no soportas quedarte fuera es la lección del FOMO en acción. Si el stop quedaría lejos de tu entrada, la operación tiene que ser pequeña, o te la saltas. Un stop lejano significa que el tamaño de la posición tiene que reducirse.

## Esperar es parte de la entrada

Muchos días no habrá setup. «No operar» es una posición. La lección de no hacer nada explica por qué es una habilidad.

## Errores comunes

- Entrar sin un stop en mente.
- Cambiar el disparador para que cualifiquen más operaciones.
- Entrar «un poco antes» para conseguir mejor precio y que te salte el stop.
- Usar cinco indicadores que tienen que coincidir todos, de modo que nunca operas (o lo fuerzas).

## Profundiza

<details><summary>Entrada, salida y tamaño</summary><p>Los estudios del comportamiento de los traders suelen encontrar que cuánto arriesgas y cómo sales moldean los resultados más que la entrada. Una entrada mediocre con buen control del riesgo vence a una gran entrada sin plan.</p></details>

## Compruébalo tú

<details><summary>1. ¿Qué cuatro partes tiene una entrada escrita?</summary><p>Contexto, disparador, tipo de orden y stop.</p></details>

<details><summary>2. ¿Qué es una entrada en retroceso?</summary><p>Entrar tras una bajada en una tendencia alcista que se mantiene por encima del último mínimo de oscilación.</p></details>

<details><summary>3. ¿Por qué es arriesgado perseguir el precio?</summary><p>Entras tras un gran movimiento, a menudo cerca de un máximo a corto plazo, con un stop lejano.</p></details>

<details><summary>4. ¿Qué debes hacer cuando no hay setup?</summary><p>No operar. No operar es una posición válida.</p></details>

<details><summary>5. ¿Por qué es un problema aflojar tu disparador para que cualifiquen más operaciones?</summary><p>Baja la calidad y convierte la regla en una sensación.</p></details>

## Pruébalo (sin dinero real)

Escribe una regla de entrada en cuatro líneas: contexto, disparador, tipo de orden, stop. Recorre 20 días pasados en un gráfico y cuenta con qué frecuencia se habría disparado.

**Idea clave:** Una buena entrada es escrita, concreta e incluye el stop. Importa, pero menos que el tamaño y las salidas.
