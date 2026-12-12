---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Piloto
rol: Finanzas
depende:
- T17
---

# Procesar reintegros y reversas

[[T00 - Ruta de trabajo|Ejecución]] / [[P6 - Libro contable y conciliación|Libro contable y conciliación]] / **T18** · Piloto

Distinguir una reserva anulada de una devolución posterior al gasto.

**Responsable sugerido** · Finanzas

**Depende de** · [[T17 - Cerrar el libro de Marketing|Cerrar el libro de Marketing]]

## Procedimiento

Preparar una compra pendiente que se revierte y otra liquidada de 30 con devolución de 10. Enlazar la devolución al movimiento de origen cuando exista referencia suficiente. Mantener casos ambiguos en revisión.

## Criterios de aceptación

- [ ] Una reversión de pendiente restituye la reserva sin registrar ingreso.
- [ ] El reintegro reduce el gasto neto a 20 y deja el historial anterior intacto.

## Prueba de aceptación

Repetir dos veces el evento de devolución. En el ejemplo de [[P6 - Libro contable y conciliación|Libro contable y conciliación]] quedan 274 en la tarjeta y un único asiento por 10.

## Evidencia a guardar

Secuencia de eventos y libro antes y después de compensar.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T20 - Ensayar indisponibilidad y salida|Ensayar indisponibilidad y salida]] · [[T26 - Devolver el saldo de una tarjeta|Devolver el saldo de una tarjeta]]
