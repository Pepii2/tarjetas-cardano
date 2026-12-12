---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo ampliada
rol: Contratos
depende:
- T07
---

# Recuperar fondos al vencer

[[T00 - Ruta de trabajo|Ejecución]] / [[P3 - Validador de presupuestos en Aiken|Validador de presupuestos en Aiken]] / **T10** · Demo ampliada

Permitir a la empresa recuperar el saldo sin el backend del producto.

**Responsable sugerido** · Contratos

**Depende de** · [[T07 - Liberar 300 y proteger el remanente|Liberar 300 y proteger el remanente]]

## Procedimiento

Preparar una partida con vencimiento breve y dirección fija. Entregar al segundo operador la referencia, script y parámetros públicos. Construir el rescate con la wallet autorizada en un cliente independiente.

## Criterios de aceptación

- [ ] Antes de la fecha el rescate falla y después se permite al destino previsto.
- [ ] El script rechaza otro destinatario y no deja una salida residual reutilizable.

## Prueba de aceptación

Usar la partida de 4.700 en una rama de ensayo separada. Con la aplicación detenida, verificar el retorno de 4.700 y contabilizar ADA aparte.

## Evidencia a guardar

Comprobante del rescate e instrucciones reproducidas por otra persona.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T12 - Compartir y pausar políticas|Compartir y pausar políticas]] · [[T20 - Ensayar indisponibilidad y salida|Ensayar indisponibilidad y salida]] · [[T24 - Aprobar entregables por hitos|Aprobar entregables por hitos]]
