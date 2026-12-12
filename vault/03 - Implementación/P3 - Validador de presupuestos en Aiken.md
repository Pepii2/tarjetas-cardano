---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Validador de presupuestos en Aiken

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P3**

**Invariante del MVP.** Una liberación consume exactamente una partida auténtica. Envía el monto permitido al destino aprobado y deja el resto bajo la misma regla. Para el primer corte, prohibir agrupar dos partidas del mismo validador en una liberación. Así una sola salida de pago no puede satisfacer dos solicitudes.

## Estado de la partida
- Identificar el activo por policy ID y nombre. El valor en la salida es la fuente del saldo. Las comisiones de red se cubren en ADA desde una entrada separada.
- Autenticar la partida mediante una referencia inicial verificada y su cadena de sucesoras. Si se usa un identificador único en cadena, controlar emisión, conservación y quema.
- Guardar en el datum identificador opaco, versión, destino permitido, dirección de rescate, firmantes, umbral, ventana, máximo, acumulado y vencimiento.
- Conservar fuera de cadena el nombre del cliente, documentos y la relación entre tarjeta y empleado. El destino on-chain identifica la liquidación. La selección de tarjeta sigue siendo responsabilidad del servicio.

## Transición Release
Para una entrada de 5.000, una liberación bruta de 300 y un contador inicial en cero, exigir pago de 300 y una sola sucesora de 4.700 con contador 300. Rechazar monto nulo, activo distinto, salida adicional que desvíe fondos, destino cambiado o regla debilitada. El cliente debe ver el neto de tarjeta aparte.

Si el saldo llega a cero, definir una transición de cierre explícita que retorne el ADA reservado a la tesorería y cierre la identidad de la partida. Hasta implementarla, restringir el MVP a retiradas parciales y rescate final.

## Transición Reclaim
Después del vencimiento, permitir que la empresa recupere el remanente únicamente en la dirección prevista y con las firmas de rescate. No depender del servidor del proveedor. Entregar la información necesaria para construir la transacción fuera del producto.

## Evaluación
Tomar la misma entrada de prueba y variar un solo elemento por caso. Guardar el resultado del evaluador local y el identificador público de la operación válida en Preprod. Una simulación rechazada no tiene por qué producir un hash confirmado.

Fuentes técnicas de [estado y contexto](https://developers.cardano.org/docs/developers/curriculum/smart-contracts/datum-redeemer-context/) y [vesting en Aiken](https://aiken-lang.org/example--vesting/mesh). Ver [[P4 - Tiempo, firmas y concurrencia|Tiempo, firmas y concurrencia]] para reglas temporales.


## Fichas de ejecución

- [[T06 - Distribuir la tesorería de prueba|T06 · Distribuir la tesorería de prueba]]
- [[T07 - Liberar 300 y proteger el remanente|T07 · Liberar 300 y proteger el remanente]]
- [[T10 - Recuperar fondos al vencer|T10 · Recuperar fondos al vencer]]

## Decisiones de compañía

[[N6 - Por qué Cardano|Por qué Cardano]] · [[N1 - Pitch y demostración|Pitch y demostración]]
