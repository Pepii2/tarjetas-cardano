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

Exigir dos aprobadores distintos para liberar más de 500 en Desarrollo.

**Responsable sugerido** · Contratos

**Depende de** · [[T04 - Separar empresas y permisos|Separar empresas y permisos]] · [[T06 - Distribuir la tesorería de prueba|Distribuir la tesorería de prueba]]

## Procedimiento

Construir un cuerpo estable por 1.500 y presentarlo a ambos firmantes. Verificar pertenencia y firmas distintas. Invalidar la ronda al cambiar monto, destino, entrada o ventana.

## Criterios de aceptación

- [ ] Una firma alcanza para 500. Para 501 hacen falta dos.
- [ ] Repetir la misma firma no suma y una firma vieja no habilita el nuevo cuerpo.

## Prueba de aceptación

Intentar liberar 1.500 con un firmante y después con ambos sobre el mismo cuerpo. Solo el segundo intento deja una sucesora de 1.500.

## Evidencia a guardar

Identificador del cuerpo, número de claves distintas y resultado, sin credenciales.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T24 - Aprobar entregables por hitos|Aprobar entregables por hitos]]
