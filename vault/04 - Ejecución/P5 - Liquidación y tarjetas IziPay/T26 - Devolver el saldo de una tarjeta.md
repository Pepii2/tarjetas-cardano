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

1. Recibir de T14 y T18 la titularidad, la tarjeta, el saldo, las reservas y los cargos pendientes. Detener nuevas solicitudes y verificar si quedan compras en vuelo o devoluciones por recibir.
2. En sandbox autorizado y con saldo ficticio, ensayar el retorno del disponible y comprobar el saldo del programa. Según la [API de IziPay](https://izipay.me/api-docs/), para retirar una tarjeta se devuelve primero el saldo y luego se congela. El congelamiento de sandbox es simulado. Sin acceso autorizado, registrar el ensayo como simulación local.
3. Comparar la posición por titular en tarjeta, programa y contrato de Cardano. Mantener la futura restitución a la wallet como un tramo separado con responsable, condiciones y evidencia exigida.

## Criterios de aceptación

- [ ] El retorno reduce la tarjeta y aumenta el saldo atribuible al mismo titular en el programa por el monto respaldado. No cambia Cardano ni el cupo de liberación.
- [ ] No se confunden devolución de una compra, retorno al programa y retiro externo. Los cargos y remanentes se identifican aparte.
- [ ] Sin confirmación suficiente, el caso queda en revisión, sin repetir la operación ni marcar la wallet como acreditada.

## Prueba de aceptación

En el caso local de T18, retornar 274 de la tarjeta de la agencia sin cargos ni reservas. Esperar tarjeta en cero, programa de la agencia incrementado en 274, 4.700 en su partida y Personal intacto. En otra ejecución, ocultar el comprobante o asignarlo a otro titular. Bloquear el cierre y abrir incidente. Si hay remanente técnico, registrarlo sin redondearlo a cero.

**Variante Personal de piloto.** Tomar el escenario separado de T18, con 12 en la tarjeta. Retornar esos 12 al saldo del programa atribuible a Sofía. La tarjeta queda en cero. Verificar que siguen los 40 en la partida, 7 de gasto y 1 de cargo. La posición de la empresa no cambia. No registrar una restitución a la wallet sin su propio comprobante.

## Evidencia a guardar

Entregar a T27 los saldos por titular antes y después, referencias de retorno, remanentes, prueba de aislamiento y procedimiento de salida. Un simulador acredita el comportamiento previsto de Cardo. La protección contractual y la restitución real deben demostrarse por separado antes de habilitar fondos.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T27 - Revisar permisos y contratos|Revisar permisos y contratos]]
