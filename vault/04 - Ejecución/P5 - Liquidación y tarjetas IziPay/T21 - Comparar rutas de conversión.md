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

Solicitar cotización por lote y por reserva prefinanciada. Incluir tiempos de confirmación, quema, intercambio, envío y acreditación. Calcular exposición máxima con una reposición demorada y responsable de cada transferencia.

## Criterios de aceptación

- [ ] Cada tramo tiene contraparte, activo, red, cargo y salida alternativa.
- [ ] El análisis incluye qué ocurre si la cotización vence a mitad del recorrido.

## Prueba de aceptación

Reconstruir desde el neto objetivo de 1.000 hasta el bruto requerido. Si falta un precio, mostrar el tramo pendiente y abstenerse de cotizarlo como garantizado.

## Evidencia a guardar

Comparativa fechada con costo efectivo, vigencia y liquidez requerida.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T28 - Decidir si se opera con fondos|Decidir si se opera con fondos]]
