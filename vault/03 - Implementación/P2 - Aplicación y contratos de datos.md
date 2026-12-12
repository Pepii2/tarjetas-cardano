---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Aplicación y contratos de datos

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P2**

**Límite de confianza.** El navegador propone una operación. El servidor comprueba la pertenencia a la empresa, calcula el estado y arma la transacción. La wallet muestra el cuerpo a firmar. El validador impone las reglas sobre la salida consumida. Solo una salida confirmada habilita al proceso de liquidación.

## Modelo mínimo propuesto
| Entidad | Identidad y datos centrales | Regla |
|---|---|---|
| Organización y membresía | organization_id, user_id, rol | La membresía se resuelve en el servidor |
| Presupuesto | budget_id, organización, activo, política, out_ref | Una salida vigente por partida en el MVP |
| Liberación | release_id, solicitud, monto bruto, destino, hash del cuerpo | Cambiar el cuerpo invalida las firmas anteriores |
| Orden | release_id, card_ref, topup_id, estado | Una sola orden inicial por liberación |
| Evento | proveedor, entorno, event_id, transaction_id | Entregas distintas pueden actualizar una misma compra |
| Asiento | operación, moneda, cuenta, importe entero | Débitos y créditos balancean por moneda |

## Interfaz interna propuesta
Usar POST /budgets para construir una asignación y POST /budgets/{id}/releases para preparar una liberación. El cliente aporta la partida, una referencia de tarjeta, importe entero en unidades mínimas y una clave de operación. El servidor deriva organización y usuario de la sesión. Una repetición idéntica devuelve el registro existente. La misma clave con otro importe da conflicto.

POST /releases/{id}/signatures recibe firmas sobre el mismo cuerpo. GET /releases/{id} muestra el estado, las firmas faltantes y los identificadores disponibles. Una salida obsoleta exige reconstrucción y nuevas firmas. El backend no debe poder firmar por los directores.

## Recorrido de pantalla
Finanzas ve disponible, comprometido, en tránsito y acreditado por separado. Al abrir una solicitud aparecen importe bruto, neto esperado, comisión, límite restante, ventana y destino enmascarado. Si vence, se ofrece reconstruirla. Si la recarga es incierta, se muestra en revisión y se bloquea el segundo envío.

Ver [[P3 - Validador de presupuestos en Aiken|Validador de presupuestos en Aiken]] para los datos públicos y [[P6 - Libro contable y conciliación|Libro contable y conciliación]] para los movimientos del libro.


## Fichas de ejecución

- [[T04 - Separar empresas y permisos|T04 · Separar empresas y permisos]]
- [[T05 - Conectar wallets de prueba|T05 · Conectar wallets de prueba]]
- [[T19 - Mostrar el panel de Finanzas|T19 · Mostrar el panel de Finanzas]]

## Decisiones de compañía

[[N5 - Stack y arquitectura ejecutiva|Stack y arquitectura ejecutiva]]
