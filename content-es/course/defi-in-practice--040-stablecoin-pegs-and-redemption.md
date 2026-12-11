---
title: Qué mantiene a una stablecoin cerca de un dólar
module: defi-in-practice
order: 40
summary: Sigue el respaldo, las garantías y el canje de una stablecoin y distingue su objetivo del precio al que puedes vender.
date: 2026-12-11
needs: defi-stablecoins-and-nfts, swap-pricing-and-execution
---

## Identifica el mecanismo

Una moneda estable ligada al dólar aspira a cotizar cerca de 1 $. Para entender qué la sostiene, pregunta qué ocurriría si muchos titulares quisieran salir a la vez.

| Diseño | Qué puede sostener el precio | Qué investigar |
|---|---|---|
| Respaldada por reservas en moneda tradicional | Ciertos participantes pueden emitir o canjear tokens con un emisor que mantiene reservas. | Composición, informes y custodia de las reservas. Quién puede canjear, con qué límites y en qué plazos. |
| Respaldada por criptoactivos | Unas garantías y las reglas de liquidación sostienen los tokens emitidos. Algunos sistemas ofrecen también canje o conversión. | Calidad y concentración de las garantías, quién fija los precios y qué ocurre en una caída brusca. |
| Algorítmica o basada en incentivos | Cambios en la oferta, conversiones o incentivos intentan orientar el precio. Hay diseños que combinan mecanismos. | Qué valor se puede recuperar, quién asume un déficit y si el mecanismo funciona cuando cae la confianza. |

## Separa el canje del precio de salida

El valor anunciado de canje describe un mecanismo y sus condiciones. El precio al que puedes vender depende de la red, el lugar, la liquidez y el tamaño. Si el token cotiza a 0,94 $, alguien que pueda comprarlo y canjearlo por 1 $ quizá cierre parte de la diferencia. Eso depende de comisiones, plazos, acceso y confianza en el canje. Una versión emitida a través de un puente puede depender además de ese puente.

Una caída por debajo del objetivo es una **pérdida de paridad**, o *depeg*. Puede ser breve o persistente. Consulta la cotización del contrato exacto, la hora y el importe al que se aplica. Comprueba si la vía de canje sigue disponible en una situación de estrés.

## Pruébalo

Depositas 1.000 unidades de una moneda ficticia en una plataforma de préstamos. Gana un interés simple anual del 6% durante 30 días. Al salir, el token cotiza a 0,94 $. El interés se paga en ese token. ¿Cuánto vale la posición antes de los costes de retiro?

<details>
<summary>Ver el cálculo</summary>

El interés es de unas 4,93 unidades. Las 1.004,93 unidades valen **unos 944,63 $**. La tasa te dice cuántas unidades adicionales ganas. El precio de salida fija lo que valen en dólares.

</details>

## Compruébalo tú

<details>
<summary>¿Qué comprobarías si dos tokens usan el mismo símbolo en redes distintas?</summary>

Identifica los dos contratos y cómo se emitió cada versión. Comprueba quién puede canjearla, si el canje depende de un puente y a qué precio podrías vender en tu red.

</details>

## Fuentes

- [Ethereum sobre los mecanismos de las stablecoins](https://ethereum.org/stablecoins/)
- [Informes de reservas de Circle, un ejemplo de información del emisor](https://www.circle.com/transparency)
