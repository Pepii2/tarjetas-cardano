---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Validador de presupuestos en Aiken

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P3**

**Objetivo de Ingeniería A.** Un validador compartido y una salida independiente por titular. Ambas partidas aceptan una liberación parcial. Un segundo retiro de 900 en Empresas debe fallar únicamente por el cupo. Usá los importes en centésimos y los nombres de [[P2 - Aplicación y contratos de datos|P2]].

## Preparar las salidas

1. Tomá la ventana vigente de [[P4 - Tiempo, firmas y concurrencia|P4]]. Separá las asignaciones de Sofía y de la agencia. Registrá la red, el activo de prueba y la referencia inicial de cada asignación autorizada.
2. Usá como saldo el valor del activo en la salida. Identificá el token por política y nombre. Guardá en el datum referencia opaca de partida, firmante, destino autorizado de liquidación, versión de política, ventana, máximo y acumulado. Mantené nombres, empresa y datos de tarjetas fuera de cadena.
3. El servidor sigue el origen registrado y la única sucesora válida. Copiar un datum a otra salida no permite darla de alta como partida. Para Preprod prepará tADA de prueba para mínimos, comisiones y colateral. Documentá la escala del activo antes de enviar.

## Qué debe validar una liberación

- Se consume una única partida de este validador. La firma coincide con el firmante autorizado y el intervalo completo cabe en la ventana.
- El importe es positivo e inferior al saldo. El acumulado previo más el bruto no supera el máximo. Un gasto total exige una transición de cierre que queda fuera del ensayo.
- El destinatario recibe exactamente el bruto en el activo permitido. Solo queda una salida sucesora en el validador con saldo anterior menos bruto. Se conservan partida, firmante, destino, activo, política y ventana. Solo cambia el acumulado por el valor liberado.
- El servidor identifica la salida de pago y la de remanente por sus condiciones efectivas. La posición de una salida en la transacción puede variar.

## Prueba fuera del panel

| Caso | Entrada y acumulado | Bruto | Resultado esperado |
|---|---|---:|---|
| Personal | 60 y 0 | 20 | Remanente 40, acumulado 20, cupo 40 |
| Empresas | 5.000 y 0 | 300 | Remanente 4.700, acumulado 300, cupo 700 |
| Control positivo | 4.700 y 300 | 700 | Pasa con remanente hipotético 4.000 y acumulado 1.000 |
| Borde inválido | 4.700 y 300 | 701 | Supera el máximo por 1 |
| Rechazo principal | 4.700 y 300 | 900 | Supera el máximo por 200 |

Construí los tres controles con la misma entrada empresarial, firma autorizada, ventana válida y destino permitido. Ajustá en cada variante el pago, el remanente y el acumulado para que la única regla incumplida sea el cupo. **No enviar los controles ni registrar sus salidas.**

Ejecutá `aiken check` en el proyecto del validador cuando exista. Los casos negativos deben comprobar el rechazo esperado, no un error accidental. Incluí una prueba por alteración de destino y otra de conservación del saldo. Pasá al integrador versión del validador, contexto reproducible, valores y resultado. Cuando haya inclusión en Preprod, añadí referencias comprobables. Una prueba local no genera una transacción confirmada.

## Después de las 12 horas

Antes de usar fondos, incluir en la intención firmada un compromiso de espacio, partida, tarjeta opaca, importe, vencimiento y referencia aleatoria. Un control independiente debe contrastar la intención con el destino y el recibo. Ensayar también cierre total, recuperación al vencimiento y conservación del ADA reservado en [[T10 - Recuperar fondos al vencer|T10]]. Durante la demo, el servidor verifica la asociación. El validador por sí solo no puede certificar qué tarjeta recibe saldo.

Fuentes técnicas de [estado y contexto de Cardano](https://developers.cardano.org/docs/developers/curriculum/smart-contracts/datum-redeemer-context/) y [pruebas en Aiken](https://aiken-lang.org/language-tour/tests).

## Fichas de ejecución

- [[T06 - Distribuir la tesorería de prueba|T06 · Distribuir la tesorería de prueba]]
- [[T07 - Liberar 300 y proteger el remanente|T07 · Liberar 300 y proteger el remanente]]
- [[T10 - Recuperar fondos al vencer|T10 · Recuperar fondos al vencer]]

## Decisiones de compañía

[[N6 - Por qué Cardano|Por qué Cardano]] · [[N1 - Pitch y demostración|Pitch y demostración]]
