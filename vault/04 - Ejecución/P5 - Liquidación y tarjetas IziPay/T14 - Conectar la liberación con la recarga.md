---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Integración
depende:
- T07
- T13
---

# Conectar la liberación con la recarga

[[T00 - Ruta de trabajo|Ejecución]] / [[P5 - Liquidación y tarjetas IziPay|Liquidación y tarjetas IziPay]] / **T14** · Demo

Acreditar una sola vez los importes de 20 para Personal y 300 para Empresas. El circuito de conversión es simulado en las dos líneas.

**Responsable sugerido** · Integración

**Depende de** · [[T07 - Liberar 300 y proteger el remanente|Liberar 300 y proteger el remanente]] · [[T13 - Emitir una tarjeta en sandbox|Emitir una tarjeta en sandbox]]

## Procedimiento

B inicia la integración con los datos de [[P2 - Aplicación y contratos de datos|P2]]. Cuando T07 y T13 estén disponibles, cotejar origen, destinatario, importe y tarjeta antes de registrar la orden de P5. Persistir la clave única por red, hash e índice de la salida de pago. Guardar el vínculo de tarjeta inmutable, el cuerpo y la evidencia antes de enviar. Una referencia sintética solo habilita el ensayo local del presupuesto.

**Cuando se prueba la tarjeta sin Preprod**, el titular confirma de forma explícita una carga independiente con saldo ficticio en IziPay Sandbox. Solo habilitarla con tarjeta emitida, espacio y monto válidos. Identificar la orden por entorno, espacio e intención única. Registrar el vínculo con el ejemplo, sin presentar una referencia local como salida de red ni deducir que hubo conversión. Si después se incorpora evidencia de red del mismo ensayo, anexarla a la intención y conservar una sola carga. Una evaluación o una referencia local por sí sola jamás envía una orden.

Ante `TOPUP_PENDING_REVIEW`, bloquear nuevas cargas en esa tarjeta y conservar la misma orden hasta la confirmación del proveedor. La [documentación de IziPay](https://izipay.me/api-docs/) contempla una revisión de hasta 24 horas, más que el tiempo del hackatón. Si sucede, mostrar el pendiente y recurrir a una reproducción verificada si existe.

## Criterios de aceptación

- [ ] Con datos simulados, Personal registra bruto 20, costo 1 y neto 19. Empresas registra bruto 300, costo 6 y neto 294. En sandbox prevalecen los importes observados.
- [ ] Solicitudes sin confirmar, controles del evaluador y cruces de tarjeta no producen órdenes. Una salida repetida con la misma intención recupera su orden original.

## Prueba de aceptación

Reprocesar ambas confirmaciones incluso después de reiniciar. Verificar una recarga por salida y dos órdenes totales. Cambiar `cardRef` sobre la misma salida debe dar conflicto. Cuando falte evidencia, mantener en revisión sin otro envío.

## Evidencia a guardar

Entregar a T16 y T17 las referencias de P2, `topupId`, bruto, cargos, neto, modo de prueba y saldo observado de cada perfil. Separar el cargo de emisión.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T11 - Resolver pedidos simultáneos|Resolver pedidos simultáneos]] · [[T15 - Recuperar una respuesta incierta|Recuperar una respuesta incierta]] · [[T16 - Registrar compras y eventos|Registrar compras y eventos]] · [[T17 - Cerrar el libro de Marketing|Cerrar el libro de Marketing]] · [[T26 - Devolver el saldo de una tarjeta|Devolver el saldo de una tarjeta]]
