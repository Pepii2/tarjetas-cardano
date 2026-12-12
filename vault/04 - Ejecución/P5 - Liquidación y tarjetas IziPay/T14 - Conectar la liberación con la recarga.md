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

Acreditar el neto de una liberación confirmada de 300.

**Responsable sugerido** · Integración

**Depende de** · [[T07 - Liberar 300 y proteger el remanente|Liberar 300 y proteger el remanente]] · [[T13 - Emitir una tarjeta en sandbox|Emitir una tarjeta en sandbox]]

## Procedimiento

Persistir la salida autorizada y una orden única. Marcar la conversión simulada. Usar saldo de prueba y guardar bruto, fee, neto, estado y topup_id. Comparar la tarjeta elegida con el destino interno aprobado.

## Criterios de aceptación

- [ ] La solicitud sin confirmar no dispara recarga.
- [ ] La acreditación registra el neto real informado por el sandbox y cualquier diferencia.

## Prueba de aceptación

Reprocesar la confirmación de la misma salida. Debe mantenerse una sola orden y una sola recarga. El valor 294 solo corresponde al ejemplo con comisión de 6.

## Evidencia a guardar

Cadena de referencias desde el out_ref hasta la acreditación.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T11 - Resolver pedidos simultáneos|Resolver pedidos simultáneos]] · [[T15 - Recuperar una respuesta incierta|Recuperar una respuesta incierta]] · [[T16 - Registrar compras y eventos|Registrar compras y eventos]] · [[T17 - Cerrar el libro de Marketing|Cerrar el libro de Marketing]] · [[T26 - Devolver el saldo de una tarjeta|Devolver el saldo de una tarjeta]]
