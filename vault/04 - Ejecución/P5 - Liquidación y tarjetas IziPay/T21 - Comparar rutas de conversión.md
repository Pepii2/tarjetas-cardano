---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Piloto
rol: Finanzas
depende:
- T01
- T03
---

# Comparar rutas de conversión

[[T00 - Ruta de trabajo|Ejecución]] / [[P5 - Liquidación y tarjetas IziPay|Liquidación y tarjetas IziPay]] / **T21** · Piloto

Elegir una ruta sostenible para acreditar el mismo neto en dos escenarios.

**Responsable sugerido** · Finanzas

**Depende de** · [[T01 - Validar el programa de IziPay|Validar el programa de IziPay]] · [[T03 - Calcular el margen real|Calcular el margen real]]

## Procedimiento

Incluir [[H9 - Cotizaciones con Minswap y NEAR Intents|Minswap y NEAR Intents]] como primera candidata junto a xReserve más conversión y la oferta directa. Revalidar catálogo de activos, aceptación de pagos de terceros, precio ejecutable de ambos tramos y recuperación si ya se convirtió a ADA. Las consultas históricas de 300 y 20 son controles previos. Esta tarea sigue pendiente hasta documentar el recorrido al mismo neto.

1. Usar costos y límites de T01 y T03. Comparar la vía habitual del cliente con una vía desde USDCx a través de un tercero habilitado que entregue un activo aceptado por el programa. Toda ruta debe financiarla su titular. Presuponer USD 0 de anticipos de Cardo.
2. Para Empresas comparar una recarga de 1.000 netos con dos de 500 netos. En Personal calcular el neto alcanzable con 20 brutos y el costo total para cubrir la renovación. Distinguir emisión, conversión, red, carga, cargos por compra, impuestos y deudas anteriores cuando correspondan.
3. Identificar por tramo contraparte, activo, red, demora, redondeo, vigencia, cobertura de desvíos y devolución. Tomar el vencimiento más temprano de la cotización y la autorización. Un lote exige atribución por titular, desglose de costos y demora máxima.
4. Actualizar el resultado económico de [[N4 - Ingresos y economía por cliente|N4]] con los costos que finalmente asuma Cardo. Conservar como hipótesis los cargos sin evidencia.

## Criterios de aceptación

- [ ] Se compara el mismo importe neto empresarial en condiciones equivalentes. La cotización personal muestra cualquier faltante ante la renovación.
- [ ] La ruta indica quién asume un desvío y cómo recuperar una entrega fallida. Sin evidencia de precio o plazo, no se ofrece una garantía.
- [ ] Antes de una liberación, una oferta vencida exige recotizar y repetir aprobaciones. Después de liberar, una incidencia mantiene la orden en revisión hasta encontrar acreditación o restitución.

## Prueba de aceptación

Comprobar el ejemplo del [[Cardo - Plan financiero|plan financiero]] con tasa ficticia de 1 % y 1 fijo por recarga. Una carga exige 1.011,12 y dos exigen 1.012,14 en total. Con la misma tasa de control, 20 brutos dejan 18,80 netos antes de cargos adicionales. Este ensayo de tarifas es independiente del simulador de P6. Retirar la cotización de un tramo o exigir un adelanto de Cardo y verificar que la ruta queda pendiente o descartada.

## Evidencia a guardar

Pasar a T28 una comparación fechada por modalidad, cotizaciones vigentes, tiempo de disponibilidad, neto, exposición, margen actualizado y recomendación de ruta o bloqueo. La ficha no autoriza conversiones ni movimientos reales.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T28 - Decidir si se opera con fondos|Decidir si se opera con fondos]]
