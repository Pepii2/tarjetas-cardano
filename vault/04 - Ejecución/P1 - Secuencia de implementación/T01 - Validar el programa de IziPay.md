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

1. Preparar la [[N7 - Proveedor y condiciones de salida|matriz de condiciones]] para Argentina. Identificar al titular personal y a la agencia con fondos propios por separado. Incluir vigencia y alcance de la evidencia. El agente entrega el borrador al fundador para cualquier contacto externo.
2. Contrastar el acuerdo comercial, el permiso de sandbox y la observación técnica. Registrar las tres fuentes por separado. Una demostración local solo verifica la lógica de Cardo.
3. Cotizar una recarga personal de 20 brutos y comparar una empresarial de 1.000 netos con dos de 500 netos. Identificar cargos mínimos, porcentaje, costo fijo, conversión y quién cubre los desvíos. Conservar «pendiente» si falta algún dato.

## Criterios de aceptación

- [ ] La matriz cubre país, titulares, usos, verificación, contrapartes, separación de saldos, tarifas y salida. Identifica los casos excluidos.
- [ ] Cada modalidad tiene un dictamen independiente y responsable. Un permiso personal no habilita Empresas.
- [ ] Los conceptos pendientes impiden usar una tarifa como definitiva. La demo puede continuar sin esta validación.

## Prueba de aceptación

En un ejemplo con costo fijo por recarga deben computarse dos cargos fijos para dos operaciones y uno para la operación única. Si se elimina la evidencia de uso corporativo, Empresas vuelve a «pendiente» y no se propone operar con esa línea. Personal conserva su evaluación.

## Evidencia a guardar

Entregar a T03 y T21 una matriz fechada por producto con netos previstos, comprobantes de origen, faltantes y próxima revisión. Mantener contratos y precios confidenciales fuera de la web. T25 sigue condicionado a permiso específico para agentes.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T03 - Calcular el margen real|Calcular el margen real]] · [[T21 - Comparar rutas de conversión|Comparar rutas de conversión]] · [[T25 - Limitar la exposición de un agente|Limitar la exposición de un agente]]
