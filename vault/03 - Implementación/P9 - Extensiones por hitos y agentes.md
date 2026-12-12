---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Extensiones por hitos y agentes

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P9**

**Investigación posterior para Cardo Empresas.** Requiere un cierre de agencia sin diferencias inexplicadas, un comprador identificable y un problema documentado en [[T23 - Validar un cierre con el cliente|T23]]. No bloquea la demo de doce horas ni el piloto inicial de ninguna línea. Los agentes que preparan el proyecto no son los agentes de compra de T25.

Primero validar la aceptación humana de entregables con una agencia. Solo investigar agentes de compra si hay un caso adicional concreto. Trabajar con datos ficticios y órdenes simuladas. Antes de ampliar el uso real, revisar permisos del programa, beneficiarios, costos, seguridad y condiciones de salida con una nueva evaluación de [[T28 - Decidir si se opera con fondos|T28]] para el alcance ampliado.

## Proveedores por hitos
Crear una partida por entregable con monto, vencimiento, clave del revisor y beneficiario. Guardar el documento fuera de cadena y vincular una referencia verificable de su versión. Una firma expresa la aceptación del revisor. El contrato puede validar la firma, pero no puede evaluar por sí mismo la calidad de un diseño.

Definir anticipadamente qué pasa ante rechazo, nueva versión, disputa y falta de revisión. Si hay una controversia abierta, usar la vía acordada por las partes. Una tarjeta solo aporta valor si el proveedor necesita un presupuesto de compras. Para honorarios evaluar pago directo.

## Agente con cupo diario
En un ejemplo aislado se ensaya un tope de liberación bruta de 50 por día UTC y, por separado, una exposición máxima de 50. El agente propone una compra. El servicio comprueba la delegación vigente, el titular, la política y la partida. Un humano conserva la autorización. El modelo no recibe claves, datos de pago ni facultad de ordenar la recarga.

Si ayer quedaron 40 en la tarjeta y hoy se cargan otros 50, puede haber 90 disponibles. Para limitar exposición, calcular la recarga adicional contra el saldo actual, reservas e instrucciones en vuelo. Un límite real de consumo diario requiere capacidad del emisor.

## Qué medir
Para hitos, medí días desde la entrega hasta la decisión y revisiones devueltas. Para agentes, medí solicitudes rechazadas, exposición máxima y excepciones humanas. Compará con la aprobación manual antes de ampliar el alcance.

Si el comprador no identifica ahorro ni riesgo evitado, devolver el caso a Producto. Para una API de terceros, esperar tres integraciones reales que repitan el mismo recorrido según las [[Acta fundacional de Cardo v1.0#Hackatón, MVP y futuro de la compañía|decisiones 98 y 99]].

## Fichas de ejecución

- [[T24 - Aprobar entregables por hitos|T24 · Aprobar entregables por hitos]]
- [[T25 - Limitar la exposición de un agente|T25 · Limitar la exposición de un agente]]

## Decisiones de compañía

[[N8 - Alcance y evolución del producto|Alcance y evolución del producto]]
