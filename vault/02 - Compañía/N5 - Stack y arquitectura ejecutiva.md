---
nivel: 2
tags:
- pb/compania
estado: Propuesta
---

# Stack y arquitectura ejecutiva

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / **N5**

**Elección inicial.** Una aplicación web, un servicio de negocio con procesos en segundo plano y una base transaccional. Para el hackatón conviene que el equipo pueda seguir una solicitud de punta a punta con un solo identificador.

| Función | Candidato | Qué prueba su elección |
|---|---|---|
| Panel de Finanzas | Next.js y TypeScript | La wallet firma y el panel explica rechazo y saldo |
| Reglas de la aplicación | Node.js y TypeScript | El servidor reconstruye cada transición sin confiar en la pantalla |
| Historial y contabilidad | PostgreSQL | Dos entregas del mismo hecho producen un solo asiento |
| Validación en cadena | Aiken | Una salida no autorizada falla al evaluarse directamente |
| Construcción y firma | MeshJS o Lucid Evolution con wallet CIP-30 | Una sola biblioteca completa la prueba de dos firmas |
| Lectura de red | Blockfrost como candidato | Se detecta la salida consumida y su sucesora en Preprod |
| Tarjetas | IziPay Business Sandbox | Una recarga de prueba tiene movimiento conciliable |

## Qué va a permanecer privado
Mantener en PostgreSQL las organizaciones, los permisos de aplicación, los comprobantes y la relación entre persona y tarjeta. En Cardano usar referencias opacas, valores y condiciones indispensables. Los movimientos públicos pueden revelar patrones de gasto incluso sin nombres.

## Qué postergar
Evitar microservicios separados para cada pantalla, un token comercial, un motor universal de reglas y dos SDK de Cardano a la vez. El primer hito necesita una política semanal, un destinatario autorizado y un historial verificable.

## Prueba que decide el stack
Usar el mismo presupuesto y la misma wallet para crear una salida, firmar una liberación, detectar un conflicto y mostrar el saldo actualizado. Anotar versión y resultado del candidato elegido en [[T05 - Conectar wallets de prueba|Conectar wallets de prueba]]. La selección sigue abierta hasta completar esa prueba.

La justificación técnica se desarrolla en [[N6 - Por qué Cardano|Por qué Cardano]]. El recorrido de los datos está en [[P2 - Aplicación y contratos de datos|Aplicación y contratos de datos]].


## Del planteo a la implementación

[[P2 - Aplicación y contratos de datos|Aplicación y contratos de datos]] · [[P3 - Validador de presupuestos en Aiken|Validador de presupuestos en Aiken]] · [[P4 - Tiempo, firmas y concurrencia|Tiempo, firmas y concurrencia]] · [[P6 - Libro contable y conciliación|Libro contable y conciliación]]
