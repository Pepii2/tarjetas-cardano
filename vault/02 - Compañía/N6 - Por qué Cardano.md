---
nivel: 2
tags:
- pb/compania
estado: Propuesta
---

# Por qué Cardano

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / **N6**

**Argumento técnico.** El presupuesto puede representarse como una salida concreta con valor y reglas. Quien lo aprueba puede inspeccionar cuánto se consume, cuánto se dirige al destino permitido y cuánto queda bajo el mismo validador.

## Qué permite demostrar
1. Con una asignación inicial se crean varias salidas. Dos departamentos con entradas distintas pueden moverse de manera independiente.
2. El validador examina las entradas, las salidas, el intervalo de validez y los firmantes. Exige que el saldo restante conserve las restricciones.
3. Una política compartida puede consultarse como entrada de referencia. El validador debe identificar su autenticidad y evitar configuraciones sustitutas.
4. Finanzas puede evaluar la transacción antes de firmar. Si otro gasto consumió la misma salida, hace falta reconstruir y volver a aprobar.

## Cuándo elegir otra alternativa
[Safe permite módulos para límites y operaciones periódicas](https://docs.safe.global/advanced/smart-account-modules). Para un cliente que mantiene toda su liquidez en una red compatible con el emisor, el costo de migrar podría superar la ventaja de eUTXO. Pedí una cotización de ambas rutas por el mismo monto neto y compará tiempo, custodia y recuperación.

## Costos del diseño
Cada salida con tokens necesita un mínimo de ADA. Las comisiones de red y el colateral requieren gestión. Partir una partida en diez salidas independientes reduce conflictos locales, pero exige repartir también los límites. Diez salidas con el mismo tope completo multiplicarían la exposición.

> [!tip] La prueba para el jurado
> Guardá una transacción válida y una variante que cambie el destino. Mostrá la diferencia de salidas, el resultado de cada evaluación y la permanencia del saldo. Compará desde el mismo estado inicial.

Consultá el [modelo eUTXO](https://developers.cardano.org/docs/get-started/technical-concepts/eutxo/), las [entradas de referencia](https://developers.cardano.org/docs/learn/core-concepts/transactions/) y los [activos nativos](https://developers.cardano.org/docs/developers/curriculum/native-tokens/overview/).


## Del planteo a la implementación

[[P3 - Validador de presupuestos en Aiken|Validador de presupuestos en Aiken]] · [[P4 - Tiempo, firmas y concurrencia|Tiempo, firmas y concurrencia]] · [[P7 - Control de acceso y continuidad|Control de acceso y continuidad]]
