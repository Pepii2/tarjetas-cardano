---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Contratos
depende:
- T06
---

# Liberar 300 y proteger el remanente

[[T00 - Ruta de trabajo|Ejecución]] / [[P3 - Validador de presupuestos en Aiken|Validador de presupuestos en Aiken]] / **T07** · Demo

Mover capital a un destino permitido sin debilitar la política.

**Responsable sugerido** · Contratos

**Depende de** · [[T06 - Distribuir la tesorería de prueba|Distribuir la tesorería de prueba]]

## Procedimiento

Construir el caso válido y variantes aisladas. Validar el activo correcto, la cantidad efectiva enviada al destinatario, una sucesora única y la conservación de identidad y reglas. Separar el ADA de gastos.

## Criterios de aceptación

- [ ] Después de liberar 300 quedan 4.700 y el acumulado marca 300.
- [ ] Cambiar el destino, reducir el remanente o relajar la política invalida la operación.

## Prueba de aceptación

Ejecutar `aiken check` en el proyecto de validadores cuando exista. Las pruebas de modificación deben pasar al detectar los rechazos. Enviar únicamente la variante válida a Preprod.

## Evidencia a guardar

Resultado de evaluación de cada variante y salida confirmada.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T08 - Aplicar el cupo semanal|Aplicar el cupo semanal]] · [[T10 - Recuperar fondos al vencer|Recuperar fondos al vencer]] · [[T14 - Conectar la liberación con la recarga|Conectar la liberación con la recarga]]
