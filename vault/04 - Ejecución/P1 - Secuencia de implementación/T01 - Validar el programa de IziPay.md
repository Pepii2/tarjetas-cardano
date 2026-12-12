---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Piloto
rol: Comercial
depende: []
---

# Validar el programa de IziPay

[[T00 - Ruta de trabajo|Ejecución]] / [[P1 - Secuencia de implementación|Secuencia de implementación]] / **T01** · Piloto

Definir qué se puede vender y qué queda sujeto a un acuerdo adicional.

**Responsable sugerido** · Comercial

**Depende de** · Se puede iniciar en paralelo.

## Procedimiento

Llevar la agenda de [[N7 - Proveedor y condiciones de salida|Proveedor y condiciones de salida]] a la reunión. Separar capacidades del sandbox, contrato B2B y comportamiento observado. Para cada país registrar quién emite, quién custodia, quién responde por el saldo y qué uso permite.

## Criterios de aceptación

- [ ] Hay respuesta trazable sobre empleados, agentes y fondos de terceros.
- [ ] La cotización separa emisión, recarga, red, devoluciones y cargos por compra.

## Prueba de aceptación

Pedir el costo de dos recargas de 500 frente a una de 1.000. Un cargo fijo por operación debe aparecer dos veces en la primera opción.

## Evidencia a guardar

Matriz fechada de condiciones, dudas y responsable del seguimiento.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T03 - Calcular el margen real|Calcular el margen real]] · [[T21 - Comparar rutas de conversión|Comparar rutas de conversión]] · [[T25 - Limitar la exposición de un agente|Limitar la exposición de un agente]]
