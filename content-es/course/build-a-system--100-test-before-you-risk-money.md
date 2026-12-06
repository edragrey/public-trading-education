---
title: Prueba una idea antes de arriesgar dinero real
module: build-a-system
order: 100
summary: Tres formas de comprobar una idea de trading de forma barata, lo que cada una puede y no puede decirte y cómo pasar al dinero real en pasos pequeños.
date: 2026-11-21
needs: win-rate-and-expectancy
---

Has escrito un plan. Antes de arriesgar dinero real, tiene sentido comprobar si aguanta algo. Esta lección cubre tres formas baratas de probarlo y es honesta sobre lo que se le escapa a cada una.

## Unas palabras primero

**Backtest** significa comprobar cómo lo habrían hecho tus reglas en gráficos pasados.

**Paper trading** (operar en papel) significa seguir tus reglas en tiempo real, pero con dinero ficticio. Muchas plataformas ofrecen una cuenta demo para esto.

**Tamaño de muestra** es cuántas operaciones has mirado. Las muestras mayores son más fiables.

## Forma 1: mirar atrás (backtest manual)

Recorre hacia atrás los gráficos del mercado que operas. Cada vez que aparezca tu setup, anota dónde habrías entrado, puesto el stop y tomado beneficios, usando solo lo que podías haber visto en ese momento. Escribe cada una con el formato de tu diario, en R.

**Sirve para:** ver rápido si el setup aparece a menudo y si las cifras no son claramente terribles.

**Ojo con:** la retrospectiva. Es muy fácil «ver» setups que solo eran obvios después, o saltarse los feos. Sé estricto contigo.

## Forma 2: operar en papel hacia delante

Sigue tu plan en tiempo real con una cuenta demo o en papel, durante un número fijado de operaciones, digamos 30. Usa la lista completa y el diario.

**Sirve para:** comprobar si **realmente puedes seguir** el plan en tiempo real y si el setup todavía funciona en el mercado de hoy.

**Ojo con:** las operaciones en papel no se sienten como las reales. No hay miedo a perder, así que es más fácil seguir las reglas. Las ejecuciones también pueden verse mejores que en la realidad.

## Forma 3: ir pequeño con dinero real

Opera el plan con dinero real, pero con una **fracción** de tu riesgo normal, por ejemplo un 0,25 % en lugar del 1 %.

**Sirve para:** añadir emociones reales y costes reales (comisiones, diferencial, deslizamiento) sin mucho daño.

**Ojo con:** las apuestas pequeñas pueden volverte descuidado. Trata cada operación como si fuera de tamaño completo.

## ¿Cuántas operaciones son suficientes?

No hay un número mágico, pero **10 son muy pocas** y **30 es un mínimo sensato** antes de sacar siquiera conclusiones aproximadas. La expectativa (mira la lección de expectativa en Survive first) salta mucho en muestras pequeñas.

> **Ejemplo hipotético.** Un setup inventado que, a largo plazo, gana alrededor del 40 % a 2:1. En las primeras 10 operaciones podría ganar solo 2 (pareciendo terrible) o 6 (pareciendo brillante) por puro azar. Solo con muchas operaciones se asienta la imagen real.

## Subir por pasos

Un camino habitual: mirar atrás → 30 operaciones en papel → dinero real en tamaño pequeño durante 30 operaciones → tamaño normal. Sube un paso solo si **seguiste el plan** y los resultados son al menos razonables. Baja un paso si falla cualquiera de las dos cosas.

```viz
{
 "type": "flow",
 "title": "Subir por escalones",
 "arrows": true,
 "items": [
  {
   "title": "Mira atrás",
   "tone": "ink",
   "text": "Backtest manual en gráficos pasados.",
   "label": "1"
  },
  {
   "title": "30 operaciones en papel",
   "tone": "ink",
   "text": "En tiempo real, dinero ficticio.",
   "label": "2"
  },
  {
   "title": "Dinero real pequeño, 30 operaciones",
   "tone": "blue",
   "text": "Por ejemplo 0,25 % de riesgo en lugar del 1 %.",
   "label": "3"
  },
  {
   "title": "Tamaño normal",
   "tone": "gain",
   "text": "Solo si seguiste el plan.",
   "label": "4"
  }
 ],
 "caption": "Sube un escalón solo si seguiste el plan y los resultados son al menos razonables."
}
```

## Errores comunes

- Juzgar una regla con diez operaciones.
- Ir directo a un tamaño grande tras una buena prueba.
- Retocar la regla hasta que el pasado parezca perfecto.

## Profundiza

<details><summary>Tres pasos</summary><p>Mirar atrás (backtest manual), operar en papel hacia delante y luego operar muy pequeño. Cada paso detecta problemas distintos.</p></details>

## Compruébalo tú

<details><summary>1. ¿Cuál es la mayor trampa al probar en gráficos pasados?</summary><p>La retrospectiva. Ver setups que solo parecían obvios después, o saltarse los malos.</p></details>

<details><summary>2. ¿Por qué no basta el paper trading por sí solo?</summary><p>No hay miedo ni codicia reales, y las ejecuciones pueden verse mejores que en la realidad. Es más fácil seguir reglas con dinero ficticio.</p></details>

<details><summary>3. Tras 10 operaciones tu setup ha perdido dinero. ¿Es un mal setup?</summary><p>Aún no puedes saberlo. 10 operaciones son una muestra diminuta. Sigue probando antes de juzgar.</p></details>

<details><summary>4. Nombra las tres formas de probar antes de arriesgar dinero real.</summary><p>Mirar atrás, operar en papel hacia delante e ir pequeño con dinero real.</p></details>

<details><summary>5. ¿Por qué no fiarse de diez operaciones?</summary><p>La muestra es demasiado pequeña. El azar puede dominar fácilmente.</p></details>

## Pruébalo (sin dinero real)

Toma tu plan de la lección del plan de operaciones en una página. Encuentra 10 ejemplos pasados de tu setup en gráficos, siendo estricto con la retrospectiva. Registra cada uno en R. Es un comienzo, no un veredicto.

**Idea clave:** Prueba de forma barata antes de arriesgar dinero real: mira atrás, opera en papel y luego ve pequeño. Y no juzgues nada con 10 operaciones.
