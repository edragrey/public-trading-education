---
title: Tipos de interés, garantías y liquidación
module: defi-in-practice
order: 50
summary: Relaciona los tipos de interés con la demanda y calcula cómo una caída de la garantía o un aumento de la deuda cambia el riesgo de liquidación.
date: 2026-12-11
needs: stablecoin-pegs-and-redemption
---

## De dónde sale el interés de un préstamo

Un mercado de préstamos reúne los fondos aportados y presta una parte. La **utilización** mide qué proporción está prestada. Si se han prestado 2 de los 2,5 millones de dólares aportados, la utilización es del **80 %**. Quedan 500.000 dólares sin prestar en ese momento. Lo que se puede retirar cambia con los nuevos préstamos, las devoluciones y las retiradas.

Los tipos variables suelen subir cuando se presta una parte mayor de los fondos. El tipo puede aumentar con más rapidez a partir de cierto nivel de utilización. Si el tipo para prestatarios es del 10 %, la utilización es del 80 % y el protocolo se queda con el 10 % de los intereses, quienes aportan fondos ganarían alrededor del **10 % × 80 % × 90 % = 7,2 % anualizado**, antes de incentivos. Cada factor puede cambiar durante la operación.

## Dos límites que debes saber leer

El límite de **préstamo sobre valor**, o LTV, determina cuánto puedes pedir inicialmente en relación con el valor de tu garantía. El **umbral de liquidación** se usa para evaluar la posición cuando cambian los precios o se acumulan intereses. En el modelo de Aave, el factor de salud se calcula dividiendo el valor de la garantía ponderado por el umbral de liquidación entre el valor total de la deuda. Por debajo de 1, la posición se puede liquidar.

Imagina que aportas 2 ETH a 2.000 dólares cada uno y pides prestados 2.500 dólares. Con un LTV del 70 %, tu límite inicial es de 2.800 dólares. El umbral de liquidación es del 80 %. El factor de salud empieza en **4.000 × 0,80 ÷ 2.500 = 1,28**. Si la deuda se mantiene fija, el límite queda en **2.500 ÷ (2 × 0,80) = 1.562,50 dólares por ETH**. A 1.500 dólares, el factor cae a 0,96. Un liquidador puede devolver parte de la deuda y recibir garantía según las reglas del protocolo.

## Ponlo en práctica

El token prestado sigue cerca de un dólar, pero los intereses elevan la deuda a 2.550 dólares. ¿Dónde queda el límite? ¿En qué dirección se ha movido?

<details>
<summary>Ver el cálculo</summary>

El límite queda en 2.550 ÷ 1,60, es decir, **1.593,75 dólares por ETH**. Se ha acercado al precio de partida. El aumento de la deuda puede reducir tu margen aunque el precio de la garantía siga igual.

</details>

## Comprueba lo aprendido

<details>
<summary>¿Qué ocurre si el token prestado sube de precio en dólares?</summary>

El mismo número de tokens representa una deuda mayor en dólares. Vuelve a calcular el factor de salud con el valor actual de ambos lados.

</details>

## Fuentes

- [Factor de salud y liquidaciones en Aave](https://aave.com/help/borrowing/liquidations)
- [Parámetros de las reservas y modelo de tipos en Aave V3](https://aave.com/docs/aave-v3/concepts/reserve)
