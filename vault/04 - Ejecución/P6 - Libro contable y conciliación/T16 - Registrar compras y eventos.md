---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Backend
depende:
- T14
---

# Registrar compras y eventos

[[T00 - Ruta de trabajo|Ejecución]] / [[P6 - Libro contable y conciliación|Libro contable y conciliación]] / **T16** · Demo

Mostrar una compra de prueba aun si sus notificaciones se repiten.

**Responsable sugerido** · Backend

**Depende de** · [[T14 - Conectar la liberación con la recarga|Conectar la liberación con la recarga]]

## Procedimiento

Validar la firma sobre bytes originales antes de procesar. Registrar el evento mínimo permitido y responder tras persistir. Distinguir ID de entrega e ID de transacción. Mantener compras pendientes separadas de las liquidadas.

## Criterios de aceptación

- [ ] Una entrega repetida actualiza la misma compra una sola vez.
- [ ] Un evento de firma inválida no cambia el libro ni la compra.

## Prueba de aceptación

Tras la recarga simular una compra de 30 con POST /sandbox/transaction. Repetir el evento y ensayar por separado una secuencia final seguida de pendiente. Debe persistir un gasto final de 30.

## Evidencia a guardar

Referencia de compra y transiciones anonimizadas.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T17 - Cerrar el libro de Marketing|Cerrar el libro de Marketing]]
