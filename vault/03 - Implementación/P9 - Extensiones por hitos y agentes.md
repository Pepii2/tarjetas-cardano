---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Extensiones por hitos y agentes

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P9**

**Criterio de entrada.** El primer flujo ya cierra sin diferencias inexplicadas. La empresa pide delegar un gasto a un tercero y hay un responsable autorizado para aceptar su trabajo.

## Proveedores por hitos
Crear una partida por entregable con monto, vencimiento, clave del revisor y beneficiario. Guardar el documento fuera de cadena y vincular una referencia verificable de su versión. Una firma expresa la aceptación del revisor. El contrato puede validar la firma, pero no puede evaluar por sí mismo la calidad de un diseño.

Definir anticipadamente qué pasa ante rechazo, nueva versión, disputa y falta de revisión. Si hay una controversia abierta, usar la vía acordada por las partes. Una tarjeta solo aporta valor si el proveedor necesita un presupuesto de compras. Para honorarios evaluar pago directo.

## Agente con cupo diario
Una organización asigna 2.000 a experimentos y permite liberar hasta 50 por día UTC. El agente propone una compra y el servidor verifica la identidad del solicitante, la política y la partida vinculada. Evitar entregar secretos de pago al modelo. La ejecución queda deshabilitada mientras el programa de tarjetas no permita el caso de uso.

Si ayer quedaron 40 en la tarjeta y hoy se cargan otros 50, puede haber 90 disponibles. Para limitar exposición, calcular la recarga adicional contra el saldo actual, reservas e instrucciones en vuelo. Un límite real de consumo diario requiere capacidad del emisor.

## Qué medir
Para hitos, medí días desde la entrega hasta la decisión y revisiones devueltas. Para agentes, medí solicitudes rechazadas, exposición máxima y excepciones humanas. Compará con la aprobación manual antes de ampliar el alcance.

## Fichas de ejecución

- [[T24 - Aprobar entregables por hitos|T24 · Aprobar entregables por hitos]]
- [[T25 - Limitar la exposición de un agente|T25 · Limitar la exposición de un agente]]

## Decisiones de compañía

[[N8 - Alcance y evolución del producto|Alcance y evolución del producto]]
