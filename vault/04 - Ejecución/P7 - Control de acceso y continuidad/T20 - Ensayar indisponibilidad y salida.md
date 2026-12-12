---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Piloto
rol: Operaciones
depende:
- T10
- T12
- T15
- T18
---

# Ensayar indisponibilidad y salida

[[T00 - Ruta de trabajo|Ejecución]] / [[P7 - Control de acceso y continuidad|Control de acceso y continuidad]] / **T20** · Piloto

Ensayar una interrupción en un entorno de prueba antes de evaluar fondos reales. Registrar un resultado independiente para Personal y otro para Empresas.

**Responsable sugerido** · Operaciones

**Depende de** · [[T10 - Recuperar fondos al vencer|Recuperar fondos al vencer]] · [[T12 - Compartir y pausar políticas|Compartir y pausar políticas]] · [[T15 - Recuperar una respuesta incierta|Recuperar una respuesta incierta]] · [[T18 - Procesar reintegros y reversas|Procesar reintegros y reversas]]

## Procedimiento

1. Fijar una hora de corte por titular y moneda. Separar capital protegido, tránsito, saldo del programa, disponible en tarjeta, reservas, gastos y costos sin duplicar compras pendientes.
2. Simular una caída después de la recarga y antes de recibir su confirmación. Frenar nuevas órdenes afectadas, preservar el rescate y registrar el último comprobante verificable. El equipo ensaya la solicitud de bloqueo al emisor sin enviarla.
3. Con Cardo desconectado, reconstruir el remanente y ensayar su devolución al vencimiento mediante [[T10 - Recuperar fondos al vencer|T10]]. Por separado, contrastar el saldo del programa y la vía de devolución pactada. Registrar cualquier tramo sin verificar.
4. Restaurar el servicio, reconciliar una sola acreditación y dejar en revisión las operaciones pendientes de evidencia. Asignar responsable, plazo de actualización y criterio de reapertura.

## Criterios de aceptación

- [ ] El titular reconstruye su posición sin el panel y sin acceso al saldo del otro espacio.
- [ ] La recuperación excluye fondos ya enviados al programa. Cada diferencia tiene responsable y último comprobante.
- [ ] Reiniciar el servicio no duplica una recarga ni habilita nuevas órdenes de un caso abierto.

## Prueba de aceptación

Usar dos ensayos aislados. Tras liberar 20 de 60, Personal puede rescatar 40 al vencimiento. Tras liberar 300 de 5.000, Empresas puede rescatar 4.700 y no solo el cupo semanal restante de 700. La parte ya liberada se rastrea por separado. Repetir la confirmación al volver y comparar cantidad de órdenes y asientos.

## Evidencia a guardar

Entregar a T27 un registro por línea con versión, entorno, saldos por estado, referencia anonimizada del rescate y desvíos. Marcar explícitamente cualquier devolución simulada o no acreditada.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T27 - Revisar permisos y contratos|Revisar permisos y contratos]]
