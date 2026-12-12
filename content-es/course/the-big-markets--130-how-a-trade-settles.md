---
title: "Cómo se liquida una operación: de la orden a la propiedad"
module: the-big-markets
order: 130
placement: how-markets-work
placement_order: 45
summary: Qué ocurre después de pulsar comprar: cruce, compensación, liquidación y custodia, y por qué importa el sistema entre tu clic y tu propiedad.
date: 2026-12-07
needs: order-types
---

Cuando pulsas «comprar», parece instantáneo. Detrás de la pantalla, varios pasos convierten tu clic en propiedad real. Rara vez los ves, pero deciden qué pasa cuando algo sale mal.

## Los seis pasos

1. **Orden.** Dices a un bróker o plataforma qué quieres.
2. **Cruce.** Una bolsa, un intermediario u otra contraparte se encuentra para tomar el otro lado.
3. **Precio.** La operación ocurre donde la **oferta de compra** (*bid*) se encuentra con la **oferta de venta** (*ask*). La diferencia entre ambas es el **diferencial** (*spread*).
4. **Compensación.** Se comprueba la operación. En muchos mercados una **cámara de compensación** se interpone entre comprador y vendedor, para que cada uno trate con ella y no con un desconocido. También recoge garantías para cubrir el riesgo de que alguien no pueda pagar.
5. **Liquidación.** El dinero y el activo cambian de manos de verdad. En las acciones de EE. UU., desde el 28 de mayo de 2024 es un día hábil después de la operación («T+1»). Otros mercados liquidan con otros plazos.
6. **Custodia.** Alguien tiene que guardar el activo: un bróker, un banco o un custodio.

**Por qué existen los pasos:** compradores y vendedores no se conocen. La compensación y la liquidación hacen que ambas partes cumplan sus promesas, y la custodia mantiene el activo a salvo después.

```viz
{
 "type": "flow",
 "title": "Del clic a la propiedad",
 "items": [
  {"label": "1", "title": "Orden", "text": "Pides comprar o vender.", "tone": "blue"},
  {"label": "2–3", "title": "Cruce y precio", "text": "Se encuentra un vendedor al precio de venta.", "tone": "blue"},
  {"label": "4", "title": "Compensación", "text": "Se comprueba la operación y se gestiona el riesgo.", "tone": "blue"},
  {"label": "5", "title": "Liquidación", "text": "Dinero y activo cambian de manos.", "tone": "gain"},
  {"label": "6", "title": "Custodia", "text": "Alguien guarda el activo por ti.", "tone": "gain"}
 ]
}
```

> **Ejemplo hipotético.** Compras 10 acciones el lunes. El bróker las muestra en tu cuenta enseguida, pero el traspaso oficial de dinero y acciones se completa el martes con T+1. Si tu bróker quiebra entre medias, las reglas de compensación y custodia deciden qué pasa con tus acciones.

## Las criptomonedas son distintas

En un exchange de cripto, las operaciones dentro del exchange se cruzan y se registran en su propia base de datos. Cuando retiras a tu propia cartera, la transferencia se liquida en la cadena de bloques. Si dejas las monedas en un exchange, el exchange las guarda por ti, lo que es **custodia de terceros**: cómoda, pero dependes de esa empresa. En la **autocustodia** tienes tú las claves privadas y eres responsable de mantenerlas a salvo.

## Errores comunes

- Pensar que eres dueño del activo en cuanto se actualiza la pantalla. Los pasos legales y técnicos pueden seguir en marcha.
- Olvidar que la custodia significa confiar en alguien. Es la lección de los fallos de exchanges (mira [Caso real: FTX](/course/going-further/case-study-ftx-failure/)).
- Creer que una cámara de compensación elimina todo el riesgo. Lo gestiona, no lo elimina.

## Idea clave

Entre el clic y la propiedad hay cruce, compensación, liquidación y custodia. Sabe quién guarda tu activo.
