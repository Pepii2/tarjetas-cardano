---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Expansión
rol: Integración
depende:
- T01
- T08
- T12
- T23
---

# Limitar la exposición de un agente

[[T00 - Ruta de trabajo|Ejecución]] / [[P9 - Extensiones por hitos y agentes|Extensiones por hitos y agentes]] / **T25** · Expansión

Ensayar únicamente propuestas de gasto de un agente ficticio de Cardo Empresas. Se requiere un comprador y un caso concreto de T23. El equipo que desarrolla Cardo no recibe facultad para operar tarjetas.

**Responsable sugerido** · Integración

**Depende de** · [[T01 - Validar el programa de IziPay|Validar el programa de IziPay]] · [[T08 - Aplicar el cupo semanal|Aplicar el cupo semanal]] · [[T12 - Compartir y pausar políticas|Compartir y pausar políticas]] · [[T23 - Validar un cierre con el cliente|Validar un cierre con el cliente]]

## Procedimiento

Usar una partida aislada y una delegación revocable. Reutilizar la lógica acumulativa de T08 en una ventana diaria UTC específica de esta prueba. Calcular por separado el cupo bruto restante y la exposición neta. Incluir tránsito y reservas sin contarlos dos veces. Si los datos están desactualizados, detener la propuesta. Una persona revisa y autoriza en el simulador. El modelo no recibe credenciales.

## Criterios de aceptación

- [ ] Con saldo 40 y exposición máxima 50, el neto adicional es como máximo 10. El bruto, incluidos costos, debe caber en el cupo de liberación restante.
- [ ] Una solicitud revocada o repetida no produce otra orden.

## Prueba de aceptación

Probar saldo 40 más 10 en tránsito. La siguiente solicitud debe dejar exposición en 50 y no emitir orden adicional. Sin tránsito, pedir 10 netos con 1 de costo y solo 10 de cupo bruto. Rechazar esa cotización porque exige 11. Revocar el permiso durante la espera y comprobar que la confirmación posterior queda invalidada.

## Evidencia a guardar

Entregar a Producto propuestas, intervenciones humanas, exposición máxima y motivo de cada rechazo. Mantener desactivada la ejecución real hasta contar con autorización específica del proveedor, revisión del nuevo alcance y decisión independiente en [[T28 - Decidir si se opera con fondos|T28]].

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T00 - Ruta de trabajo|Revisar la siguiente prioridad]]
