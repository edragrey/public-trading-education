---
title: "Impuestos en palabras sencillas"
module: going-further
order: 50
summary: Una guía general de por qué operar genera preguntas fiscales, qué registros conservar y algunos ejemplos de EE. UU. y España. No es asesoramiento fiscal.
date: 2026-11-22
needs: keeping-a-trading-journal
---

**Esto es educación general, no asesoramiento fiscal.** Las normas difieren según el país y cambian a menudo. Consulta a la agencia tributaria de tu país o a un asesor cualificado antes de fiarte de nada de esto.

## Por qué operar genera preguntas fiscales

En la mayoría de los países, **el beneficio de vender una inversión tributa**, y a veces las pérdidas pueden reducir el impuesto que debes. Los detalles varían:

- **Qué cuenta como hecho imponible:** normalmente vender, y en muchos sitios también cambiar una moneda por otra o gastar cripto.
- **Cuánto tiempo la mantuviste** puede cambiar el tipo (en algunos países las tenencias cortas tributan más que las largas).
- **En qué categoría de renta** entra (ganancias de inversión, renta ordinaria, renta de actividad empresarial).
- **Dónde debes declararlo**, incluidos los activos que tengas en el extranjero.

## Los registros son el verdadero trabajo

Nadie puede calcular ganancias sin registros. Guarda, de cada operación:

- fecha y hora
- qué compraste o vendiste
- precio en tu moneda local
- cantidad y comisiones
- qué plataforma o cartera

Exporta con regularidad tu historial de cada plataforma. Las plataformas cierran, cambian de formato o pierden datos antiguos. Guarda tú las copias. Sirve una hoja de cálculo, y también tu diario de trading.

## Ganancias, pérdidas y base de coste

Tu **base de coste** es lo que pagaste, incluidas las comisiones. Tu ganancia es lo que vendiste menos la base de coste.

> **Ejemplo hipotético.** Compras 10 monedas a 50 $ (500 $ más 5 $ de comisiones = 505 $ de base de coste) y vendes todas a 60 $ (600 $, menos 6 $ de comisiones = 594 $). Ganancia = 594 $ − 505 $ = **89 $**.

Si compraste a distintos precios en distintos momentos, importan las reglas sobre **qué monedas se consideran vendidas primero** (por ejemplo primera en entrar, primera en salir, FIFO, u otras). Difieren según el país.

```viz
{
 "type": "bars",
 "unit": "$",
 "animate": true,
 "title": "Coste, importe de venta y ganancia",
 "alt": "Barras del ejemplo hipotético: coste 505 $ (500 $ más 5 $ de comisiones), importe de venta 594 $ (600 $ menos 6 $ de comisiones), ganancia 89 $.",
 "rows": [
  {
   "label": "Coste: 500 $ + 5 $ de comisiones",
   "value": 505,
   "tone": "muted"
  },
  {
   "label": "Venta: 600 $ − 6 $ de comisiones",
   "value": 594,
   "tone": "blue"
  },
  {
   "label": "Ganancia: 594 $ − 505 $",
   "value": 89,
   "tone": "gain"
  }
 ],
 "caption": "Las comisiones cuentan en los dos lados. Si las olvidas, declaras 100 $ de ganancia en vez de 89 $.",
 "provenance": {
  "math": true,
  "note": "Números hipotéticos del ejemplo de arriba."
 }
}
```

## Algunos ejemplos (comprueba las normas vigentes)

**Estados Unidos.** El IRS trata la cripto como propiedad, y venderla o cambiarla puede generar una ganancia o pérdida de capital. En general, las ganancias de activos mantenidos un año o menos tributan distinto que las de los mantenidos más tiempo. En las acciones existe además la **regla de la venta simulada (wash sale)**: si vendes con pérdida y vuelves a comprar la misma acción en una ventana corta, puede que no puedas reclamar la pérdida de inmediato. Los brókeres envían formularios de tus ventas de acciones; en cripto, puede que tengas que llevar más control tú mismo.

**España.** Las ganancias por la venta de inversiones, incluida la cripto, se declaran por lo general en la declaración anual de la renta como ganancias patrimoniales, y las pérdidas a veces se compensan con ganancias dentro de unos límites. La cripto mantenida en plataformas fuera de España también puede activar **obligaciones de información adicionales** por encima de ciertos valores. Consulta las páginas de la Agencia Tributaria o a un asesor para conocer los umbrales, modelos y plazos vigentes.

**En otros países.** Muchos tienen sus propias versiones. Busca la guía de tu agencia tributaria sobre «criptomonedas» y «ganancias patrimoniales».

## Hábitos prácticos

1. **Guarda registros desde el primer día.**
2. **No gastes el dinero que deberás en impuestos.** Algunos traders apartan una parte de cada ganancia.
3. **Aprende qué cuenta como hecho imponible** antes de cambiar o gastar.
4. **Usa un programa fiscal fiable o un asesor** si operas a menudo.
5. **Nunca ocultes ingresos.** El coste de equivocarte es mayor que el impuesto.

## Errores comunes

- Pensar que una ganancia no realizada no se controla, y que una retirada a un banco es el único evento.
- Perder el historial del exchange tras el cierre de una plataforma.
- Ignorar las operaciones pequeñas. También cuentan.
- Esperar a la semana del plazo.

## Profundiza

<details><summary>Los impuestos y los costes pertenecen a tu sistema</summary><p>Los impuestos son un coste como las comisiones. Al hacer un backtest o un diario, piensa en los resultados tras costes y, si puedes, tras impuestos. Puede cambiar qué estilo te conviene, ya que operar con frecuencia puede crear más hechos imponibles y papeleo.</p></details>

## Compruébalo tú

<details><summary>1. Nombra tres cosas que registrar de cada operación.</summary><p>Por ejemplo: fecha, activo y cantidad, precio, comisiones, plataforma.</p></details>

<details><summary>2. Compras a 100 $ más 2 $ de comisión, vendes a 130 $ menos 2 $ de comisión. ¿Cuál es la ganancia?</summary><p>Base de coste 102 $, ingresos 128 $, ganancia 26 $.</p></details>

<details><summary>3. ¿Por qué exportar tu historial con regularidad?</summary><p>Las plataformas pueden cerrar o perder datos antiguos.</p></details>

<details><summary>4. ¿Cambiar una moneda por otra está siempre libre de impuestos?</summary><p>No. En muchos países cuenta como una venta.</p></details>

<details><summary>5. ¿A quién debes preguntar las normas exactas?</summary><p>A la agencia tributaria de tu país o a un asesor cualificado.</p></details>

## Pruébalo (sin dinero real)

Crea una hoja de cálculo sencilla con las columnas de registro de arriba e introduce tus últimas cinco operaciones. Anota todo lo que no pudiste rellenar y dónde lo encontrarías.

**Idea clave:** Los impuestos dependen de tu país, y buenos registros facilitan cada respuesta. Guárdalos desde el primer día y comprueba las normas vigentes.
