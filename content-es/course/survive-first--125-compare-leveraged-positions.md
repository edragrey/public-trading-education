---
title: Practica comparando posiciones al contado y apalancadas
module: survive-first
order: 135
section: Leverage
summary: Compara la misma exposición al contado y con apalancamiento, y comprueba cómo un salto de precio puede cambiar la salida.
date: 2026-12-11
needs: perpetual-futures-and-funding, size-your-trade-from-your-stop
---

## Prepara el ejercicio

Compara tres posiciones largas **ficticias** en un activo que cuesta 100 dólares. Cada posición da una exposición de 1.000 dólares. Para el primer cálculo, ignora comisiones y financiación.

| Posición | Exposición | Fondos comprometidos |
|---|---:|---:|
| Al contado | 1.000 $ | 1.000 $ |
| Perpetuo a 5× | 1.000 $ | 200 $ de margen |
| Perpetuo a 10× | 1.000 $ | 100 $ de margen |

Supón que los dos contratos tienen margen aislado. En este ejercicio simplificado, la liquidación es posible cuando el margen restante llega a 50 dólares. Las plataformas calculan el margen y la liquidación de maneras diferentes. Anota la pérdida en dólares de cada posición tras una caída del 4 % y el margen que queda en cada perpetuo.

<details>
<summary>Comprueba el primer cálculo</summary>

Cada posición pierde **40 dólares antes de costes**, porque todas tienen la misma exposición de 1.000 dólares. A la posición de 5× le quedan 160 dólares de margen y a la de 10× le quedan 60. Al contado, los activos valen 960 dólares. En las posiciones apalancadas, la pérdida representa un porcentaje mayor del margen comprometido.

</details>

## Cambia la salida

Habías previsto un stop un 4 % por debajo de la entrada. Imagina que el siguiente precio disponible está un 6 % por debajo y que la orden de stop a mercado se ejecuta ahí. En el ejercicio, supón también que el precio de marca cae un 6 % y que se evalúa la liquidación antes de ejecutar el stop. ¿Qué pasa con las dos posiciones apalancadas?

<details>
<summary>Compara los resultados</summary>

Con una caída del 6 %, la posición de 1.000 dólares ha perdido **60 dólares antes de costes**. A la posición de 5× le quedan 140 dólares de margen, por encima del umbral ficticio de 50. A la de 10× le quedarían 40, por debajo del umbral, por lo que se puede liquidar bajo las hipótesis del ejercicio. La ejecución, el precio de liquidación y las comisiones dependen de la plataforma y pueden dar un resultado peor que el stop previsto.

</details>

## Escribe tu revisión

Explica con tus palabras por qué las tres posiciones tenían la misma exposición inicial, qué cambió entre las de 5× y 10× y qué hipótesis comprobarías en una plataforma real. No necesitas realizar ninguna operación.

## Compruébalo tú

<details><summary>¿Garantiza un stop la pérdida prevista?</summary><p>No. Un stop a mercado puede ejecutarse a otro precio y un stop limitado puede no ejecutarse. Los saltos de precio, la liquidez, las comisiones y las reglas de la plataforma importan.</p></details>

## Fuentes

- [FINRA sobre la ejecución de órdenes stop](https://www.finra.org/investors/insights/stop-orders-factors-consider-during-volatile-markets)
- [Coinbase sobre margen y liquidación](https://help.coinbase.com/en/coinbase/derivatives/us-derivatives-risk-management-and-liquidations)
