---
title: "Caso práctico: el colapso de TerraUSD de mayo de 2022"
module: going-further
order: 20
summary: Una stablecoin que no estaba respaldada por dólares perdió su paridad en días. Qué es una stablecoin algorítmica y las señales de alarma que un principiante puede aprender a ver.
date: 2026-11-22
needs: defi-stablecoins-and-nfts
---

Segundo caso práctico. Nos ceñimos a hechos ampliamente reportados y decimos de dónde viene cada cifra.

## Qué ocurrió

**TerraUSD (UST)** era una stablecoin pensada para valer siempre 1 $. No estaba respaldada por dólares. En su lugar dependía de un **algoritmo**: un token vinculado, **LUNA**, debía absorber las oscilaciones de precio (los usuarios podían cambiar uno por otro).

A partir del **9 de mayo de 2022**, UST empezó a perder su paridad de 1 $. A medida que se deslizaba, más gente corrió a cambiar UST por LUNA, lo que creó más LUNA, lo que hundió el precio de LUNA, lo que hizo más difícil defender la paridad. En aproximadamente una semana, según los informes, desaparecieron casi **45.000 millones de dólares** de valor de mercado (cifra procedente de un resumen de una enciclopedia pública sobre noticias de prensa; trátala como aproximada). La blockchain de Terra se detuvo temporalmente.

Antes del colapso, se informó de que el **Anchor Protocol** vinculado pagaba cerca de un **19,45 %** de rendimiento a quienes depositaban UST. Eso está muy por encima de los tipos de ahorro normales.

```viz
{
 "type": "flow",
 "title": "El círculo que giró al revés",
 "arrows": true,
 "items": [
  {
   "title": "UST cae por debajo de 1 $",
   "tone": "loss",
   "text": "Los que lo tienen se preocupan.",
   "label": "1"
  },
  {
   "title": "La gente cambia UST por LUNA",
   "tone": "ink",
   "text": "Para salir a casi 1 $.",
   "label": "2"
  },
  {
   "title": "Se crea más LUNA",
   "tone": "ink",
   "text": "La oferta crece rápido.",
   "label": "3"
  },
  {
   "title": "El precio de LUNA cae",
   "tone": "loss",
   "text": "Cada cambio vale menos.",
   "label": "4"
  },
  {
   "title": "Defender el 1 $ es más difícil",
   "tone": "loss",
   "text": "Más gente huye. Vuelta al paso 1.",
   "label": "5"
  }
 ],
 "caption": "El mismo cambio que debía sostener UST en 1 $ alimentó la caída cuando se rompió la confianza. No había activos debajo que la frenaran."
}
```

## De qué dependía el diseño

Una moneda estable respaldada por activos se puede canjear por esos activos. Esta se sostenía por la **confianza y por el precio de su token hermano**. Si la confianza se rompía, no había nada debajo. Un bucle así puede funcionar a la inversa muy rápido, un evento tipo corrida bancaria sin banco.

## Señales de alarma, en retrospectiva

Son cosas que un principiante puede comprobar **antes** de comprar nada, usando la lección de proyectos cripto:

- **Un rendimiento muy alto sin fuente clara.** Pregunta: ¿quién paga y de dónde sale el dinero?
- **«Estable» sin respaldo claro.** ¿Por qué se puede canjear?
- **Un diseño que necesita crecimiento para seguir funcionando.**
- **Ambos tokens dependen el uno del otro.**
- **Gran concentración:** buena parte del ecosistema dependía de una sola moneda.

No toda señal de alarma significa fracaso, y muchos proyectos con estos rasgos sobreviven un tiempo. Pero cuando hay varias a la vez, el tamaño debería ser cero o diminuto.

```viz
{
 "type": "image",
 "kind": "source",
 "src": "/visuals/sec-terra-2023-32.webp",
 "width": 700,
 "height": 605,
 "alt": "Captura del comunicado de prensa 2023-32 de la SEC, del 16 de febrero de 2023: «SEC Charges Terraform and CEO Do Kwon with Defrauding Investors in Crypto Schemes». El texto dice que Terra USD se presentaba como una stablecoin algorítmica que supuestamente mantenía su paridad al poder cambiarse por LUNA.",
 "caption": "Un registro oficial. El 16 de febrero de 2023 la Comisión de Bolsa y Valores de EE. UU. (SEC) acusó de fraude a Terraform Labs y a su consejero delegado. Son acusaciones de la SEC, tal como figuran en su demanda.",
 "credit": {
  "text": "Comisión de Bolsa y Valores de EE. UU. (SEC), comunicado 2023-32, 16 feb 2023. Captura tomada el 6 dic 2026.",
  "licence": "Dominio público (obra del Gobierno federal de EE. UU.)",
  "url": "https://www.sec.gov/newsroom/press-releases/2023-32"
 }
}
```

## Lecciones para un trader

1. **Stablecoin no significa segura.** Mira qué la respalda, quién la audita y qué pasa si todo el mundo se va.
2. **Un rendimiento alto es un precio por el riesgo.** Si parece demasiado bueno, busca dónde está escondido el riesgo.
3. **Los stops no funcionan en una moneda que cae en picado.** El dimensionamiento de la posición sí.
4. **No pongas todo tu saldo en una sola cosa**, por estable que diga ser.

## Lo que esto no dice

No dice que todas las stablecoins o toda la cripto sean iguales. Muestra qué ocurre cuando una promesa no está respaldada por activos.

## Fuentes

- Resumen público del evento: «Terra (blockchain)», Wikipedia, que cita noticias de prensa de la época. Las cifras son aproximadas y proceden de información secundaria.
- Para documentos primarios, busca expedientes judiciales y de reguladores sobre el caso de Terraform Labs (por ejemplo los comunicados de litigios de la SEC de EE. UU.).

## Compruébalo tú

<details><summary>1. ¿Cuánto debía valer UST?</summary><p>1 $.</p></details>

<details><summary>2. ¿Qué la respaldaba?</summary><p>Un algoritmo vinculado a un token hermano (LUNA), no dólares.</p></details>

<details><summary>3. ¿Por qué es un rendimiento muy alto una señal de alarma?</summary><p>El rendimiento es el precio del riesgo. Alguien tiene que pagarlo, y puede venir de una fuente que no puede durar.</p></details>

<details><summary>4. ¿Qué significa que una stablecoin «pierde la paridad» (depeg)?</summary><p>Su precio se aleja del valor que promete mantener, aquí 1 $.</p></details>

<details><summary>5. ¿Qué te protege mejor que un stop en un colapso así?</summary><p>Un tamaño de posición pequeño y no tener toda tu cuenta en un solo activo.</p></details>

## Pruébalo (sin dinero real)

Elige una stablecoin. Escribe qué la respalda, quién tiene esos activos, cómo puedes canjearla y qué podría salir mal. Marca como «no verificada» cualquier respuesta que no pudieras comprobar.

**Idea clave:** Una promesa de estabilidad vale lo que vale lo que la respalda. Un rendimiento alto y un respaldo poco claro significan tamaño pequeño o ninguno.
