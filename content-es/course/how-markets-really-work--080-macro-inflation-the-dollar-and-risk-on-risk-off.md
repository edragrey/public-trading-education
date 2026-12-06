---
title: "Macro 2: inflación, dólar y risk-on / risk-off"
module: how-markets-really-work
order: 80
summary: Cómo la inflación, un dólar fuerte y el ánimo de los mercados globales pueden mover juntas las acciones y la cripto, y por qué el vínculo va y viene.
date: 2026-11-26
needs: macro-central-banks-rates-and-money
---

La lección anterior trató de tipos y dinero. Esta trata de tres piezas más del cuadro macro y muestra cómo se unen en un ánimo de mercado.

## Primero, dos palabras

La **inflación** es lo rápido que suben los precios en toda la economía. Reduce lo que cada unidad de dinero puede comprar.

**Risk-on** es un ánimo en el que los inversores están dispuestos a tener activos más arriesgados, como acciones y cripto. **Risk-off** es lo contrario: se pasan a sitios más seguros como efectivo, bonos del Estado o el dólar.

## Inflación

- Una inflación alta perjudica a los ahorradores y empuja a los bancos centrales a **subir tipos**, lo que puede pesar sobre los activos de riesgo.
- Una inflación a la baja puede abrir la puerta a recortes, lo que ayuda en sentido contrario.
- Los informes de inflación están programados. Mueve los mercados la **sorpresa** frente a lo esperado.

Algunos tienen monedas como cobertura contra la inflación. Es una idea, no una regla: en muchos años la cripto se ha comportado más como un activo de crecimiento arriesgado que como una reserva de valor segura.

## El IPC, en concreto

La cifra de inflación más vigilada en EE. UU. es el **CPI** (índice de precios al consumidor, el IPC en español). Sigue los precios de una cesta de cosas que compran los hogares, como alimentos, vivienda, combustible y ropa.

- Lo publica **cada mes** un organismo del Gobierno de EE. UU., normalmente a mediados de mes y a una hora fija.
- El titular muestra la variación del último mes y del último año.
- El **IPC subyacente** deja fuera los alimentos y la energía, que saltan mucho, para mostrar la tendencia de fondo.
- Los traders comparan el resultado con la **previsión**. Una cifra más alta de lo esperado puede subir las expectativas de tipos y golpear a los activos de riesgo; una más baja puede hacer lo contrario.

> **Ejemplo hipotético.** Los analistas esperan un IPC anual del 3,0 %. El informe dice 3,4 %. Los mercados apuestan enseguida a que la Fed mantendrá los tipos altos más tiempo, y las acciones y la cripto caen en minutos. Si hubiera dicho 3,0 %, quizá no habría pasado nada.

Otros datos importan de la misma manera, como el **informe de empleo** mensual. Todos siguen la pauta: la **sorpresa** mueve el mercado, no solo la cifra.

*Está previsto un artículo más largo sobre cómo leer un informe de IPC en la sección de Artículos.*

```viz
{
 "type": "chart",
 "padRight": 18,
 "compact": {
  "padLeft": 44
 },
 "title": "Inflación real en EE. UU.: IPC, variación a 12 meses, de 2019 a 2026",
 "alt": "Inflación anual del IPC de EE. UU. de enero de 2019 a septiembre de 2026. En torno al 2 % en 2019, cerca del 0 % en la primavera de 2020, un máximo del 9,1 % en junio de 2022, de vuelta cerca del 3 % a mediados de 2023 y un 3,7 % en septiembre de 2026. Una línea marca el objetivo del 2 % de la Fed.",
 "y": {
  "min": 0,
  "max": 10,
  "unit": "%",
  "ticks": 6
 },
 "levels": [
  {
   "y": 2,
   "tone": "muted",
   "label": "Objetivo de la Fed: un 2 %",
   "align": "right",
   "below": true
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    ["2019-01-01", 1.6],
    ["2019-02-01", 1.5],
    ["2019-03-01", 1.9],
    ["2019-04-01", 2.0],
    ["2019-05-01", 1.8],
    ["2019-06-01", 1.6],
    ["2019-07-01", 1.8],
    ["2019-08-01", 1.7],
    ["2019-09-01", 1.7],
    ["2019-10-01", 1.8],
    ["2019-11-01", 2.1],
    ["2019-12-01", 2.3],
    ["2020-01-01", 2.5],
    ["2020-02-01", 2.3],
    ["2020-03-01", 1.5],
    ["2020-04-01", 0.3],
    ["2020-05-01", 0.1],
    ["2020-06-01", 0.6],
    ["2020-07-01", 1.0],
    ["2020-08-01", 1.3],
    ["2020-09-01", 1.4],
    ["2020-10-01", 1.2],
    ["2020-11-01", 1.2],
    ["2020-12-01", 1.4],
    ["2021-01-01", 1.4],
    ["2021-02-01", 1.7],
    ["2021-03-01", 2.6],
    ["2021-04-01", 4.2],
    ["2021-05-01", 5.0],
    ["2021-06-01", 5.4],
    ["2021-07-01", 5.4],
    ["2021-08-01", 5.3],
    ["2021-09-01", 5.4],
    ["2021-10-01", 6.2],
    ["2021-11-01", 6.8],
    ["2021-12-01", 7.0],
    ["2022-01-01", 7.5],
    ["2022-02-01", 7.9],
    ["2022-03-01", 8.5],
    ["2022-04-01", 8.3],
    ["2022-05-01", 8.6],
    ["2022-06-01", 9.1],
    ["2022-07-01", 8.5],
    ["2022-08-01", 8.3],
    ["2022-09-01", 8.2],
    ["2022-10-01", 7.7],
    ["2022-11-01", 7.1],
    ["2022-12-01", 6.5],
    ["2023-01-01", 6.4],
    ["2023-02-01", 6.0],
    ["2023-03-01", 5.0],
    ["2023-04-01", 4.9],
    ["2023-05-01", 4.0],
    ["2023-06-01", 3.0],
    ["2023-07-01", 3.2],
    ["2023-08-01", 3.7],
    ["2023-09-01", 3.7],
    ["2023-10-01", 3.2],
    ["2023-11-01", 3.1],
    ["2023-12-01", 3.4],
    ["2024-01-01", 3.1],
    ["2024-02-01", 3.2],
    ["2024-03-01", 3.5],
    ["2024-04-01", 3.4],
    ["2024-05-01", 3.3],
    ["2024-06-01", 3.0],
    ["2024-07-01", 2.9],
    ["2024-08-01", 2.5],
    ["2024-09-01", 2.4],
    ["2024-10-01", 2.6],
    ["2024-11-01", 2.7],
    ["2024-12-01", 2.9],
    ["2025-01-01", 3.0],
    ["2025-02-01", 2.8],
    ["2025-03-01", 2.4],
    ["2025-04-01", 2.3],
    ["2025-05-01", 2.4],
    ["2025-06-01", 2.7],
    ["2025-07-01", 2.7],
    ["2025-08-01", 2.9],
    ["2025-09-01", 3.0],
    ["2025-11-01", 2.7],
    ["2025-12-01", 2.7],
    ["2026-01-01", 2.4],
    ["2026-02-01", 2.4],
    ["2026-03-01", 3.3],
    ["2026-04-01", 3.8],
    ["2026-05-01", 4.2],
    ["2026-06-01", 3.5],
    ["2026-07-01", 3.4],
    ["2026-08-01", 3.4],
    ["2026-09-01", 3.7]
   ],
   "tone": "blue"
  }
 ],
 "marks": [
  {
   "x": "2022-06-01",
   "y": 9.1,
   "dir": "down",
   "len": 10,
   "label": "Junio 2022: 9,1 %",
   "anchor": "start"
  }
 ],
 "caption": "Cuando la inflación se fue muy por encima del 2 %, la Fed subió los tipos deprisa (ver la lección de bancos centrales). Cada dato mensual se juzga frente a la previsión, no frente a esta línea.",
 "provenance": {
  "sources": "@us-cpi-2019-2026",
  "note": "IPC-U, todos los artículos, sin ajuste estacional. Variación a 12 meses calculada por nosotros. Octubre de 2025 no se recogió (cierre del Gobierno de EE. UU.), así que la línea lo salta."
 }
}
```

## El dólar

Muchos activos cotizan en dólares estadounidenses. Cuando el dólar se **fortalece**, puede presionar los activos cotizados en él, y cuando se debilita, puede ayudarlos. El vínculo es común pero no constante.

## Risk-on y risk-off

> **Ejemplo hipotético.** Una mala sorpresa golpea los mercados globales. Los inversores venden acciones y cripto y compran efectivo y bonos del Estado. La cripto y las acciones caen juntas aunque la noticia no tuviera nada que ver con las monedas. Eso es **risk-off**. Cuando vuelve la calma, regresan los compradores: **risk-on**.

En los últimos años, las grandes monedas cripto se han movido a menudo **con** los mercados de acciones en momentos de estrés, sobre todo las tecnológicas. Ese vínculo **cambia con el tiempo**. A veces la cripto se mueve por sus propias noticias.

## Por qué te importa

- Una operación cripto puede perder por un **acontecimiento ajeno a la cripto**.
- Cuando muchos activos caen juntos, repartirte entre monedas protege menos de lo que crees (la lección de diversificación).
- Un calendario de eventos programados ayuda a no llevarte sorpresas.

## Cómo usarlo con sensatez

- Conoce las fechas de los principales datos y reuniones de bancos centrales.
- Reduce el tamaño o apártate en torno a grandes eventos si no puedes juzgarlos.
- No construyas una posición sobre una predicción macro. Usa la macro como contexto del riesgo, no como motivo para apostar.

## Errores comunes

- Tratar la inflación como el único motor.
- Suponer que la cripto siempre es un refugio o siempre va ligada a las acciones.
- Operar un dato sin un plan.

## Para profundizar

<details><summary>La correlación cambia</summary><p>La correlación mide cuánto se mueven juntas dos cosas. No es fija: dos activos pueden moverse muy unidos un año y luego separarse. Por eso un vínculo pasado es una pista y no una regla.</p></details>

## Compruébalo tú mismo

<details><summary>1. ¿Qué es el risk-off?</summary><p>Un ánimo en que los inversores venden activos de riesgo y se pasan a otros más seguros.</p></details>

<details><summary>2. ¿Cómo puede afectar la inflación a los activos de riesgo?</summary><p>Una inflación alta puede empujar a los bancos centrales a subir tipos, lo que puede pesar sobre ellos.</p></details>

<details><summary>3. ¿Es la cripto siempre un refugio frente a la inflación?</summary><p>No. A menudo se ha comportado como un activo de crecimiento arriesgado.</p></details>

<details><summary>4. ¿Por qué puede dañar un hecho ajeno a la cripto una operación cripto?</summary><p>Un risk-off global puede golpear a todos los activos de riesgo a la vez.</p></details>

<details><summary>5. ¿Por qué una correlación pasada es solo una pista?</summary><p>Porque cambia con el tiempo.</p></details>

## Pruébalo (sin dinero real)

Compara una moneda grande con un índice bursátil durante el último año. Escribe cuándo se movieron juntos y cuándo no.

**Idea clave:** la inflación, el dólar y el ánimo global forman el trasfondo, así que usa la macro para entender el riesgo, no para predecir precios.
