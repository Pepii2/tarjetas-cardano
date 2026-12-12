---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Piloto
rol: Operaciones
depende:
- T14
- T18
---

# Devolver el saldo de una tarjeta

[[T00 - Ruta de trabajo|Ejecución]] / [[P5 - Liquidación y tarjetas IziPay|Liquidación y tarjetas IziPay]] / **T26** · Piloto

Distinguir el saldo disponible en el programa del capital recuperado en Cardano.

**Responsable sugerido** · Operaciones

**Depende de** · [[T14 - Conectar la liberación con la recarga|Conectar la liberación con la recarga]] · [[T18 - Procesar reintegros y reversas|Procesar reintegros y reversas]]

## Procedimiento

Cerrar solicitudes nuevas de esa tarjeta. Verificar pendientes y comisiones. Solicitar la devolución disponible en sandbox y consultar el saldo resultante. Revisar el orden de devolución y congelamiento según la API.

## Criterios de aceptación

- [ ] La devolución incrementa el saldo del programa y reduce el de la tarjeta.
- [ ] La tesorería de Cardano no cambia por esa llamada.

## Prueba de aceptación

Comparar los tres saldos antes y después, registrar cargos o remanentes y marcar como pendiente cualquier salida posterior. El sandbox no valida el congelamiento real.

## Evidencia a guardar

Comprobante de retorno y procedimiento para retirar del programa.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T27 - Revisar permisos y contratos|Revisar permisos y contratos]]
