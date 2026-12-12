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

Validar las salidas parciales de 20 para Personal y 300 para Empresas sin cambiar las condiciones del remanente.

**Responsable sugerido** · Contratos

**Depende de** · [[T06 - Distribuir la tesorería de prueba|Distribuir la tesorería de prueba]]

## Procedimiento

A construye y evalúa los dos contextos de P3. Si hay Preprod, prioriza la operación empresarial y registra por perfil la inclusión observada. Entrega a B la entrada, la salida de pago y la sucesora inequívocas. B puede adelantar el circuito local con P2.

## Criterios de aceptación

- [ ] Personal conserva 40 con acumulado 20 y cupo 40. Empresas conserva 4.700 con acumulado 300 y cupo 700.
- [ ] Cambiar por separado el destino, el activo, el remanente o la política impide aceptar esa variante.

## Prueba de aceptación

Ejecutar `aiken check` en el proyecto del validador cuando exista y comprobar que los casos negativos fallan por la regla prevista. Solo enviar los casos válidos a Preprod. Sin validador, registrar que las respuestas de ejemplo son un prototipo y dejar la comprobación técnica pendiente.

## Evidencia a guardar

Para cada perfil, resultados, versión del validador y referencias de P2. Reservar la sucesora de 4.700 para los controles sin envío de T08.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T08 - Aplicar el cupo semanal|Aplicar el cupo semanal]] · [[T10 - Recuperar fondos al vencer|Recuperar fondos al vencer]] · [[T14 - Conectar la liberación con la recarga|Conectar la liberación con la recarga]]
