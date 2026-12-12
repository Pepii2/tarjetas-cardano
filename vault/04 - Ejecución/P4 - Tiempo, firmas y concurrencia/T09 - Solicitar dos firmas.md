---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo ampliada
rol: Contratos
depende:
- T04
- T06
---

# Solicitar dos firmas

[[T00 - Ruta de trabajo|Ejecución]] / [[P4 - Tiempo, firmas y concurrencia|Tiempo, firmas y concurrencia]] / **T09** · Demo ampliada

Extensión empresarial posterior a las 12 horas. Evitar que fraccionar un retiro eluda la segunda firma. Esta condición corresponde a Empresas.

**Responsable sugerido** · Contratos

**Depende de** · [[T04 - Separar empresas y permisos|Separar empresas y permisos]] · [[T06 - Distribuir la tesorería de prueba|Distribuir la tesorería de prueba]]

## Procedimiento

Crear un escenario aparte con tope 2.000 y umbral reforzado 1.000. El acumulado resultante determina el número de firmas. Exigir dos firmantes autorizados distintos sobre el mismo cuerpo al superar el umbral. Recalcular y volver a firmar si cambia entrada, ventana, monto o destino.

## Criterios de aceptación

- [ ] Tras liberar 600, otra solicitud de 400 alcanza exactamente el umbral y admite una firma. Otra de 600 desde la misma base exige dos.
- [ ] Repetir una clave no suma. El máximo absoluto de 1.000 de la demo sigue bloqueando un acumulado de 1.200 incluso con dos firmas.

## Prueba de aceptación

Evaluar las variantes de forma independiente. En el caso con tope 2.000, probar el segundo retiro de 600 con una firma, otra duplicada y dos distintas. Solo el último autoriza llegar a 1.200. Compartir la evidencia con T27 y T28 para Empresas.

## Evidencia a guardar

Identificador del cuerpo, importe acumulado, máximo, umbral y resultados sin credenciales.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T24 - Aprobar entregables por hitos|Aprobar entregables por hitos]]
