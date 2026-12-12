---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Contratos
depende:
- T05
---

# Distribuir la tesorería de prueba

[[T00 - Ruta de trabajo|Ejecución]] / [[P3 - Validador de presupuestos en Aiken|Validador de presupuestos en Aiken]] / **T06** · Demo

Crear tres presupuestos independientes a partir de una misma asignación.

**Responsable sugerido** · Contratos

**Depende de** · [[T05 - Conectar wallets de prueba|Conectar wallets de prueba]]

## Procedimiento

Construir una transacción con 10.000 unidades de prueba. Reservar 5.000 para Marketing, 3.000 para Desarrollo y 2.000 para Agentes. Adjuntar límites, vencimientos y destino de rescate aprobados. Financiar mínimos y costos en ADA aparte.

## Criterios de aceptación

- [ ] Las tres salidas son identificables por hash e índice.
- [ ] El total asignado es 10.000 y los metadatos no contienen identidades personales.

## Prueba de aceptación

Leer las tres salidas desde un segundo cliente y comparar activo, valor, dirección del script y datum con el manifiesto de asignación.

## Evidencia a guardar

Manifiesto de prueba y referencias de las tres salidas.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T07 - Liberar 300 y proteger el remanente|Liberar 300 y proteger el remanente]] · [[T09 - Solicitar dos firmas|Solicitar dos firmas]]
