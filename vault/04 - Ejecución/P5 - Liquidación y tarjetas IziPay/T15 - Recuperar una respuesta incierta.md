---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo ampliada
rol: Integración
depende:
- T14
---

# Recuperar una respuesta incierta

[[T00 - Ruta de trabajo|Ejecución]] / [[P5 - Liquidación y tarjetas IziPay|Liquidación y tarjetas IziPay]] / **T15** · Demo ampliada

Resolver un timeout sin cobrar dos veces.

**Responsable sugerido** · Integración

**Depende de** · [[T14 - Conectar la liberación con la recarga|Conectar la liberación con la recarga]]

## Procedimiento

Simular pérdida de la respuesta después del envío. Mantener el identificador de negocio. Consultar el estado disponible y contrastar historial. Si no hay evidencia suficiente, escalar a revisión sin reenviar.

## Criterios de aceptación

- [ ] Una orden incierta no vuelve automáticamente a lista para ejecutar.
- [ ] Superar la ventana de diez minutos no habilita otra recarga.

## Prueba de aceptación

Con un reloj de prueba, avanzar once minutos tras la pérdida de respuesta. Reanudar el proceso y observar cero envíos adicionales. Reconciliar una única acreditación tardía.

## Evidencia a guardar

Historial de estados con hora, evidencia y decisión.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T20 - Ensayar indisponibilidad y salida|Ensayar indisponibilidad y salida]]
