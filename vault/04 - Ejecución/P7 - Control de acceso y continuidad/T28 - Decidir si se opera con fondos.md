---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Piloto
rol: Dirección
depende:
- T21
- T23
- T27
---

# Decidir si se opera con fondos

[[T00 - Ruta de trabajo|Ejecución]] / [[P7 - Control de acceso y continuidad|Control de acceso y continuidad]] / **T28** · Piloto

Decidir si una modalidad puede pasar de pruebas a un piloto limitado con capital del titular. Evaluar **Personal y Empresas por separado** según la [[Acta fundacional de Cardo v1.0#Hackatón, MVP y futuro de la compañía|respuesta 97 del acta]]. Un piloto pago de software puede continuar sin activar tarjetas reales.

**Responsable sugerido** · Dirección

**Depende de** · [[T21 - Comparar rutas de conversión|Comparar rutas de conversión]] · [[T23 - Validar un cierre con el cliente|Validar un cierre con el cliente]] · [[T27 - Revisar permisos y contratos|Revisar permisos y contratos]]

## Procedimiento

Abrir una evaluación por línea, país, programa, ruta y versión. De T23 tomar únicamente la evidencia de la modalidad evaluada. No esperar un cierre empresarial para evaluar Personal ni usar entrevistas personales para aprobar Empresas.

## Matriz de decisión

Cada celda es una condición por demostrar. Para cada una registrar resultado, fecha, responsable, evidencia y vigencia. Sin evidencia suficiente, la línea permanece en pruebas.

| Condición | Personal | Empresas |
|---|---|---|
| Demanda en T23 | Cinco personas únicas repiten en semanas distintas y al menos una acepta una oferta de precio | Dos agencias dispuestas a pagar con precio y fecha. Al menos un cierre comparable más rápido |
| Programa y titularidad en T01 | Acuerdo para el titular adulto y su propio dinero, incluida la devolución | Acuerdo para la organización y empleados autorizados con capital propio. Excluir fondos ajenos |
| Costos en T03 y T21 | Margen positivo con costo total cotizado de la cuenta personal | Margen positivo con costos de las tarjetas y soporte de la agencia |
| Recuperación en T20 y T27 | Recuperación probada por el titular, saldo privado aislado y devolución documentada | Firmantes de respaldo, rotación y rescate ensayados. T09 verifica doble firma acumulativa |

**Evidencia adicional** · [[T01 - Validar el programa de IziPay|T01 · Programa]] · [[T03 - Calcular el margen real|T03 · Margen]] · [[T20 - Ensayar indisponibilidad y salida|T20 · Recuperación]] · [[T09 - Solicitar dos firmas|T09 · Solo Empresas]]

**Requisitos comunes, acreditados por modalidad**

- Revisión profesional local del flujo, responsables de identidad, cumplimiento, reclamos, custodia y restitución. Confirmar la habilitación de cada contraparte para el uso previsto.
- Ruta financiada por el titular, con cotización vigente, confirmaciones, neto mínimo, demoras y salida ante fallas. Cero anticipos propios de Cardo.
- Dictamen externo de T27 sobre la versión candidata, incluida la asociación entre intención, tarjeta y acreditación.
- Participantes, plazo, importes máximos por operación, por titular y en total, límite de pérdida, responsables de incidentes y condiciones de suspensión y reapertura definidos por escrito.

## Criterios de aceptación

- [ ] La decisión indica línea, país, versión y resultado. Se distingue «seguir en pruebas» de «piloto acotado aprobado por Dirección».
- [ ] Una aprobación tiene respaldo humano documentado, límites y vencimiento. Un bloqueo identifica responsable, prueba faltante y fecha de revisión.
- [ ] El simulacro de suspensión conserva la recuperación, detiene nuevas cargas afectadas y deja cada diferencia asignada.

## Prueba de aceptación

Simular una recarga sin confirmación del emisor y una ruta de salida indisponible. Verificar que el equipo sabe suspender, registrar y comunicar la incidencia. Después retirar la evidencia de T09 del expediente de prueba. Empresas debe quedarse en pruebas y la evaluación de Personal debe conservar su resultado independiente.

## Evidencia a guardar

Registro privado de la decisión por línea y resumen anonimizado para el siguiente equipo. Incluir qué cambió, qué sigue bloqueado y qué vence primero. Reabrir la evaluación ante un cambio de país, programa, uso, riesgo o versión relevante. Cerrar esta ficha registra una decisión y no autoriza a un agente a mover dinero.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T00 - Ruta de trabajo|Revisar la siguiente prioridad]]
