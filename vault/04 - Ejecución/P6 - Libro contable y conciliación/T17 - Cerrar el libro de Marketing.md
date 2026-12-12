---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Finanzas
depende:
- T14
- T16
---

# Cerrar el libro de Marketing

[[T00 - Ruta de trabajo|Ejecución]] / [[P6 - Libro contable y conciliación|Libro contable y conciliación]] / **T17** · Demo

Explicar las 5.000 unidades iniciales hasta la última compra.

**Responsable sugerido** · Finanzas

**Depende de** · [[T14 - Conectar la liberación con la recarga|Conectar la liberación con la recarga]] · [[T16 - Registrar compras y eventos|Registrar compras y eventos]]

## Procedimiento

Registrar asignación, tránsito, neto, costos y compra. Vincular cada partida doble con su hecho de origen. Usar el ejemplo didáctico de [[P6 - Libro contable y conciliación|Libro contable y conciliación]] y repetir con los valores observados del sandbox.

## Criterios de aceptación

- [ ] Cada asiento balancea en su propia moneda.
- [ ] La conciliación muestra cualquier diferencia y no inventa un gasto para cerrarla.

## Prueba de aceptación

Con una comisión ficticia de 6 y compra de 30, comprobar 4.700 protegidos, 264 en tarjeta, 30 gastados y 6 de costos. Reejecutar sin crear nuevos asientos.

## Evidencia a guardar

Exportación por hecho, referencias y diferencia final.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T18 - Procesar reintegros y reversas|Procesar reintegros y reversas]] · [[T19 - Mostrar el panel de Finanzas|Mostrar el panel de Finanzas]]
