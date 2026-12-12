---
nivel: 2
tags:
- pb/compania
estado: Propuesta
---

# Compañía y responsabilidades

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / **N3**

**Qué vende la compañía.** Software de tesorería para definir permisos, ejecutar liberaciones y explicar el recorrido del dinero hasta las tarjetas. La unidad de venta inicial es una organización con varios responsables de gasto.

## Activos que conviene conservar
El producto propio comprende el modelo de permisos, los validadores, la experiencia de aprobación, el historial de decisiones y la conciliación. Guardar referencias internas estables permite mantener el historial al cambiar de proveedor. Una tarjeta ya emitida y su saldo requieren un proceso de cierre o migración acordado con el emisor.

## Responsables propuestos
| Decisión | Responsable | Segunda revisión |
|---|---|---|
| Alcance de piloto, mensaje y precio | Producto comercial | Finanzas |
| Política de liberación y vía de rescate | Tesorería del cliente | Firmantes del cliente |
| Cambio de validador | Ingeniería de contratos | Revisión independiente |
| Cierre de diferencias y excepciones | Operaciones | Finanzas |
| Habilitación de un país y tipo de usuario | Dirección | Asesoría local y proveedor |

En un equipo chico, una persona puede cubrir varios roles. La persona que inicia un ajuste manual de saldo no debería ser la única que lo autoriza.

## Una decisión por reunión
- **Semanal de producto.** Revisar una objeción de ventas, un caso de uso y una decisión de alcance.
- **Cierre operativo.** Revisar fondos en tránsito, antigüedad de pendientes, discrepancias y costo efectivo.
- **Antes de ampliar el piloto.** Revisar términos del programa, evidencia de recuperación y margen por cuenta.

## Qué exige un segundo proveedor
Identificar tarjetas abiertas, resolver compras pendientes y acordar el destino de cada remanente. Probar que el mismo informe puede leer movimientos viejos y nuevos. El cliente debe poder exportar la historia aunque se retire el primer proveedor.

Ver [[N7 - Proveedor y condiciones de salida|Proveedor y condiciones de salida]] para el alcance contractual y [[N5 - Stack y arquitectura ejecutiva|Stack y arquitectura ejecutiva]] para los componentes que cambian.


## Del planteo a la implementación

[[P1 - Secuencia de implementación|Secuencia de implementación]] · [[P7 - Control de acceso y continuidad|Control de acceso y continuidad]]
