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

Liberar una partida a un proveedor tras aceptación explícita de una versión.

**Responsable sugerido** · Producto

**Depende de** · [[T09 - Solicitar dos firmas|Solicitar dos firmas]] · [[T10 - Recuperar fondos al vencer|Recuperar fondos al vencer]] · [[T23 - Validar un cierre con el cliente|Validar un cierre con el cliente]]

## Procedimiento

Vincular el identificador del entregable, su huella, revisor y monto al acuerdo. Guardar el documento privado. Definir cómo se resolverán disputas y qué sucede ante vencimiento.

## Criterios de aceptación

- [ ] Solo el revisor autorizado puede aprobar la versión vigente.
- [ ] La aprobación anterior no habilita un documento reemplazado.

## Prueba de aceptación

Aprobar versión A y presentar B con la firma anterior. El contrato debe rechazar la sustitución. Repetir con aprobación válida para B.

## Evidencia a guardar

Registro de versiones y prueba de una sola liberación.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T00 - Ruta de trabajo|Revisar la siguiente prioridad]]
