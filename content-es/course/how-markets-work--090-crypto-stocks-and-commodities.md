---
title: "Cripto, acciones y materias primas: qué cambia"
module: how-markets-work
order: 90
summary: Tres tipos de mercado lado a lado: cuándo están abiertos, qué posees realmente, quién los vigila y qué significa eso para tu riesgo.
date: 2026-11-21
needs: what-a-market-is
---

Casi todo este curso sirve para cualquier mercado. Pero las criptomonedas, las acciones y las materias primas tienen cada una sus propias costumbres, y conocerlas ayuda a planificar. Esta lección las pone lado a lado.

## Qué estás comprando realmente

Las **acciones** son pequeños trozos de una empresa. Si a la empresa le va bien con el tiempo, sus acciones tienden a valer más. Algunas reparten una parte de sus beneficios entre los accionistas, lo que se llama dividendos.

Las **materias primas** son materiales en bruto como el oro, el petróleo, el trigo o el cobre. La mayoría de la gente las opera con **futuros** (contratos para comprar o vender a un precio fijado en una fecha futura) o con fondos que siguen su precio, en lugar de poseer barriles de petróleo.

Las **criptomonedas** y los tokens son activos digitales que viven en una cadena de bloques. Lo que da valor a una moneda concreta varía mucho de un proyecto a otro, y en muchos tokens no hay detrás ninguna empresa, beneficio ni cosa física.

## Horarios de apertura

| Mercado | Cuándo se opera |
| --- | --- |
| Cripto | 24 horas al día, 7 días a la semana, también en festivos |
| Acciones de EE. UU. (sesión principal) | De 9:30 a 16:00, hora de Nueva York, de lunes a viernes |
| Acciones españolas (sesión principal) | De 9:00 a 17:30, hora de Madrid, de lunes a viernes |
| Futuros de materias primas | Casi las 24 horas en días laborables para muchos contratos, con breves pausas diarias |

Algunos brókeres ofrecen horas extra antes y después de la sesión principal, normalmente con menos negociación y diferenciales más amplios.

```viz
{
 "type": "flow",
 "title": "Cuándo abre cada mercado",
 "arrows": false,
 "items": [
  {
   "title": "24 horas, 7 días",
   "tone": "blue",
   "text": "Incluidas noches, fines de semana y festivos.",
   "label": "Cripto"
  },
  {
   "title": "De 9:30 a 16:00, de lunes a viernes",
   "tone": "ink",
   "text": "Hora de Nueva York, sesión principal.",
   "label": "Acciones de EE. UU."
  },
  {
   "title": "De 9:00 a 17:30, de lunes a viernes",
   "tone": "ink",
   "text": "Hora de Madrid, sesión principal.",
   "label": "Acciones españolas"
  },
  {
   "title": "Casi todo el día",
   "tone": "ink",
   "text": "Días laborables, con pausas diarias cortas.",
   "label": "Futuros de materias primas"
  }
 ],
 "caption": "Los mercados que cierran pueden abrir con hueco. Los que nunca cierran pueden moverse mientras duermes."
}
```

## Por qué el horario importa para tu riesgo

**Los mercados que cierran pueden dar gaps.** Si llega una mala noticia por la noche o en fin de semana, una acción puede abrir muy por debajo de donde cerró. Tu stop no puede ejecutarse entre medias, así que se ejecuta al precio de apertura, que puede ser mucho peor.

**Los mercados que nunca cierran nunca descansan.** Las criptomonedas pueden moverse con fuerza a las 3 de la madrugada de un domingo mientras duermes. Los stops importan aún más, y también no mantener posiciones cuyo movimiento nocturno no puedas permitirte.

## Cuánto oscilan

En términos generales, y con muchas excepciones:

- Las **acciones de grandes empresas** y los **índices amplios** como el S&P 500 tienden a moverse menos de un día a otro.
- Las **materias primas** pueden oscilar mucho en torno a noticias de oferta (clima, guerras, decisiones de producción).
- Las **criptomonedas**, sobre todo las más pequeñas, suelen moverse mucho más. Los movimientos diarios de dos dígitos no son raros en tokens pequeños.

Oscilaciones mayores significan stops más amplios, lo que significa **posiciones más pequeñas** para el mismo riesgo (la lección de tamaño de posición de Sobrevive primero muestra cómo).

## Quién los vigila

Los mercados de acciones están muy regulados, por ejemplo por la SEC en EE. UU. y por la CNMV en España. Las empresas deben publicar informes periódicos. Los mercados de futuros de materias primas también están regulados.

Las normas de las criptomonedas son más recientes y varían según el país. La UE ha introducido un marco llamado MiCA para los proveedores de servicios cripto, pero las protecciones siguen siendo en general más débiles que en las acciones. Es una razón más para leer con atención la lección de mantenerte a salvo de Sobrevive primero.

## Errores comunes

- Suponer que todos los mercados operan en el mismo horario.
- Mantener una posición en acciones durante noticias que llegan después del cierre.
- Usar el mismo tamaño en una moneda volátil que en un fondo indexado tranquilo.

## Profundiza

<details><summary>Gaps</summary><p>Como las acciones cierran, el precio puede abrir lejos del cierre anterior. Un stop no puede protegerte de un gap: se activa al siguiente precio disponible, que puede ser mucho peor.</p></details>

## Compruébalo tú

<details><summary>1. ¿Por qué una acción puede dar un «gap» saltándose tu stop?</summary><p>Porque el mercado cierra. Una noticia nocturna o de fin de semana puede hacer que abra lejos del último precio, y tu stop se ejecuta al precio de apertura.</p></details>

<details><summary>2. ¿Cómo opera la mayoría de la gente el petróleo o el oro?</summary><p>Mediante contratos de futuros o fondos que siguen el precio, no poseyendo la materia prima física.</p></details>

<details><summary>3. Los tokens cripto pequeños tienden a oscilar mucho. ¿Qué debería significar eso para tu tamaño de posición?</summary><p>Más pequeño. Se necesitan stops más amplios, así que para el mismo riesgo por operación la posición tiene que ser menor.</p></details>

<details><summary>4. ¿Cuál de cripto, acciones y materias primas suele operar las 24 horas?</summary><p>Las criptomonedas operan 24 horas al día, todos los días.</p></details>

<details><summary>5. ¿Por qué debería diferir el tamaño de posición entre un mercado tranquilo y uno muy volátil?</summary><p>La misma distancia al stop, en porcentaje, se alcanza con mucha más facilidad en un mercado volátil, así que el tamaño debe reducirse.</p></details>

## Pruébalo (sin dinero real)

Elige un mercado de cada tipo, por ejemplo un gran índice bursátil, oro y una moneda conocida. De cada uno, mira el gráfico diario del último mes y anota el mayor movimiento en un solo día. ¿Cuál oscila más?

**Idea clave:** Los distintos mercados tienen horarios, dueños y oscilaciones distintos. Sabe en cuál estás y ajusta tu riesgo en consecuencia.
