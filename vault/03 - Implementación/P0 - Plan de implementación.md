---
nivel: 3
tags:
- pb/plan
---

# Plan de implementación

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / **03** / [[T00 - Ruta de trabajo|Ejecución]] · [[Mapa del proyecto.canvas|Mapa visual]]

**Dos tarjetas, una misma regla de liberación.** Sofía administra sus suscripciones y aprueba una campaña de su agencia. Al cambiar de espacio cambia el titular del dinero. La prueba debe mostrar qué se puede liberar, cuánto sigue protegido y cuánto recibió realmente cada tarjeta.

Empezá con la [[Cardo - Guía de ejecución|guía del escuadrón]] y el [[Cardo - Plan técnico|plan técnico]]. Para cerrar una tarea, el responsable entrega un resultado reproducible a quien consume su trabajo.

## Secuencia, producto y reglas

- [[P1 - Secuencia de implementación|P1 · Secuencia de implementación]]
- [[P2 - Aplicación y contratos de datos|P2 · Aplicación y contratos de datos]]
- [[P3 - Validador de presupuestos en Aiken|P3 · Validador de presupuestos en Aiken]]
- [[P4 - Tiempo, firmas y concurrencia|P4 · Tiempo, firmas y concurrencia]]

## Dinero, operación y pruebas

- [[P5 - Liquidación y tarjetas IziPay|P5 · Liquidación y tarjetas IziPay]]
- [[P6 - Libro contable y conciliación|P6 · Libro contable y conciliación]]
- [[P7 - Control de acceso y continuidad|P7 · Control de acceso y continuidad]]
- [[P8 - Ensayo del hackatón y piloto|P8 · Ensayo del hackatón y piloto]]
- [[P9 - Extensiones por hitos y agentes|P9 · Extensiones por hitos y agentes]]

## Ejemplos de control

Importes visibles en unidades ficticias. Los cargos de 1 y 6 son ejemplos del simulador. Las tarjetas empiezan vacías. La conversión es simulada en todos los modos.

| Lo que se comprueba | Personal | Empresas |
|---|---|---|
| Dinero y período | 60 de Sofía, cupo 60 por mes | 5.000 de la agencia, cupo 1.000 por semana |
| Liberación autorizada | 20 brutos | 300 brutos |
| Partida y cupo restantes | 40 protegidos y 40 de cupo | 4.700 protegidos y 700 de cupo |
| Desde el emisor simulado | 19 acreditados y 1 de cargo | 294 acreditados y 6 de cargo |
| Acción visible | Faltaría 1 para una renovación de 20. No registrar la compra | Compra de 30. Quedan 264 en tarjeta |
| Cierre por titular | 40 + 19 + 1 = 60 | 4.700 + 264 + 30 + 6 = 5.000 |

**El cupo mide permiso, no dinero adicional.** Para Empresas, sobre el mismo remanente, evaluar por separado 700, 701 y 900 sin enviar ninguna de esas tres solicitudes. Solo pasa 700. Un rechazo deja intactos la partida, el cupo, la tarjeta y el número de órdenes. Ver [[T08 - Aplicar el cupo semanal|T08]].

**Si se usa un sandbox autorizado**, registrar el neto, cargos y compra efectivamente observados. Un valor desconocido impide afirmar que el cierre está conciliado. Si el proveedor pierde la respuesta, dejar la recarga en revisión y evitar otra orden. Ver [[T17 - Cerrar el libro de Marketing|T17]].

## Cómo saber qué se demostró

- **Permiso y regla.** Repetir la evaluación fuera de la interfaz y conservar la referencia de pago si se confirmó. Intentar acceder desde un usuario ajeno.
- **Tarjeta y libro.** Repetir la misma confirmación y el evento de compra. Deben seguir existiendo una sola recarga por pago y una sola compra liquidada.
- **Relato.** Pasar [[T29 - Ensayar Personal y Empresas|T29]] antes de [[T22 - Ensayar los tres minutos|T22]]. Indicar el modo de prueba por escena. El siguiente paso comercial y la decisión de mover fondos se evalúan por separado en [[T28 - Decidir si se opera con fondos|T28]].
