---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Piloto
rol: Dirección
depende:
- T21
- T23
- T27
---

# Decidir si se opera con fondos

[[T00 - Ruta de trabajo|Ejecución]] / [[P7 - Control de acceso y continuidad|Control de acceso y continuidad]] / **T28** · Piloto

Tomar una decisión explícita sobre un piloto acotado por país, cliente y capital.

**Responsable sugerido** · Dirección

**Depende de** · [[T21 - Comparar rutas de conversión|Comparar rutas de conversión]] · [[T23 - Validar un cierre con el cliente|Validar un cierre con el cliente]] · [[T27 - Revisar permisos y contratos|Revisar permisos y contratos]]

## Procedimiento

Reunir contrato B2B, revisión profesional local del flujo de fondos, límites de pérdida, responsable de incidentes, ruta cotizada y reporte independiente. Nombrar responsables y definir cómo detener nuevas cargas.

## Criterios de aceptación

- [ ] El acta enumera condiciones cumplidas y pendientes con fecha y dueño.
- [ ] Hay criterio de suspensión ante falta de liquidez o diferencias sin explicar.

## Prueba de aceptación

Simular una recarga sin confirmación del emisor y una ruta de salida indisponible. Verificar que el equipo sabe suspender, registrar y comunicar la incidencia antes de decidir.

## Evidencia a guardar

Acta de aprobación acotada o continuidad en sandbox. La ficha no autoriza movimientos de dinero.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T00 - Ruta de trabajo|Revisar la siguiente prioridad]]
