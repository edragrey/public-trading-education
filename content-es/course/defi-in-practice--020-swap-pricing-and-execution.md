---
title: De la cotización a la ejecución de un intercambio
module: defi-in-practice
order: 20
summary: Calcula un intercambio a partir de las reservas y distingue impacto de precio, deslizamiento y costes de transacción.
date: 2026-12-11
needs: wallets-approvals-and-signatures
---

## La piscina es tu contraparte

Un mercado descentralizado puede usar un creador de mercado automatizado, o AMM. Una piscina de liquidez guarda reservas de dos tokens. En el modelo clásico de producto constante, el intercambio mantiene constante el producto de las reservas antes de comisiones. Otros diseños usan otras curvas o rangos de liquidez. Importan tanto la curva como la liquidez que hay a los precios de tu operación.

Imagina una piscina sin comisiones con 100 A y 10.000 USD-A. El precio inicial es 100 USD-A por A. El producto de las reservas es 1.000.000. Al aportar 1.000 USD-A, la reserva pasa a 11.000. Divide 1.000.000 entre 11.000 y quedan unos 90,91 A en la piscina. Recibes **9,09 A** y pagas, en promedio, unos **110 USD-A por A**. El precio inicial de 100 correspondía a una operación de tamaño casi nulo con las reservas iniciales.

## Lee cuatro cifras

| Dato de la cotización | Qué te dice |
|---|---|
| Cantidad estimada que recibirás | Una estimación según la ruta y el estado de la piscina en ese instante. |
| Impacto en el precio | Cuánto aleja tu propia operación el precio de ejecución del precio inicial. Probar dos tamaños permite ver cuánto empeora. |
| Mínimo a recibir | El mínimo que aceptará la transacción. Una tolerancia del 1,5% sobre 9,09 A deja un suelo de unos 8,954 A. |
| Comisión de red | Lo que cuesta enviar la transacción a la cadena. La cotización puede incluir ya la comisión de intercambio. Una transacción revertida también puede consumir gas. |

El **deslizamiento** es la diferencia entre la cotización y la ejecución. Si esperabas recibir 9,09 A y llegan 9,00, la diferencia es de alrededor del **0,99%**. El impacto de tu tamaño ya se reflejaba en la cotización. El estado de la piscina puede cambiar antes de que tu transacción se ejecute. Una tolerancia mayor permite aceptar una ejecución peor antes de revertir.

## Pruébalo

Intercambias 100 USD-A en la misma piscina, sin comisiones. ¿Cuántos A recibes y qué precio medio pagas?

<details>
<summary>Ver el cálculo</summary>

La reserva de la moneda estable pasa a 10.100. La otra queda en unos 99,0099 A. Recibes 0,9901 A y pagas, en promedio, unos 101 USD-A por A. El precio medio cambió mucho menos que en el intercambio de 1.000 USD-A.

</details>

## Compruébalo tú

<details>
<summary>¿El mínimo a recibir predice lo que te llegará?</summary>

Marca el límite que aceptará la transacción. La cantidad estimada es la cotización. El mínimo marca el peor resultado permitido por ese límite.

</details>

## Fuentes

- [Cómo se forman los precios en Uniswap v2](https://developers.uniswap.org/docs/protocols/v2/concepts/pricing)
- [Uniswap sobre impacto y deslizamiento](https://support.uniswap.org/hc/en-us/articles/8643794102669-Price-Impact-vs-Price-Slippage)
