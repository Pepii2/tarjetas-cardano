---
nivel: 2
tags:
- pb/compania
estado: Propuesta
---

# Por qué Cardano

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / **N6**

**La prueba central.** Sofía puede ver 4.700 en el presupuesto de la agencia y aun así no poder liberar 900. Con 300 ya liberados, quedan 700 del tope semanal. Si la misma entrada acepta 700 y rechaza 900 en el validador, el jurado puede comprobar la regla sin depender del panel.

## Qué garantiza cada parte

- **Contrato.** Identifica el activo, exige la firma y verifica el período, el acumulado, el destino de pago y la conservación del remanente. Cada presupuesto tiene su propia salida. Una política común admite el mes de Personal y la semana de Empresas.
- **Servicio de Cardo.** Reconstruye la partida desde su asignación autorizada, separa titulares y asocia la orden a la tarjeta esperada. Una confirmación duplicada debe recuperar la orden original.
- **Emisor.** La recarga y la compra se prueban mediante movimientos de tarjeta. Una transacción en Cardano acredita el paso de liquidación en esa red, pero no demuestra una compra ni la acreditación del emisor.

## Evidencia para el jurado

Con Preprod, mostrar la referencia de la liberación confirmada y el cálculo del cupo. Comparar fuera del panel los tres controles de [[T08 - Aplicar el cupo semanal|T08]]. Con Aiken local, mostrar el resultado efectivo de las pruebas sin afirmar que se envió una operación. Sin validador, describir el comportamiento como simulación. En los tres casos la conversión se simula.

## Qué falta medir

[Safe admite límites y operaciones periódicas](https://docs.safe.global/advanced/smart-account-modules). La ventaja económica para una agencia que ya opera en otra red sigue abierta. Medir costo, tiempo hasta acreditar 1.000 netos y evidencia de recuperación con ambas rutas. Presupuestar los mínimos de ADA, el colateral y las comisiones. Los importes y horarios públicos pueden revelar patrones incluso bajo referencias opacas.

Dos retiros que consuman la misma salida compiten. Para escalar, repartir cupos sin multiplicar el total o serializar por partida. Las reglas compartidas y la recuperación independiente se probarán después del hackatón.

Consultá el [modelo eUTXO](https://developers.cardano.org/docs/get-started/technical-concepts/eutxo/), las [entradas de referencia](https://developers.cardano.org/docs/learn/core-concepts/transactions/) y los [activos nativos](https://developers.cardano.org/docs/developers/curriculum/native-tokens/overview/).

## Del planteo a la implementación

[[P3 - Validador de presupuestos en Aiken|Validador de presupuestos en Aiken]] · [[P4 - Tiempo, firmas y concurrencia|Tiempo, firmas y concurrencia]] · [[P7 - Control de acceso y continuidad|Control de acceso y continuidad]]
