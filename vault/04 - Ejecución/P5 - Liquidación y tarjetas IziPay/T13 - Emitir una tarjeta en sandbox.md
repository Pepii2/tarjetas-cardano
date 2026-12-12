---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Integración
depende:
- T04
---

# Emitir una tarjeta en sandbox

[[T00 - Ruta de trabajo|Ejecución]] / [[P5 - Liquidación y tarjetas IziPay|Liquidación y tarjetas IziPay]] / **T13** · Demo

Vincular una tarjeta de prueba a Marketing sin exponer datos sensibles.

**Responsable sugerido** · Integración

**Depende de** · [[T04 - Separar empresas y permisos|Separar empresas y permisos]]

## Procedimiento

Confirmar acceso a sandbox y saldo ficticio. Usar POST /cards/issue con una clave estable y una referencia opaca. Conservar card_id, entorno, alias y últimos cuatro dígitos. Descartar los campos sensibles.

## Criterios de aceptación

- [ ] Una repetición idéntica apunta a la misma emisión.
- [ ] La interfaz y los registros muestran únicamente datos enmascarados.

## Prueba de aceptación

Enviar dos veces la misma solicitud en sandbox. Consultar el listado y confirmar una única tarjeta vinculada al presupuesto y ninguna llamada a producción.

## Evidencia a guardar

Referencia interna y captura enmascarada con indicador de sandbox.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T14 - Conectar la liberación con la recarga|Conectar la liberación con la recarga]]
