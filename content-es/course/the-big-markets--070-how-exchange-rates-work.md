---
title: "Cómo funciona un tipo de cambio"
module: the-big-markets
order: 70
summary: Cómo leer un par de divisas como EUR/USD, qué significan «más fuerte» y «más débil» y qué mueve una moneda frente a otra.
date: 2026-12-07
section: Currencies and commodities
needs: what-a-bond-is
---

Todo precio que ves está en alguna moneda. El **mercado de divisas (FX o forex)** es donde las monedas se cotizan unas frente a otras.

## Cómo leer un par

El precio de una moneda es siempre **un dinero medido en otro**. Se escribe como un **par**: la primera moneda es la que se cotiza, la segunda es en la que pagas.

**EUR/USD = 1,10** significa que 1 euro cuesta 1,10 $.

- Si EUR/USD sube a 1,20, el euro se ha vuelto **más fuerte** frente al dólar: un euro cuesta ahora más dólares.
- Si baja a 1,00, el euro es **más débil**.

El mismo movimiento visto desde el otro lado es el dólar más débil o más fuerte. Una moneda nunca es fuerte o débil por sí sola, solo en comparación con otra.

## Qué mueve los tipos de cambio

Importan varias cosas, y actúan juntas:

- **Tipos de interés.** Si se espera más interés en un país, atrae a ahorradores e inversores que necesitan esa moneda para invertir. Su demanda puede subirla.
- **Inflación.** Si los precios de un país suben más rápido que en otros, su dinero pierde poder de compra, lo que tiende a pesar sobre él con el tiempo.
- **Crecimiento y comercio.** Un país que vende muchos bienes al exterior ve compradores extranjeros que necesitan su moneda.
- **Flujos de capital.** El dinero que va a comprar acciones, bonos o inmuebles de un país necesita primero su moneda.
- **Percepción de seguridad.** En épocas de miedo, muchos inversores prefieren unas pocas monedas vistas como seguras.

**Cómo funciona el mercado:** el FX es sobre todo **descentralizado**. No hay una única bolsa. Bancos, intermediarios y plataformas electrónicas operan entre sí, a todas horas los días laborables.

> **Ejemplo hipotético.** EUR/USD está en 1,10. Un empresario estadounidense debe pagar 10 000 € a un proveedor europeo. Eso cuesta 11 000 $. Si EUR/USD sube a 1,20, la misma factura cuesta 12 000 $. El precio del proveedor no cambió. Solo cambió el tipo de cambio.

```viz
{
 "type": "bars",
 "unit": "$",
 "dec": 0,
 "title": "Lo que cuesta en dólares una factura de 10 000 €",
 "alt": "Gráfico de barras: con EUR/USD en 1,00 una factura de 10 000 euros cuesta 10 000 dólares, con 1,10 cuesta 11 000 dólares y con 1,20 cuesta 12 000 dólares.",
 "rows": [
  {"label": "EUR/USD 1,00", "value": 10000, "tone": "blue"},
  {"label": "EUR/USD 1,10", "value": 11000, "tone": "blue"},
  {"label": "EUR/USD 1,20", "value": 12000, "tone": "blue"}
 ],
 "caption": "Un euro más fuerte hace que el mismo precio en euros cueste más dólares.",
 "provenance": {"math": true, "text": "Aritmética sobre tipos de cambio inventados."}
}
```

## Errores comunes

- Confundir qué moneda «sube» en un par. Lee el par de izquierda a derecha: cuánto de la segunda cuesta una de la primera.
- Explicar un movimiento con una sola razón. Varias fuerzas actúan a la vez.
- Olvidar que las criptomonedas también se cotizan en una moneda, normalmente el dólar.

## Idea clave

Un tipo de cambio es un precio relativo. «Más fuerte» siempre necesita un «frente a qué».
