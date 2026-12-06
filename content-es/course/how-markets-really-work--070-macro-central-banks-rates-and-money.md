---
title: "Macro 1: bancos centrales, tipos de interés y oferta de dinero"
module: how-markets-really-work
order: 70
summary: Quién fija el precio del dinero, cómo llega eso a la cripto y las acciones, y qué significa «liquidez» cuando hablan los bancos centrales.
date: 2026-11-26
needs: interest-rates-inflation-and-the-dollar
---

La macroeconomía mira toda la economía a la vez. La gran idea para los traders: **el precio y la cantidad de dinero cambian lo que la gente hace con los activos de riesgo.**

## Primero, dos palabras

Un **banco central** (como la Reserva Federal de EE. UU.) es el organismo público que gestiona el dinero de un país y fija su tipo de interés principal.

El **tipo oficial** es ese tipo principal. Influye en lo que se cobran los bancos entre sí y, a través de eso, en lo que cuestan los préstamos para todos.

## Cómo llegan los tipos a los mercados

- **Tipos más altos:** pedir prestado es más caro y el ahorro rinde más. Opciones seguras como los depósitos y los bonos del Estado parecen mejores, así que los activos más arriesgados pueden resultar menos atractivos.
- **Tipos más bajos:** pedir prestado es más barato y el ahorro rinde poco. La gente busca rentabilidad en otro lado, lo que puede apoyar las acciones y la cripto.

No es una regla, pero la **dirección** suele importar más que el nivel. Los mercados reaccionan a lo que esperan que hagan los tipos después, no solo a lo que son ahora.

> **Ejemplo hipotético.** Los tipos están al 5 % y el banco central insinúa que podría recortarlos. Incluso antes de cualquier recorte, los precios de los activos de riesgo pueden subir porque se espera dinero más barato. Si el recorte ya se esperaba, el anuncio puede ser un no-evento.

## La oferta de dinero y la «liquidez»

Los bancos centrales también pueden cambiar cuánto dinero hay en el sistema:

- **Crear dinero para comprar bonos** (a menudo llamado expansión cuantitativa) añade dinero al sistema.
- **Dejar que los bonos venzan sin reemplazarlos** (restricción cuantitativa) lo retira.

Cuando se dice «la liquidez global sube», normalmente significa que hay más dinero buscando dónde ir. Muchos traders piensan que ayuda a los activos de riesgo, pero es una **tendencia, no una garantía**.

```viz
{
 "type": "logos",
 "alt": "fed seal",
 "caption": "El sello del Sistema de la Reserva Federal de EE. UU., el banco central del gráfico de abajo. Se muestra solo para identificarlo: no significa que la Fed respalde este curso.",
 "items": [
  {
   "name": "Reserva Federal",
   "src": "/visuals/fed-seal.webp",
   "width": 40,
   "height": 40,
   "credit": {
    "text": "Gobierno de EE. UU., vía Wikimedia Commons",
    "licence": "Dominio público",
    "url": "https://commons.wikimedia.org/wiki/File:Seal_of_the_United_States_Federal_Reserve_System.svg",
    "urlLabel": "commons.wikimedia.org"
   }
  }
 ]
}
```

## La Reserva Federal de EE. UU., en concreto

El banco central de EE. UU. es la **Reserva Federal** (la Fed). Su comité que fija los tipos, el **FOMC**, se reúne unas ocho veces al año. Cada reunión termina con tres cosas que los mercados leen con lupa:

1. **La decisión de tipos:** subir, recortar o mantener el tipo oficial.
2. **El comunicado:** un texto breve. Pequeños cambios de palabras («paciente», «dependiente de los datos») se estudian en busca de pistas.
3. **La rueda de prensa:** el presidente responde preguntas, y el tono puede mover los mercados en minutos.

Cuatro veces al año la Fed también publica proyecciones, incluido el **gráfico de puntos** (dot plot): dónde espera cada miembro que estén los tipos más adelante. Los traders lo comparan con lo que el mercado ya esperaba.

Las dos misiones de la Fed son un desempleo bajo y precios estables, y apunta a una inflación de en torno al **2 %** a largo plazo. Por eso los datos de inflación (próxima lección) y de empleo importan tanto: moldean lo que hará la Fed después.

> **Ejemplo hipotético.** Antes de una reunión, el mercado espera que mantenga los tipos. La Fed los mantiene, pero el presidente suena más preocupado por la inflación de lo esperado y insinúa subidas futuras. Aun sin cambio de tipos, las acciones y la cripto pueden caer, porque el **mensaje** fue más restrictivo de lo esperado.

Los movimientos de tipos en EE. UU. importan en todo el mundo porque el dólar está en el centro de las finanzas mundiales. Otros bancos centrales (el Banco Central Europeo, el Banco de Inglaterra, el Banco de Japón, el Banco Popular de China) también importan, y las diferencias entre ellos mueven divisas y capitales.

*Está previsto un artículo más largo sobre cómo seguir una reunión de la Fed en la sección de Artículos.*

```viz
{
 "type": "chart",
 "title": "El tipo oficial de la Fed desde 2019",
 "alt": "Gráfico escalonado del techo del rango objetivo de la Reserva Federal de 2019 a diciembre de 2026: 2,50 % a principios de 2019, recortado al 0,25 % en marzo de 2020, subido al 5,50 % en julio de 2023, recortado al 3,75 % en diciembre de 2025 y subido al 4,00 % en septiembre de 2026.",
 "yLabel": "Techo del rango objetivo",
 "until": "2026-12-06",
 "y": {
  "min": 0,
  "max": 7,
  "unit": "%",
  "ticks": 8
 },
 "compact": {
  "padLeft": 44,
  "marks": [
   {
    "x": "2023-07-27",
    "y": 5.5,
    "dir": "down",
    "label": "Jul 2023: 5,25–5,50 %",
    "tone": "ink",
    "len": 22
   },
   {
    "x": "2026-09-17",
    "y": 3.75,
    "dir": "up",
    "label": "Sept 2026:\nsubida a 3,75–4,00 %",
    "tone": "ink",
    "anchor": "end",
    "dx": 4,
    "len": 30
   }
  ]
 },
 "series": [
  {
   "kind": "step",
   "data": "@fed-funds-target-2019-2026",
   "column": 2,
   "tone": "blue"
  }
 ],
 "marks": [
  {
   "x": "2020-03-16",
   "y": 0.25,
   "dir": "down",
   "label": "Mar 2020: 0–0,25 %",
   "tone": "ink",
   "anchor": "start",
   "dx": 6,
   "len": 40
  },
  {
   "x": "2023-07-27",
   "y": 5.5,
   "dir": "down",
   "label": "Jul 2023: 5,25–5,50 %",
   "tone": "ink",
   "len": 22
  },
  {
   "x": "2026-09-17",
   "y": 3.75,
   "dir": "up",
   "label": "Sept 2026: subida a 3,75–4,00 %",
   "tone": "ink",
   "anchor": "end",
   "dx": 4,
   "len": 36
  }
 ],
 "caption": "Cada escalón es una decisión del FOMC. Recorte casi a cero en marzo de 2020, subidas rápidas en 2022 y 2023, recortes de septiembre de 2024 a diciembre de 2025 y una subida en septiembre de 2026.",
 "provenance": {
  "sources": "@fed-funds-target-2019-2026",
  "note": "Fechas de decisión de la Fed; los niveles coinciden en ambas fuentes."
 }
}
```

## Por qué los traders vigilan a los bancos centrales

- Las reuniones y los comunicados pueden mover muchos mercados a la vez.
- Importan más las sorpresas que la noticia en sí.
- Las palabras y el tono pueden mover los precios tanto como las cifras.

## Qué no hacer

- No operes el minuto exacto de un gran anuncio sin un plan: los diferenciales se ensanchan y los movimientos son salvajes.
- No supongas que un recorte de tipos siempre hace subir los precios.
- No construyas una gran apuesta sobre una historia macro.

## Errores comunes

- Pensar que «tipos al alza significa cripto a la baja» siempre se cumple.
- Ignorar las expectativas: es la sorpresa lo que mueve las cosas.
- Confundir el tipo de interés con la cantidad de dinero en el sistema.

## Para profundizar

<details><summary>Tipos de interés reales</summary><p>Un tipo «real» es el tipo de interés menos la inflación. Un 5 % de interés con un 4 % de inflación es solo un 1 % real. Lo que importa a muchos inversores es la rentabilidad real de los activos seguros, no la cifra del titular.</p></details>

## Compruébalo tú mismo

<details><summary>1. ¿Qué hace un banco central?</summary><p>Gestiona el dinero de un país y fija su tipo de interés principal.</p></details>

<details><summary>2. ¿Por qué pueden perjudicar los tipos altos a los activos de riesgo?</summary><p>Las opciones seguras pagan más y el coste de endeudarse sube.</p></details>

<details><summary>3. ¿Qué es la restricción cuantitativa?</summary><p>Reducir el dinero del sistema, por ejemplo dejando que los bonos venzan sin reemplazarlos.</p></details>

<details><summary>4. ¿Por qué puede no hacer nada un recorte anunciado?</summary><p>Si ya se esperaba, ya estaba descontado.</p></details>

<details><summary>5. ¿«Más liquidez» garantiza precios más altos?</summary><p>No. Es una tendencia, no una garantía.</p></details>

## Pruébalo (sin dinero real)

Busca la fecha de la próxima reunión de un banco central. Escribe qué espera el mercado y qué podría hacer una sorpresa en cada dirección.

**Idea clave:** el precio y la cantidad de dinero influyen en los activos de riesgo, pero los mercados reaccionan a lo que cambia frente a lo esperado.
