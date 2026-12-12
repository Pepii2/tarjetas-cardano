---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Tiempo, firmas y concurrencia

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P4**

**Para la demo, una ventana fija vigente por titular y una firma autorizada por operación.** El servidor calcula las fechas del ensayo al preparar los datos. El validador comprueba que el intervalo propuesto cae completamente dentro de la ventana de la partida.

## Ventanas y cupos

| Perfil | Inicio UTC incluido | Fin UTC excluido | Tope bruto |
|---|---|---|---:|
| Personal | Primer día del mes a las 00:00 | Primer día del mes siguiente a las 00:00 | 60 |
| Empresas | Lunes a las 00:00 | Lunes siguiente a las 00:00 | 1.000 |

Mostrar también la hora local. Registrar instante de referencia, inicio y fin para que el equipo pueda reproducir el caso. Un intervalo vacío, sin límites o que cruza el cierre se rechaza. Si cambia la semana durante el ensayo, preparar otro juego de datos de prueba válido, conservando las evidencias anteriores.

El cupo restante es el máximo menos el acumulado bruto confirmado. El capital sigue su propia cuenta. Tras liberar 300 de 5.000, una agencia conserva 4.700 en la partida y puede liberar hasta 700 en esa ventana. La tarifa de recarga no cambia el acumulado. La terna 700, 701 y 900 se prueba en [[P3 - Validador de presupuestos en Aiken|P3]] sin enviar retiros.

## Reglas posteriores a la demo

**Renovación.** El primer movimiento de una ventana posterior inicia el acumulado de ese período una sola vez. Validar la transición temporal en cadena y rechazar retrocesos. El cupo vencido no se acumula. La tarjeta conserva su saldo. El vencimiento de la partida y el cambio de ventana son eventos distintos.

**Doble firma acumulada.** Primero se evalúa el tope absoluto. Luego se exige una segunda firma distinta si el acumulado resultante supera el umbral reforzado. Para probarlo fuera de la demo, usá tope de 2.000 y umbral de 1.000. Dos retiros de 600 llevan el acumulado a 1.200. El segundo exige dos firmas. Con el tope habitual de 1.000 se rechaza incluso con ambas firmas. Ver [[T09 - Solicitar dos firmas|T09]].

**Concurrencia.** Dos retiros de 600 contra la misma salida de prueba con acumulado cero no pueden ocupar el mismo cupo de 1.000. Al confirmarse uno, releer la salida vigente. El segundo excede los 400 restantes. Si otro pedido todavía cabe, reconstruir el cuerpo y obtener nuevas firmas. Ver [[T11 - Resolver pedidos simultáneos|T11]].

**Cambio de política.** Invalidar solicitudes sin ejecutar que usen reglas sustituidas. Las ya confirmadas conservan su versión para conciliar. Una pausa debe preservar la vía de rescate prevista en [[P7 - Control de acceso y continuidad|P7]].

Referencia sobre [intervalos de validez en Cardano](https://docs.cardano.org/explore-cardano/time/).

## Fichas de ejecución

- [[T08 - Aplicar el cupo semanal|T08 · Aplicar el cupo semanal]]
- [[T09 - Solicitar dos firmas|T09 · Solicitar dos firmas]]
- [[T11 - Resolver pedidos simultáneos|T11 · Resolver pedidos simultáneos]]
- [[T12 - Compartir y pausar políticas|T12 · Compartir y pausar políticas]]

## Decisiones de compañía

[[N6 - Por qué Cardano|Por qué Cardano]] · [[N5 - Stack y arquitectura ejecutiva|Stack y arquitectura ejecutiva]]
