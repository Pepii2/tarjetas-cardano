---
nivel: 2
tags:
- pb/compania
estado: Propuesta
---

# Alcance y evolución del producto

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / **N8**

**Dos resultados para un mismo motor.** Una persona sabe si el saldo neto alcanza para renovar una herramienta. Una agencia puede explicar qué autorizó, cuánto adelantó, cuánto se gastó y qué sigue pendiente en cada campaña.

## Producto por etapas
| Etapa | Evidencia que habilita avanzar | Qué queda afuera |
|---|---|---|
| Hackatón de 12 h | T29 y T22 registran los dos perfiles, la prueba de cupo y el nivel real de ejecución | Conversión real, fondos de clientes, doble firma y rescate en vivo |
| Validación comercial | T23 registra por separado repetición de uso personal y comparación de cierres de agencia | Promesas de emisión, tiempos o ahorro sin evidencia |
| Piloto pago de software | Acuerdo para reconstruir operaciones pasadas con datos anonimizados, política simulada e informe | Cargar tarjetas reales o gestionar dinero de los participantes |
| Piloto con capital del titular | T28 documenta demanda, condiciones y decisión para esa línea, país y versión | Extender un permiso de Personal a Empresas o viceversa |
| Expansión | P9 registra un comprador, uso y prueba aislada | Que la aprobación anterior cubra al nuevo beneficiario o uso |

**Evidencias por etapa** · [[T29 - Ensayar Personal y Empresas|T29 · Perfiles]] · [[T22 - Ensayar los tres minutos|T22 · Presentación]] · [[T23 - Validar un cierre con el cliente|T23 · Demanda]] · [[T28 - Decidir si se opera con fondos|T28 · Decisión]]

## Cómo medir el piloto
- **Repetición en Personal.** Contar personas únicas que vuelven en dos semanas distintas y repiten una acción de presupuesto. Anotar también si pudieron identificar el faltante para la renovación después de costos.
- **Tiempo de cierre.** Mediana de minutos desde el último movimiento hasta explicar la diferencia final. Comparar campañas equivalentes.
- **Conciliación automática.** Movimientos finales emparejados sin intervención divididos por movimientos finales del período. Registrar pendientes aparte.
- **Exposición.** Mostrar capital en tránsito y en tarjetas sobre el total todavía controlado o en tránsito del cliente. Valuar todo en la misma moneda al mismo corte y separar la liquidez propia.
- **Desvíos de política.** Contar solicitudes rechazadas por motivo. Un aumento puede indicar una mala configuración.

## Dos decisiones de alcance
La demo usa una partida por perfil, un firmante y una ventana vigente. Personal opera por mes calendario. Empresas usa semanas desde el lunes. Ambas ventanas están en UTC y se muestran también en hora local. En Empresas la [[T09 - Solicitar dos firmas|doble firma acumulativa]] requiere una prueba posterior antes de operar con capital real.

El primer caso de expansión a investigar es aceptar entregables de proveedores de agencias. Las compras autónomas esperan un caso solicitado, controles específicos y autorización. La API externa se evalúa después de tres integraciones reales con un recorrido repetido.

La prioridad económica está en [[N4 - Ingresos y economía por cliente|Ingresos y economía por cliente]]. Para preparar la presentación, ir a [[N1 - Pitch y demostración|Pitch y demostración]].

## Del planteo a la implementación

[[P1 - Secuencia de implementación|Secuencia de implementación]] · [[P8 - Ensayo del hackatón y piloto|Ensayo del hackatón y piloto]] · [[P9 - Extensiones por hitos y agentes|Extensiones por hitos y agentes]]
