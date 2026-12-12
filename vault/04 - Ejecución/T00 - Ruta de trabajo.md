---
nivel: 4
tags:
- pb/tarea
estado: Índice
---

# Ruta de trabajo

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / [[P0 - Plan de implementación|Implementación]] / **04** · [[Tablero de tareas.base|Tablero]]

Para lanzar el equipo, abrí la [[Cardo - Guía de ejecución|guía de ejecución]]. El [[Cardo - Plan técnico|plan técnico]] fija la meta y [[P1 - Secuencia de implementación|P1]] marca el reloj. Hay **12 tareas de demo, 3 ampliaciones, 12 de piloto y 2 de expansión**. Los números identifican fichas y las dependencias indican el orden de integración.

Para el hackatón, [[H7 - Plan de acción del MVP|H7]] agrupa las pruebas de estas fichas en historias de usuario. [[H8 - Trabajo en paralelo|H8]] muestra quién necesita cada resultado y cuándo coordinar la entrega.

## Qué puede arrancar en paralelo

| Recorrido | Trabajo | Cuándo se acepta |
|---|---|---|
| Ingeniería A | T05 → T06 → T07 → T08 | Dos partidas, liberaciones de 20 y 300 y prueba del cupo sobre la misma sucesora de Empresas |
| Ingeniería B | T04 → T13 | El servidor rechaza cruces y se acredita una emisión desde Cardo por espacio en el sandbox autorizado |
| Integración y libro | T07 + T13 → T14 → T16 → T17 | Las dos órdenes son únicas y el libro explica un cierre por titular |
| Producto y presentación | T08 + T17 → T19 → T29 → T22 | Con la misma versión se prueban ambos perfiles y se ensaya tres veces |

El equipo puede construir sobre los datos de [[P2 - Aplicación y contratos de datos|P2]] mientras espera las integraciones. Para los requisitos completos, abrí la ficha correspondiente. T01 y T02 permiten preparar la investigación comercial en paralelo, fuera de las 12 tareas del hackatón.

## Cómo usar las fichas

El tablero toma la propiedad **estado** de cada nota. El coordinador la actualiza manualmente. Las dependencias ayudan a ordenar el trabajo y no bloquean la edición.

- **Pendiente** cuando solo existe la especificación. **En curso** al asignar responsable y versión de trabajo.
- **Bloqueada** si falta una prueba indispensable. Registrar qué se logró, quién resuelve el bloqueo y cómo repetirlo.
- **Hecha** cuando el receptor verifica los criterios. Consignar el modo demostrado. Un simulador acredita únicamente el alcance que la ficha permite probar así.

Para fichas de piloto compartidas, registrar el resultado de Personal y de Empresas por separado. Si queda una línea sin evaluar, dejarlo visible. La decisión de cada una se toma en T28 con sus propias evidencias. Guardar comprobantes y datos sensibles fuera de la bóveda pública.

> [!tip] Qué recortar
> Si se acaba el tiempo, preservá los dos perfiles, la prueba del cupo y el cierre. Una reproducción previa se identifica con fecha y modo. Las ampliaciones se evalúan después del recorrido central.

## Demo

- [[T04 - Separar empresas y permisos|T04 · Separar empresas y permisos]]
- [[T05 - Conectar wallets de prueba|T05 · Conectar wallets de prueba]]
- [[T06 - Distribuir la tesorería de prueba|T06 · Distribuir la tesorería de prueba]]
- [[T07 - Liberar 300 y proteger el remanente|T07 · Liberar 300 y proteger el remanente]]
- [[T08 - Aplicar el cupo semanal|T08 · Aplicar el cupo semanal]]
- [[T13 - Emitir una tarjeta en sandbox|T13 · Emitir una tarjeta en sandbox]]
- [[T14 - Conectar la liberación con la recarga|T14 · Conectar la liberación con la recarga]]
- [[T16 - Registrar compras y eventos|T16 · Registrar compras y eventos]]
- [[T17 - Cerrar el libro de Marketing|T17 · Cerrar el libro de Marketing]]
- [[T19 - Mostrar el panel de Finanzas|T19 · Mostrar el panel de Finanzas]]
- [[T29 - Ensayar Personal y Empresas|T29 · Ensayar Personal y Empresas]]
- [[T22 - Ensayar los tres minutos|T22 · Ensayar los tres minutos]]

## Demo ampliada

Se preparan después del corte mínimo. T10 y T15 alimentan las pruebas de recuperación del piloto. T09 es una condición adicional para Empresas al evaluar T27 y T28.

- [[T09 - Solicitar dos firmas|T09 · Solicitar dos firmas]]
- [[T10 - Recuperar fondos al vencer|T10 · Recuperar fondos al vencer]]
- [[T15 - Recuperar una respuesta incierta|T15 · Recuperar una respuesta incierta]]

## Piloto

Dirección recibe tres entregas para T28. Finanzas aporta ruta y margen en T21, Marketing evidencia de uso y precio en T23, y Operaciones la revisión independiente y los permisos en T27. Revisar cada línea por separado. Una decisión de seguir en pruebas también es un resultado válido.

- [[T01 - Validar el programa de IziPay|T01 · Validar el programa de IziPay]]
- [[T02 - Entrevistar al comprador|T02 · Entrevistar al comprador]]
- [[T03 - Calcular el margen real|T03 · Calcular el margen real]]
- [[T11 - Resolver pedidos simultáneos|T11 · Resolver pedidos simultáneos]]
- [[T12 - Compartir y pausar políticas|T12 · Compartir y pausar políticas]]
- [[T18 - Procesar reintegros y reversas|T18 · Procesar reintegros y reversas]]
- [[T20 - Ensayar indisponibilidad y salida|T20 · Ensayar indisponibilidad y salida]]
- [[T21 - Comparar rutas de conversión|T21 · Comparar rutas de conversión]]
- [[T23 - Validar un cierre con el cliente|T23 · Validar un cierre con el cliente]]
- [[T26 - Devolver el saldo de una tarjeta|T26 · Devolver el saldo de una tarjeta]]
- [[T27 - Revisar permisos y contratos|T27 · Revisar permisos y contratos]]
- [[T28 - Decidir si se opera con fondos|T28 · Decidir si se opera con fondos]]

## Expansión

Primero investigar hitos con aprobación humana. Los agentes de T25 serían usuarios del producto y son distintos del equipo que lo construye.

- [[T24 - Aprobar entregables por hitos|T24 · Aprobar entregables por hitos]]
- [[T25 - Limitar la exposición de un agente|T25 · Limitar la exposición de un agente]]


## Pruebas de regresión por etapa

- En la demo, 700 pasa y 701 y 900 fallan después de liberar 300. Las tres evaluaciones conservan 700 de cupo. Ver [[T08 - Aplicar el cupo semanal|Aplicar el cupo semanal]].
- La tarjeta personal de la simulación recibe 19 y advierte que falta 1 para renovar. Cambiar de espacio y volver conserva su saldo. Ver [[T29 - Ensayar Personal y Empresas|T29]].
- Una recarga incierta no se debe repetir cuando expire la clave del proveedor. Ver [[T15 - Recuperar una respuesta incierta|Recuperar una respuesta incierta]].
- Una compra pendiente recibida después de liquidar no debe volver a reservar saldo. Ver [[T16 - Registrar compras y eventos|Registrar compras y eventos]].
- Una firma sobre el destino anterior debe dejar de servir al cambiarlo. Ver [[T09 - Solicitar dos firmas|Solicitar dos firmas]].
- Un remanente de tarjeta devuelto al programa debe seguir fuera del saldo de Cardano. Ver [[T26 - Devolver el saldo de una tarjeta|Devolver el saldo de una tarjeta]].

Guías de Obsidian sobre [enlaces internos](https://help.obsidian.md/links) y [vistas de Bases](https://help.obsidian.md/bases/syntax).
