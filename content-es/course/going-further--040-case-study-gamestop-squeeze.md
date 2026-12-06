---
title: "Caso práctico: el short squeeze de GameStop de enero de 2021"
module: going-further
order: 40
summary: El precio de las acciones de una tienda de videojuegos explotó en días y los brókeres restringieron las compras. Qué dice el propio informe de un regulador y qué enseña sobre multitudes, cortos y costes.
date: 2026-11-22
needs: going-long-and-short, leverage-in-plain-words
---

Cuarto caso práctico, basado en el informe del personal de la Comisión del Mercado de Valores de EE. UU. (SEC) sobre el evento.

## Qué ocurrió

En enero de 2021 el precio de las acciones de **GameStop (GME)** y de otros varios valores subió de forma espectacular. El informe del personal de la SEC dice que el sentimiento alcista de los inversores particulares en redes sociales fue un factor importante, y que GME combinó cinco cosas: grandes movimientos de precio, grandes cambios de volumen, gran **interés corto** (muchos traders apostando a una caída), menciones frecuentes en Reddit y mucha cobertura de los medios generalistas.

Algunas cifras del informe:

- El **22 de enero de 2021**, GME subió de 43 $ a 72 $, un aumento del **71 %** en unas tres horas.
- El volumen llegó a unos **100 millones de acciones al día**, un aumento de **más del 1.400 %** frente a niveles anteriores.
- En la última semana de enero, los movimientos diarios fueron desde una **subida de unos 200 $** entre el 26 y el 27 de enero hasta una **caída de unos 154 $** entre el 27 y el 28.
- Los diferenciales entre oferta y demanda **se ensancharon de forma significativa**.
- Al acercarse el final de enero, varios brókeres minoristas **prohibieron temporalmente ciertas actividades** (por ejemplo abrir posiciones nuevas) en estas acciones y opciones.

```viz
{
 "type": "chart",
 "padRight": 18,
 "compact": {
  "padLeft": 52
 },
 "title": "Cierres reales de GameStop (GME), de enero a mediados de febrero de 2021",
 "alt": "Cierres diarios de GME del 4 de enero al 12 de febrero de 2021, en precios de 2021. Unos 17 $ a principios de enero, 43 $ el 21 de enero, 347,51 $ el 27 de enero, 193,60 $ al día siguiente, y después unos 52 $ el 12 de febrero.",
 "y": {
  "min": 0,
  "max": 400,
  "unit": "$",
  "ticks": 5
 },
 "series": [
  {
   "kind": "line",
   "data": [
    ["2021-01-04", 17.25],
    ["2021-01-05", 17.37],
    ["2021-01-06", 18.36],
    ["2021-01-07", 18.08],
    ["2021-01-08", 17.69],
    ["2021-01-11", 19.94],
    ["2021-01-12", 19.95],
    ["2021-01-13", 31.4],
    ["2021-01-14", 39.91],
    ["2021-01-15", 35.5],
    ["2021-01-19", 39.36],
    ["2021-01-20", 39.12],
    ["2021-01-21", 43.03],
    ["2021-01-22", 65.01],
    ["2021-01-25", 76.79],
    ["2021-01-26", 147.98],
    ["2021-01-27", 347.51],
    ["2021-01-28", 193.6],
    ["2021-01-29", 325.0],
    ["2021-02-01", 225.0],
    ["2021-02-02", 90.0],
    ["2021-02-03", 92.41],
    ["2021-02-04", 53.5],
    ["2021-02-05", 63.77],
    ["2021-02-08", 60.0],
    ["2021-02-09", 50.31],
    ["2021-02-10", 51.2],
    ["2021-02-11", 51.1],
    ["2021-02-12", 52.4]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [12, 16]
  }
 ],
 "marks": [
  {
   "x": "2021-01-27",
   "y": 347.51,
   "dir": "down",
   "len": 12,
   "label": "27 ene: 347,51 $",
   "anchor": "end",
   "step": 2
  }
 ],
 "steps": [
  {
   "note": "**Principios de enero:** unos 17 a 20 $ por acción."
  },
  {
   "note": "**Del 21 al 27 de enero:** de 43 $ a **347,51 $**, con una subida de unos 200 $ el último día."
  },
  {
   "note": "**28 de enero:** **−154 $** en un día. El 12 de febrero: unos 52 $."
  }
 ],
 "caption": "Quien compró al cierre del 27 de enero y aguantó hasta el 12 de febrero perdió en torno a un 85 %. Son precios de 2021; los gráficos de hoy los muestran divididos entre 4 por un desdoblamiento de acciones de 2022.",
 "provenance": {
  "sources": "@gme-daily-2021",
  "note": "Cierres diarios en dólares."
 }
}
```

## La mecánica, en palabras sencillas

1. Muchos traders habían **vendido en corto** la acción (mira la lección de largos y cortos).
2. Las compras empujaron el precio al alza. Los cortos que necesitaban cerrar tuvieron que **recomprar**, lo que lo empujó aún más arriba. Eso es un **short squeeze**.
3. Los precios se movieron tan rápido que los brókeres se enfrentaron a mayores **requisitos de margen y de capital** y algunos limitaron las operaciones.

```viz
{
 "type": "flow",
 "title": "Cómo se alimenta un short squeeze",
 "arrows": true,
 "items": [
  {
   "title": "Muchos van cortos",
   "tone": "ink",
   "text": "Apuestan a la baja.",
   "label": "1"
  },
  {
   "title": "Los compradores suben el precio",
   "tone": "gain",
   "label": "2"
  },
  {
   "title": "Los cortos tienen que recomprar",
   "tone": "ink",
   "text": "Para cerrar, o porque se acaba el margen.",
   "label": "3"
  },
  {
   "title": "Su compra lo sube más",
   "tone": "gain",
   "text": "Vuelta al paso 3 para el siguiente corto.",
   "label": "4"
  },
  {
   "title": "Los brokers suben el margen y limitan operaciones",
   "tone": "loss",
   "text": "Puede que no puedas actuar.",
   "label": "5"
  }
 ]
}
```

## Qué enseña a un trader

- **Los movimientos dirigidos por multitudes pueden ser extremos y repentinos.** En cualquier dirección.
- **Los cortos no tienen techo.** (Mira la lección sobre cortos.)
- **Los diferenciales se ensanchan y el deslizamiento sube** en un frenesí. Tu ejecución puede quedar muy lejos del precio que viste.
- **Los brókeres pueden restringirte.** Puede que no puedas operar justo cuando más quieres.
- **Un movimiento que ya subió un 1.000 % no es «barato» ni «caro». Es imposible de saber.** Perseguir tarde es la lección del FOMO a todo volumen.
- **El tamaño de la posición es la única protección.** Los stops pueden saltarse con un hueco.

```viz
{
 "type": "image",
 "kind": "source",
 "src": "/visuals/sec-gamestop-report-2021-212.webp",
 "width": 700,
 "height": 605,
 "alt": "Captura del comunicado de prensa 2021-212 de la SEC, del 18 de octubre de 2021: «SEC Staff Releases Report on Equity and Options Market Structure Conditions in Early 2021». El texto dice que el informe se centra en la negociación de GameStop en enero de 2021, la más famosa de las «acciones meme».",
 "caption": "La fuente de las cifras de esta lección: el informe del personal de la SEC sobre enero de 2021, anunciado el 18 de octubre de 2021.",
 "credit": {
  "text": "Comisión de Bolsa y Valores de EE. UU. (SEC), comunicado 2021-212, 18 oct 2021. Captura tomada el 6 dic 2026.",
  "licence": "Dominio público (obra del Gobierno federal de EE. UU.)",
  "url": "https://www.sec.gov/newsroom/press-releases/2021-212"
 }
}
```

## Ambos lados perdieron dinero

Algunos compradores tardíos perdieron mucho tras el pico. Algunos cortos perdieron mucho en la subida. Otros ganaron. Lo importante no es quién «ganó», sino lo poco control que tenía cualquier participante.

## Fuentes

- US Securities and Exchange Commission, *Staff Report on Equity and Options Market Structure Conditions in Early 2021*, 18 de octubre de 2021 (sec.gov).
- Comunicado de prensa de la SEC 2021-212 y declaración del presidente Gensler de la misma fecha (sec.gov).

## Compruébalo tú

<details><summary>1. ¿Qué es un short squeeze?</summary><p>La subida de precios obliga a los vendedores en corto a recomprar, lo que empuja el precio aún más arriba.</p></details>

<details><summary>2. ¿Por qué puede un corto perder más que su importe inicial?</summary><p>Un precio puede subir sin límite.</p></details>

<details><summary>3. ¿Qué ocurrió con los diferenciales durante el frenesí?</summary><p>Se ensancharon de forma significativa.</p></details>

<details><summary>4. ¿Por qué podría un bróker restringir las operaciones?</summary><p>Por mayores requisitos de margen y de capital debidos a movimientos rápidos y extremos.</p></details>

<details><summary>5. ¿Cuál fue la única protección real para los participantes?</summary><p>Un tamaño de posición pequeño, ya que los stops pueden saltarse con un hueco en movimientos así.</p></details>

## Pruébalo (sin dinero real)

Imagina que estás corto en 100 acciones a 20 $ con un stop a 25 $, y el precio abre a 60 $. Calcula tu pérdida frente a la pérdida que planeabas. Anota qué tamaño de posición la habría mantenido tolerable.

**Idea clave:** Las multitudes pueden mover los precios mucho más allá de lo que planeas. Mantén el tamaño pequeño, evita perseguir y nunca vendas en corto sin un límite al daño.
