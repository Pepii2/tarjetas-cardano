---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Expansión
rol: Producto
depende:
- T09
- T10
- T23
---

# Aprobar entregables por hitos

[[T00 - Ruta de trabajo|Ejecución]] / [[P9 - Extensiones por hitos y agentes|Extensiones por hitos y agentes]] / **T24** · Expansión

Ensayar en Cardo Empresas la aceptación humana de una versión de un entregable. Usar una partida ficticia sin transferir dinero al proveedor. Esta investigación queda fuera del hackatón y del piloto base.

**Responsable sugerido** · Producto

**Depende de** · [[T09 - Solicitar dos firmas|Solicitar dos firmas]] · [[T10 - Recuperar fondos al vencer|Recuperar fondos al vencer]] · [[T23 - Validar un cierre con el cliente|Validar un cierre con el cliente]]

## Procedimiento

Partir del caso de agencia de T23. Vincular el identificador del entregable, su huella, versión, revisor, beneficiario, importe y vencimiento al acuerdo de prueba. Mantener el documento en privado. Separar la firma que acepta el trabajo de las firmas de tesorería exigidas por el acumulado. Registrar quién resuelve el rechazo o la disputa y bloquear la liberación mientras esa decisión esté pendiente.

## Criterios de aceptación

- [ ] Solo el revisor autorizado puede aprobar la versión vigente.
- [ ] La aprobación anterior no habilita un documento reemplazado.
- [ ] La firma de aceptación no sustituye las autorizaciones financieras. Un caso disputado o vencido no admite una liberación ordinaria.

## Prueba de aceptación

Aprobar A sin ejecutar la salida. Sustituirla por B y presentar la firma anterior. Esperar rechazo. Aceptar B, reunir las autorizaciones requeridas y repetir el pedido dos veces. Debe quedar una sola liberación de prueba. En otro ensayo, dejar vencer el acuerdo y comprobar el rescate previsto.

## Evidencia a guardar

Entregar a Producto el registro de versiones, el tiempo de aprobación frente al método manual y la prueba de una única salida. Registrar si el proveedor requiere honorarios o presupuesto para compras. Reabrir [[T28 - Decidir si se opera con fondos|T28]] para el uso específico antes de plantear pagos reales.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T00 - Ruta de trabajo|Revisar la siguiente prioridad]]
