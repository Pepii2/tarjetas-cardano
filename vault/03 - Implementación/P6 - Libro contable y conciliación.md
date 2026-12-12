---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Libro contable y conciliación

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P6**

**Cerrar por titular, activo y hora de corte.** Sofía usa una tarjeta personal y aprueba una campaña de la agencia. El dinero de la agencia pertenece a la organización aunque Sofía opere ambos espacios. Nunca compensar una diferencia personal con saldo de la campaña.

## Demo de 12 horas

Usar las referencias y los campos de [[P2 - Aplicación y contratos de datos|P2]] en centésimos enteros. La tabla expresa unidades ficticias para lectura humana. Partir de tarjetas sin saldo inicial y sin órdenes pendientes. Mantener separados el modo de prueba del validador y el modo tarjeta. En ambos perfiles marcar «Conversión simulada».

| Caso local | Personal · mes | Empresas · semana |
|---|---:|---:|
| Partida inicial | 60 | 5.000 |
| Límite de liberación | 60 | 1.000 |
| Liberación bruta | 20 | 300 |
| Remanente de la partida | 40 | 4.700 |
| Cupo restante del período | 40 | 700 |
| Costo ilustrativo de recarga | 1 | 6 |
| Acreditación neta | 19 | 294 |
| Compra final | 0 | 30 |
| Saldo de tarjeta al corte | 19 | 264 |
| Diferencia | 0 | 0 |

**Personal.** Mostrar una renovación prevista de 20, con 19 en tarjeta y faltante de 1 antes de eventuales cargos de compra. La renovación prevista aún no genera gasto ni reserva. **Empresas.** Evaluar 700, 701 y 900 sobre el estado posterior a liberar 300. Las tres comparaciones dejan intactos los asientos.

En sandbox autorizado, usar costos, netos y saldos observados. Si falta evidencia, mostrar qué queda pendiente. En modo local, usar los ejemplos de la tabla. Los cargos de 1 y 6 son ficticios. La equivalencia de prueba 1 a 1 no prueba una conversión real.

## Asientos y controles

| Hecho | Debe | Haber | Qué lo autoriza |
|---|---|---|---|
| Asignación | Presupuesto | Tesorería libre | Partida inicial reconocida |
| Liberación | Tránsito | Presupuesto | Salida de pago identificada |
| Acreditación | Tarjeta disponible | Tránsito | Neto observado para la tarjeta autorizada |
| Costo de recarga | Cargos | Tránsito | Desglose comprobable |
| Compra pendiente | Reserva | Tarjeta disponible | Autorización por el importe reservado |
| Compra final | Gasto | Reserva o tarjeta disponible | Liquidación, descontada una sola vez |
| Reversión de pendiente | Tarjeta disponible | Reserva | Liberación de la reserva |
| Reintegro posterior | Tarjeta disponible | Gasto | Devolución vinculada al consumo |
| Retorno al programa | Saldo del programa | Tarjeta disponible | Comprobante de retorno del titular |

El caso mínimo registra asignación, liberación, neto, cargo y compra final de Empresas. Para una compra sin reserva previa, descontar de disponible. Si ya existe reserva, consumirla y resolver cualquier diferencia respaldada. Cada asiento debe balancear en la misma moneda. En un piloto con distintos activos, usar cuentas de conversión y referencias por tramo. Separar tADA o ADA consumido del reservado.

## Control de corte y evidencia

Calcular `differenceMinor` como partida inicial menos la suma de remanente, tránsito, saldo del programa atribuible, tarjeta disponible, reservas, gasto neto y cargos. Aplicar a los casos sin otras entradas o retiros. Si el disponible ya descuenta reservas, contar las reservas una sola vez. El cupo no es dinero adicional. La exposición fuera del contrato comprende los importes aún no consumidos en tránsito, programa, tarjeta y reservas.

Con importes del ejemplo, Personal cierra en 40 + 19 + 1 = 60 y Empresas en 4.700 + 264 + 30 + 6 = 5.000. Exigir diferencia cero **y** comprobantes completos para declarar un cierre conciliado. Una orden sin respuesta puede cuadrar en tránsito y seguir pendiente.

Si se esperaba un saldo de tarjeta de 264 y el historial solo respalda 263, quedan +100 centésimos en revisión. Conservar el último asiento demostrado. La [API del proveedor](https://izipay.me/api-docs/) describe cargos bancarios que pueden afectar el saldo sin una línea separada. Abrir investigación antes de clasificar un faltante. Una discrepancia de titular o destino detiene nuevas cargas afectadas.

En piloto, registrar por día hora UTC, entorno, activo, espacio, partida, tarjeta opaca, liberación, recarga, movimiento y comprobantes depurados. Operaciones investiga diferencias y Finanzas revisa cualquier ajuste. Los abonos de Cardo se llevan aparte, según [[Cardo - Plan financiero|el plan financiero]].

## Fichas de ejecución

- [[T16 - Registrar compras y eventos|T16 · Registrar compras y eventos]]
- [[T17 - Cerrar el libro de Marketing|T17 · Cerrar el libro de Marketing]]
- [[T18 - Procesar reintegros y reversas|T18 · Procesar reintegros y reversas]]

## Decisiones de compañía

[[N4 - Ingresos y economía por cliente|Ingresos y economía por cliente]] · [[N5 - Stack y arquitectura ejecutiva|Stack y arquitectura ejecutiva]]
