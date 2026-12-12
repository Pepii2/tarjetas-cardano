---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Expansión
rol: Integración
depende:
- T01
- T08
- T12
- T23
---

# Limitar la exposición de un agente

[[T00 - Ruta de trabajo|Ejecución]] / [[P9 - Extensiones por hitos y agentes|Extensiones por hitos y agentes]] / **T25** · Expansión

Dar al agente capacidad de solicitar fondos sin acceso a credenciales de pago.

**Responsable sugerido** · Integración

**Depende de** · [[T01 - Validar el programa de IziPay|Validar el programa de IziPay]] · [[T08 - Aplicar el cupo semanal|Aplicar el cupo semanal]] · [[T12 - Compartir y pausar políticas|Compartir y pausar políticas]] · [[T23 - Validar un cierre con el cliente|Validar un cierre con el cliente]]

## Procedimiento

Usar un agente simulado, una partida aislada y permisos revocables. Comparar cupo diario de liberación y saldo ya disponible. Incluir importes en tránsito y reservas sin contarlos dos veces.

## Criterios de aceptación

- [ ] Con saldo 40 y exposición máxima 50, se permite como máximo una recarga adicional de 10 antes de ajustes por comisiones.
- [ ] Una solicitud revocada o repetida no produce otra orden.

## Prueba de aceptación

Probar saldo 40 más 10 en tránsito. La siguiente solicitud debe dejar exposición en 50 y no emitir orden adicional. Registrar por separado el límite de consumo del emisor.

## Evidencia a guardar

Resultados por caso y confirmación del proveedor antes de una prueba real.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T00 - Ruta de trabajo|Revisar la siguiente prioridad]]
