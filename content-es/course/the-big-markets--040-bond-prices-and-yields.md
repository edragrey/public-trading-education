---
title: "Por qué el precio y el rendimiento de un bono se mueven en sentidos opuestos"
module: the-big-markets
order: 40
summary: El precio que pagas por un bono cambia la rentabilidad que obtienes. Rendimiento corriente, por qué precio y rendimiento van en sentidos opuestos y qué dice la duración sobre cuánto.
date: 2026-12-07
section: Bonds and credit
needs: what-a-bond-is
---

La mayor parte de lo que se lee sobre bonos habla de **rendimientos**, no de precios. Esta lección muestra por qué están ligados, con un número que puedes calcular tú.

## Rendimiento: lo que ganas por el precio que pagas

El **rendimiento corriente** de un bono es su cupón anual dividido entre su precio actual.

Un bono paga 50 $ al año sobre un valor nominal de 1000 $. Se puede comprar y vender antes del vencimiento, así que su precio cambia.

- Precio 1000 $: 50 $ ÷ 1000 $ = **5,00 %**
- Precio 900 $: 50 $ ÷ 900 $ = **5,56 %**
- Precio 1100 $: 50 $ ÷ 1100 $ = **4,55 %**

El cupón no cambió. Cambió el precio, y por eso cambió el rendimiento.

## Por qué van en sentidos opuestos

Imagina que ahora se emiten bonos nuevos que pagan un 6 %. Nadie quiere pagar 1000 $ por tu bono del 5 % cuando con 1000 $ puede comprar uno del 6 %. Para competir, el precio de tu bono tiene que bajar hasta que su rendimiento también resulte atractivo. Si los bonos nuevos pagan solo un 4 %, tu bono del 5 % resulta más atractivo y su precio sube.

**Por qué importa:** cuando lees que «los rendimientos han subido», significa que los precios de los bonos han bajado. Quienes ya tienen bonos pierden sobre el papel.

> **Ejemplo hipotético.** Tienes el bono del 5 % y los tipos de los bonos nuevos se disparan. El precio de tu bono baja de 1000 $ a 900 $. Si tienes que vender, pierdes 100 $. Si lo mantienes hasta el vencimiento y el emisor paga, sigues recibiendo 1000 $. La pérdida solo se materializa si vendes.

```viz
{
 "type": "bars",
 "unit": "%",
 "dec": 2,
 "title": "El mismo cupón de 50 $, tres precios",
 "alt": "Gráfico de barras del rendimiento corriente de un bono que paga 50 $ al año. Con un precio de 1100 $ el rendimiento es del 4,55 %. Con 1000 $ es del 5,00 %. Con 900 $ es del 5,56 %.",
 "rows": [
  {"label": "Precio 1100 $", "value": 4.55, "tone": "blue"},
  {"label": "Precio 1000 $", "value": 5, "tone": "blue"},
  {"label": "Precio 900 $", "value": 5.56, "tone": "blue"}
 ],
 "caption": "Un precio más bajo da un rendimiento más alto, porque los mismos 50 $ se dividen entre un número menor.",
 "provenance": {"math": true, "text": "Aritmética: cupón ÷ precio."}
}
```

## Dos matices

- El **rendimiento al vencimiento** es una medida más completa. También cuenta la ganancia o pérdida por comprar por debajo o por encima del valor nominal y el tiempo que queda. El rendimiento corriente es la versión sencilla que usamos aquí.
- La **duración** indica lo sensible que es el precio de un bono a los cambios de rendimiento. A mayor duración, normalmente más tiempo hasta el vencimiento, más se mueve el precio para el mismo cambio de rendimientos. Un bono que vence el mes que viene casi no se mueve. Uno a 30 años puede moverse mucho.

## Errores comunes

- Leer «suben los rendimientos» como buena noticia para quien tiene bonos. Significa que los precios bajan.
- Suponer que los bonos largos son tan estables como los cortos. Más tiempo significa más duración.
- Confundir cupón, rendimiento corriente y rendimiento al vencimiento.

## Idea clave

El cupón es fijo. El precio se mueve, y el rendimiento es lo que el precio hace de él.
