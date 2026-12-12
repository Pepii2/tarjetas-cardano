---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Piloto
rol: Backend
depende:
- T08
- T14
---

# Resolver pedidos simultáneos

[[T00 - Ruta de trabajo|Ejecución]] / [[P4 - Tiempo, firmas y concurrencia|Tiempo, firmas y concurrencia]] / **T11** · Piloto

Evitar que dos solicitudes contra la misma salida generen dos recargas incompatibles.

**Responsable sugerido** · Backend

**Depende de** · [[T08 - Aplicar el cupo semanal|Aplicar el cupo semanal]] · [[T14 - Conectar la liberación con la recarga|Conectar la liberación con la recarga]]

## Procedimiento

Crear dos solicitudes de 600 con el mismo out_ref, cupo 1.000 y acumulado cero. Al confirmar una, marcar la otra obsoleta. Releer estado y exigir nuevas firmas para cualquier reconstrucción.

## Criterios de aceptación

- [ ] Solo una operación se confirma y genera trabajo de liquidación.
- [ ] El nuevo límite disponible de 400 impide volver a enviar la segunda.

## Prueba de aceptación

Ejecutar ambas solicitudes desde dos sesiones sincronizadas. Verificar una sola orden, sin doble cargo, y un mensaje de saldo actualizado en la sesión que perdió.

## Evidencia a guardar

Cronología con ambas referencias y una acreditación.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T27 - Revisar permisos y contratos|Revisar permisos y contratos]]
