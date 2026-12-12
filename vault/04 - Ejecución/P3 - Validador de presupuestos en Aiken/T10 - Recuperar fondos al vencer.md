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

Ampliación posterior al hackatón. Probar por separado la salida de la persona y de la agencia sin depender del servidor de Cardo.

**Responsable sugerido** · Contratos

**Depende de** · [[T07 - Liberar 300 y proteger el remanente|Liberar 300 y proteger el remanente]]

## Procedimiento

Preparar partidas descartables con vencimiento de presupuesto breve y destino fijo de cada titular. Distinguir vencimiento del presupuesto y cierre de la ventana de cupo. Entregar red, activo, referencia, validador, parámetros públicos y guía al operador designado.

## Criterios de aceptación

- [ ] Antes del vencimiento se rechaza el rescate. Después solo se admite el destino del titular con las firmas requeridas.
- [ ] El rescate conserva el aislamiento de las partidas y no intenta recuperar el saldo ya enviado al emisor.

## Prueba de aceptación

En ensayos separados con Cardo apagado, recuperar 40 y 4.700 a sus respectivas direcciones de prueba desde un cliente independiente. Contrastar ambos saldos y contabilizar ADA aparte. Mantener intacta la partida del guion principal.

## Evidencia a guardar

Dos comprobantes de rescate e instrucciones ejecutadas por otra persona.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T12 - Compartir y pausar políticas|Compartir y pausar políticas]] · [[T20 - Ensayar indisponibilidad y salida|Ensayar indisponibilidad y salida]] · [[T24 - Aprobar entregables por hitos|Aprobar entregables por hitos]]
