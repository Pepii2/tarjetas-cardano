---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Libro contable y conciliación

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P6**

**Pregunta de cierre.** ¿Dónde está cada unidad de los 5.000 asignados a Marketing? Separar fondos protegidos, en tránsito, acreditados, consumidos y comisiones. El ejemplo usa equivalencia ficticia de 1 a 1 y una comisión ilustrativa de 6. Registrar el ADA por separado.

## Libro operativo de demostración
| Hecho | Debe | Haber | Importe de prueba |
|---|---|---|---:|
| Asignación | Presupuesto Marketing | Tesorería libre | 5.000 |
| Liberación | Tránsito | Presupuesto Marketing | 300 |
| Recarga neta | Tarjeta | Tránsito | 294 |
| Cargo de recarga | Comisiones | Tránsito | 6 |
| Compra liquidada | Gasto de campaña | Tarjeta | 30 |
| Reintegro parcial | Tarjeta | Gasto de campaña | 10 |

Antes del reintegro, 4.700 + 264 + 30 + 6 = 5.000. Después, 4.700 + 274 + 20 + 6 = 5.000. Este subregistro sirve para explicar la asignación al cliente. No implica reconocer los fondos del cliente como activos propios de la compañía.

## Cuando cambian las monedas
Balancear por activo y moneda con cuentas de conversión, una cotización fechada y referencias para ambos lados. No sumar ADA, USDCx y USD directamente. Separar ingreso propio del importe del cliente y conciliar la reserva del programa en su propio libro.

## Procesamiento de eventos
El evento de compra pendiente actualiza reservas. Solo el estado final exitoso genera el gasto definitivo. Una reversión libera la reserva. Una devolución posterior crea un movimiento compensatorio identificable. Deduplicar entregas por evento y asientos por hecho económico. Si llega un pendiente después del final, conservar el final y registrar el conflicto.

Comparar cada día historial del emisor, saldo observado y libro. La [API del proveedor](https://izipay.me/api-docs/) advierte que algunos cargos bancarios afectan el saldo sin una línea independiente. Registrar la diferencia en revisión y exigir evidencia antes de clasificarla.


## Fichas de ejecución

- [[T16 - Registrar compras y eventos|T16 · Registrar compras y eventos]]
- [[T17 - Cerrar el libro de Marketing|T17 · Cerrar el libro de Marketing]]
- [[T18 - Procesar reintegros y reversas|T18 · Procesar reintegros y reversas]]

## Decisiones de compañía

[[N4 - Ingresos y economía por cliente|Ingresos y economía por cliente]] · [[N5 - Stack y arquitectura ejecutiva|Stack y arquitectura ejecutiva]]
