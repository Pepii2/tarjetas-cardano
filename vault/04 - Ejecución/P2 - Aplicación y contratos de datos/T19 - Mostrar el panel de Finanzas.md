---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Producto
depende:
- T08
- T17
---

# Mostrar el panel de Finanzas

[[T00 - Ruta de trabajo|Ejecución]] / [[P2 - Aplicación y contratos de datos|Aplicación y contratos de datos]] / **T19** · Demo

Permitir que un CFO rastree una liberación sin abrir herramientas técnicas.

**Responsable sugerido** · Producto

**Depende de** · [[T08 - Aplicar el cupo semanal|Aplicar el cupo semanal]] · [[T17 - Cerrar el libro de Marketing|Cerrar el libro de Marketing]]

## Procedimiento

Mostrar organización, saldo protegido, margen semanal, tránsito, neto acreditado y gasto final. Agregar detalle de comisiones, estado, próxima acción y referencias enmascaradas. Rotular siempre el entorno de prueba.

## Criterios de aceptación

- [ ] La pantalla diferencia 4.700 de saldo y 700 de cupo semanal.
- [ ] Al rechazar 900 conserva los saldos y explica el exceso de 200.

## Prueba de aceptación

Recorrer estado vacío, espera, éxito, rechazo y revisión. Comprobar que un usuario puede identificar el responsable del siguiente paso en cada caso.

## Evidencia a guardar

Capturas depuradas y resultado de la prueba con un observador.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T22 - Ensayar los tres minutos|Ensayar los tres minutos]]
