---
title: "Volumen y liquidez: ¿hay alguien operando de verdad esto?"
module: how-markets-work
order: 80
summary: Cuánto se opera realmente detrás de un precio, por qué los mercados finos son peligrosos para los principiantes y dos comprobaciones rápidas antes de operar nada.
date: 2026-11-21
needs: what-a-price-is
---

Un precio en un gráfico se ve igual tanto si cambiaron de manos millones de dólares como si apenas cambió nada. Esta lección muestra cómo notar la diferencia y por qué importa mucho para tu riesgo.

## Primero, dos palabras

El **volumen** es cuánto se negoció en un período: cuántas monedas o acciones cambiaron de manos, o su valor total. La mayoría de los gráficos lo muestran como barras en la parte inferior.

La **liquidez** es con qué facilidad puedes comprar o vender sin mover mucho el precio. Muchas órdenes esperando en el libro, cerca del precio actual, significa alta liquidez.

## Por qué importan

> **Ejemplo hipotético.** Dos monedas inventadas, ambas a 1 $.

| | Moneda A | Moneda B |
| --- | --- | --- |
| Negociado en las últimas 24 horas | 500 millones de $ | 40.000 $ |
| Diferencial | 0,01 % | 3 % |
| Vender 2.000 $ de inmediato | Apenas mueve el precio | Podría empujarlo a la baja un 5 % o más |

Ambos gráficos muestran «1 $». Pero en la moneda B, solo entrar y salir podría costarte varios puntos porcentuales, antes de que el precio se haya movido. Y tu stop podría ejecutarse muy por debajo de donde lo fijaste, porque no hay nadie esperando para comprar.

```viz
{
 "type": "bars",
 "unit": "$",
 "dec": 2,
 "title": "Vender 2000 $ de golpe: lo que puede costar",
 "alt": "Gráfico de barras: en la moneda A el diferencial cuesta unos 0,20 $ sobre 2000 $. En la moneda B el diferencial y el impacto en el precio pueden costar 100 $ o más.",
 "rows": [
  {
   "label": "Moneda A: 500 millones $ al día, diferencial 0,01 %",
   "value": -0.2
  },
  {
   "label": "Moneda B: 40.000 $ al día, diferencial 3 %",
   "value": -100,
   "text": "−100 $ o más"
  }
 ],
 "caption": "Los dos gráficos dicen 1 $. Solo uno te deja salir cerca de ese precio.",
 "provenance": {
  "constructed": true
 }
}
```

## Qué hacen los mercados finos a tu plan

Los mercados finos causan tres problemas (Sobrevive primero estudia los costes en detalle):

- El **diferencial** es más amplio, así que cada operación empieza con una pérdida mayor.
- El **deslizamiento** es mayor, así que los stops se ejecutan a peores precios.
- Los **movimientos bruscos** son más fáciles, porque una sola orden grande puede empujar el precio muy lejos.

Todo esto hace menos fiable tu pérdida planificada. Un riesgo del 1 % sobre el papel puede convertirse en un 2 % o un 3 % en la realidad.

## Volumen y movimientos de precio

El volumen también da contexto a un movimiento:

- Un movimiento de precio con **volumen alto** significa que participó mucha gente.
- Un movimiento con **volumen muy bajo** significa que lo provocaron unas pocas operaciones. Puede decir poco sobre lo que piensa la mayoría de los participantes.

Esto describe lo que pasó. No te dice lo que pasará después.

## Cuidado con el volumen declarado

Se ha encontrado que algunos exchanges y tokens más pequeños inflan su volumen con operaciones falsas (a veces llamado wash trading). Si un token diminuto muestra un volumen enorme solo en un exchange poco conocido, sé escéptico. Un volumen repartido en varios mercados conocidos resulta más creíble.

## Dos comprobaciones rápidas antes de cualquier operación

1. **¿Cuál es el diferencial?** Mira el libro de órdenes. Si es más que una fracción de un punto porcentual, piénsalo dos veces.
2. **¿Podrías salir?** Mira cuánto espera en el lado del bid cerca del precio. Si tu posición es una gran parte de eso, te costará vender sin mover el precio.

**Míralo en acción.** Qué pasa cuando desaparece la liquidez: [Lee el caso de marzo de 2020](/course/going-further/case-study-march-2020/).

## Errores comunes

- Fiarte de un gráfico de una moneda con casi nada de volumen.
- Juzgar un mercado por cifras de volumen que no has comprobado.
- Ignorar el diferencial al comparar dos mercados.

## Profundiza

<details><summary>El volumen declarado puede estar inflado</summary><p>Algunos mercados han declarado un volumen de negociación muy superior al que respalda la actividad real, por ejemplo mediante wash trading. Prefiere mercados conocidos, compara varias fuentes y trata las cifras raras como no verificadas.</p></details>

## Compruébalo tú

<details><summary>1. Dos monedas tienen el mismo precio. Una negocia 1.000 millones de $ al día, la otra 50.000 $. ¿Cuál es más arriesgada de operar y por qué?</summary><p>La de 50.000 $. Diferenciales más amplios, más deslizamiento, y tu stop puede ejecutarse lejos de donde lo fijaste.</p></details>

<details><summary>2. Un precio salta un 20 % con volumen muy bajo. ¿Qué te dice eso?</summary><p>Solo unas pocas operaciones lo movieron. Puede que no refleje lo que piensa la mayoría de los participantes, y puede revertirse con la misma facilidad.</p></details>

<details><summary>3. ¿Por qué podrías desconfiar de un volumen enorme en un token diminuto?</summary><p>Algunos mercados inflan el volumen con operaciones falsas. Comprueba si el volumen está repartido en varios exchanges conocidos.</p></details>

<details><summary>4. ¿Qué te dice un diferencial amplio sobre la liquidez?</summary><p>Hay pocos compradores y vendedores cerca del precio, así que es menos líquido y cuesta más operarlo.</p></details>

<details><summary>5. Nombra dos comprobaciones rápidas antes de cualquier operación.</summary><p>Comprobar el volumen reciente y comprobar el diferencial actual.</p></details>

## Pruébalo (sin dinero real)

Elige dos monedas o acciones: una muy conocida y otra pequeña. De cada una, busca el volumen de 24 horas y el diferencial en el libro de órdenes. Anótalos lado a lado.

**Idea clave:** Un precio solo es tan fiable como la negociación que hay detrás. Comprueba el volumen y el diferencial antes de fiarte de un gráfico.
