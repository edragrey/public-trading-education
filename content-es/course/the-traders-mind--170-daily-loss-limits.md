---
title: Límites de pérdida diaria y saber cuándo parar
module: the-traders-mind
order: 170
summary: Un límite duro de cuánto puedes perder en un día (y en una semana), por qué funciona cuando la fuerza de voluntad no y cómo fijar el tuyo.
date: 2026-11-21
needs: how-much-to-risk-on-one-trade
section: Protect yourself
---

La fuerza de voluntad es más débil justo cuando más la necesitas: tras las pérdidas, cuando estás cansado, frustrado o desesperado por darle la vuelta al día. Un límite de pérdida diaria sustituye la fuerza de voluntad por una regla que fijas con calma.

## Dos palabras primero

**Límite de pérdida diaria** es lo máximo que te permites perder en un día. Si lo alcanzas, dejas de operar hasta mañana. Sin excepciones.

El **límite de pérdida semanal** funciona igual, a lo largo de una semana.

## Por qué funciona

Survive first mostró que las pérdidas pequeñas son fáciles de recuperar y las grandes no. La lección de operar por venganza mostró que las mayores pérdidas suelen venir de una espiral, no de una sola operación. Un límite diario **corta la espiral** antes de que se profundice.

> **Ejemplo hipotético.** Una cuenta inventada de 2.000 $, arriesgando el 1 % (20 $) por operación, con un límite diario del 3 % (60 $).

- Pérdida uno: −20 $. Pérdida dos: −20 $. Pérdida tres: −20 $. **Límite alcanzado. Para.**
- Peor día posible: alrededor de **−3 %**. Se recupera fácilmente.
- Sin el límite, la espiral de venganza de la lección de operar por venganza costó **más del 11 %** en una sola tarde.

```viz
{
 "type": "bars",
 "unit": "$",
 "animate": true,
 "title": "El peor día, con y sin límite (cuenta de 2000 $)",
 "alt": "Barras: con un límite diario del 3 % el peor día son 60 $ perdidos; la espiral de revancha sin límite perdió 230 $, en torno al 11,5 %.",
 "rows": [
  {
   "label": "Tres pérdidas y el límite del 3 % te para",
   "value": -60
  },
  {
   "label": "Sin límite: la espiral de revancha",
   "value": -230
  }
 ],
 "caption": "Un −3 % se recupera fácil. Un −11,5 % necesita en torno a un +13 % solo para volver.",
 "provenance": {
  "constructed": true,
  "text": "Ejemplo construido: los números son inventados."
 }
}
```

## Fijar tus límites

Puntos de partida habituales (elige los tuyos y escríbelos):

| Riesgo por operación | Un límite diario típico | Un límite semanal típico |
| --- | --- | --- |
| 0,5 % | 1,5 % | 3 % |
| 1 % | 2 % a 3 % | 5 % a 6 % |
| 2 % | 4 % | 8 % |

Una regla sencilla: **límite diario = 2 o 3 operaciones perdedoras**. Semanal = aproximadamente el doble del diario.

## Hacerlo real

- **Escríbelo en tu plan de operaciones** (línea 9 del plan de una página en Construir un sistema).
- **Cuenta también el riesgo abierto.** Si un stop de una operación en la que aún estás te llevaría más allá del límite, no abras otra.
- **Usa las herramientas de la plataforma** si existen. Algunos brókeres y exchanges permiten fijar límites de pérdida o períodos de «enfriamiento» que te bloquean.
- **Cuando lo alcances, vete.** Cierra la app. No «solo mires». Mirar lleva a operar.

## Un límite es un éxito, no un fracaso

Alcanzar tu límite diario significa que el sistema hizo su trabajo: evitó que un mal día se convirtiera en un desastre. Anótalo en tu diario como «límite alcanzado, paré» y siéntete orgulloso de esa línea.

## Errores comunes

- Fijar un límite y romperlo.
- Fijarlo tan amplio que nunca se activa.
- Sentir que un límite significa fracaso.

## Profundiza

<details><summary>También un límite semanal</summary><p>Muchos traders añaden un límite de pérdida semanal además del diario, por ejemplo dos o tres veces el límite diario. Alcanzarlo significa parar hasta la semana siguiente.</p></details>

## Compruébalo tú

<details><summary>1. Arriesgas un 1 % por operación con un límite diario del 3 %. Hoy has perdido tres operaciones. ¿Qué haces ahora?</summary><p>Parar por hoy. Has alcanzado tu límite.</p></details>

<details><summary>2. ¿Por qué es mejor un límite diario que «pararé cuando sienta que es un mal día»?</summary><p>Porque tras las pérdidas, tus sentimientos te empujan a seguir operando. Una regla fijada de antemano no cambia con tu ánimo.</p></details>

<details><summary>3. Estás en −2,5 % con un límite del 3 %, y la siguiente operación arriesga un 1 %. ¿La haces?</summary><p>No. Si salta el stop, estarías en −3,5 %, más allá de tu límite.</p></details>

<details><summary>4. ¿Qué haces cuando alcanzas tu límite diario?</summary><p>Dejas de operar por hoy.</p></details>

<details><summary>5. ¿Por qué decidir el límite antes de que empiece el día?</summary><p>Porque no lo juzgarás bien tras perder.</p></details>

## Pruébalo (sin dinero real)

Elige tus límites diario y semanal, escríbelos en la línea 9 de tu plan de operaciones y comprueba si tu plataforma tiene una función de límite de pérdida o de enfriamiento.

```practice
{
 "id": "mind-daily-limit",
 "title": "Fija tus límites diario y semanal",
 "intro": "Decídelo ahora, antes de que empiece el día. Van en la línea 9 de tu plan de operaciones.",
 "fields": [
  {
   "key": "account",
   "type": "number",
   "label": "Mi cuenta",
   "unit": "$"
  },
  {
   "key": "pct",
   "type": "number",
   "label": "Límite de pérdida diaria",
   "unit": "%",
   "min": 0.1,
   "max": 100
  },
  {
   "key": "weekly",
   "type": "number",
   "label": "Límite de pérdida semanal",
   "unit": "%",
   "min": 0.1,
   "max": 100
  },
  {
   "key": "action",
   "type": "long",
   "label": "Cuando llego a un límite…",
   "placeholder": "cierro la plataforma, salgo a caminar, anoto la fecha aquí"
  }
 ],
 "calc": "risk-amount",
 "revisit": {
  "days": 14,
  "prompt": "¿Llegaste a algún límite? Si fue así, ¿paraste? Si nunca te acercaste, ¿es el límite demasiado holgado para servir?"
 }
}
```

**Idea clave:** Decide cuánto puedes perder en un día antes de que empiece el día. Cuando lo alcances, para. Es el sistema funcionando.
