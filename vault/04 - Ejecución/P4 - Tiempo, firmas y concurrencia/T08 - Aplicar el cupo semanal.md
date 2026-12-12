---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Contratos
depende:
- T07
---

# Aplicar el cupo semanal

[[T00 - Ruta de trabajo|Ejecución]] / [[P4 - Tiempo, firmas y concurrencia|Tiempo, firmas y concurrencia]] / **T08** · Demo

Impedir que se liberen más de 1.000 en la misma semana.

**Responsable sugerido** · Contratos

**Depende de** · [[T07 - Liberar 300 y proteger el remanente|Liberar 300 y proteger el remanente]]

## Procedimiento

Usar un intervalo contenido en la semana UTC. Derivar el nuevo acumulado desde la salida anterior. Especificar que el servicio programado prepara el retiro y que la red verifica su validez.

## Criterios de aceptación

- [ ] Con 300 usados, 700 se aceptan y 701 se rechazan en estados iniciales idénticos.
- [ ] Una ventana que atraviesa el cambio de semana se rechaza.

## Prueba de aceptación

Probar 900 adicionales contra la sucesora de 4.700 desde el evaluador externo. Debe fallar. Repetir en la semana siguiente con intervalo válido y verificar que quedan 100 de cupo.

## Evidencia a guardar

Matriz de bordes con tiempos UTC y resultado de cada validación.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T11 - Resolver pedidos simultáneos|Resolver pedidos simultáneos]] · [[T12 - Compartir y pausar políticas|Compartir y pausar políticas]] · [[T19 - Mostrar el panel de Finanzas|Mostrar el panel de Finanzas]] · [[T25 - Limitar la exposición de un agente|Limitar la exposición de un agente]]
