---
nivel: 4
tags:
- pb/tarea
estado: Índice
---

# Ruta de trabajo

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / [[P0 - Plan de implementación|Implementación]] / **04** · [[Tablero de tareas.base|Tablero]]

Empezá por [[T04 - Separar empresas y permisos|Separar empresas y permisos]] y [[T05 - Conectar wallets de prueba|Conectar wallets de prueba]] para la demo. En paralelo, prepará [[T01 - Validar el programa de IziPay|Validar el programa de IziPay]] y [[T02 - Entrevistar al comprador|Entrevistar al comprador]] para decidir si hay negocio. Los códigos sirven de referencia. Las dependencias de cada ficha determinan el orden.

## Cómo usar las fichas

El tablero toma la propiedad **estado** de cada nota. Usá Pendiente, En curso, Bloqueada o Hecha. Las casillas documentan la aceptación. Al cerrar, agregá el resultado y cambiá el estado manualmente. Las dependencias son enlaces de navegación y no bloquean automáticamente la edición.

> [!tip] Camino de la demo
> Crear la partida → validar el retiro → comprobar el límite → registrar la recarga → conciliar una compra → explicar el saldo. Si se corta la conexión, usar evidencia previa rotulada como reproducción.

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
- [[T22 - Ensayar los tres minutos|T22 · Ensayar los tres minutos]]

## Demo ampliada

- [[T09 - Solicitar dos firmas|T09 · Solicitar dos firmas]]
- [[T10 - Recuperar fondos al vencer|T10 · Recuperar fondos al vencer]]
- [[T15 - Recuperar una respuesta incierta|T15 · Recuperar una respuesta incierta]]

## Piloto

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

- [[T24 - Aprobar entregables por hitos|T24 · Aprobar entregables por hitos]]
- [[T25 - Limitar la exposición de un agente|T25 · Limitar la exposición de un agente]]


## Revisión antes de presentar

- Un pedido de 900 después de 300 debe dejar 700 disponibles en la semana. Ver [[T08 - Aplicar el cupo semanal|Aplicar el cupo semanal]].
- Una recarga incierta no se debe repetir cuando expire la clave del proveedor. Ver [[T15 - Recuperar una respuesta incierta|Recuperar una respuesta incierta]].
- Una compra pendiente recibida después de liquidar no debe volver a reservar saldo. Ver [[T16 - Registrar compras y eventos|Registrar compras y eventos]].
- Una firma sobre el destino anterior debe dejar de servir al cambiarlo. Ver [[T09 - Solicitar dos firmas|Solicitar dos firmas]].
- Un remanente de tarjeta devuelto al programa debe seguir fuera del saldo de Cardano. Ver [[T26 - Devolver el saldo de una tarjeta|Devolver el saldo de una tarjeta]].

Guías de Obsidian sobre [enlaces internos](https://help.obsidian.md/links) y [vistas de Bases](https://help.obsidian.md/bases/syntax).
