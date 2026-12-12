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

Demostrar que una agencia con saldo de 4.700 y cupo semanal restante de 700 no puede liberar otros 900.

**Responsable sugerido** · Contratos

**Depende de** · [[T07 - Liberar 300 y proteger el remanente|Liberar 300 y proteger el remanente]]

## Procedimiento

A utiliza la sucesora empresarial de T07, real o reconstruida para Aiken local. Preparar los controles de P3 con la misma entrada, ventana, destino y firmante. Ajustar pago, remanente y acumulado en cada variante. Evaluar fuera de la interfaz sin enviar las operaciones.

## Criterios de aceptación

- [ ] La variante 700 pasa. Las de 701 y 900 superan el tope por 1 y 200 respectivamente, con saldo suficiente.
- [ ] El panel conserva 4.700 y 700 de cupo, sin segunda recarga ni cambio en Personal. Una ventana que cruza el cierre se rechaza en una prueba independiente.

## Prueba de aceptación

Ejecutar `aiken check` en el proyecto del validador y revisar las tres expectativas junto al contexto utilizado. Si fallan todas, identificar la condición común antes de atribuir el rechazo al cupo. Una simulación sin validador deja la prueba pendiente.

## Evidencia a guardar

Resultados de 700, 701 y 900 sobre el mismo estado identificado, referencia temporal UTC, modo de prueba y contador de recargas sin cambios.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T11 - Resolver pedidos simultáneos|Resolver pedidos simultáneos]] · [[T12 - Compartir y pausar políticas|Compartir y pausar políticas]] · [[T19 - Mostrar el panel de Finanzas|Mostrar el panel de Finanzas]] · [[T25 - Limitar la exposición de un agente|Limitar la exposición de un agente]]
