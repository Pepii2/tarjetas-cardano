---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Piloto
rol: Contratos
depende:
- T08
- T10
---

# Compartir y pausar políticas

[[T00 - Ruta de trabajo|Ejecución]] / [[P4 - Tiempo, firmas y concurrencia|Tiempo, firmas y concurrencia]] / **T12** · Piloto

Detener nuevas liberaciones de dos partidas sin bloquear el rescate acordado.

**Responsable sugerido** · Contratos

**Depende de** · [[T08 - Aplicar el cupo semanal|Aplicar el cupo semanal]] · [[T10 - Recuperar fondos al vencer|Recuperar fondos al vencer]]

## Procedimiento

Proteger la salida de configuración con una identidad verificable y gobernanza de cambios. Referenciarla desde ambas partidas. Invalidar transacciones preparadas que dependían de una versión consumida.

## Criterios de aceptación

- [ ] Ambas partidas respetan la pausa y rechazan una configuración sustituta.
- [ ] La vía de salida vencida conserva las garantías acordadas.

## Prueba de aceptación

Cambiar a pausa después de preparar una solicitud. Intentar confirmar con la política vieja y con una copia sin identidad válida. Ambas deben fallar.

## Evidencia a guardar

Versiones de política, firmantes requeridos y resultados de pausa y rescate.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T20 - Ensayar indisponibilidad y salida|Ensayar indisponibilidad y salida]] · [[T25 - Limitar la exposición de un agente|Limitar la exposición de un agente]] · [[T27 - Revisar permisos y contratos|Revisar permisos y contratos]]
