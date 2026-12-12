---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Tiempo, firmas y concurrencia

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P4**

**Convención del piloto.** Usar semanas desde el lunes a las 00:00 UTC hasta el lunes siguiente, con fin excluido. Mostrar además la hora local. El servicio construye una transacción con un intervalo completamente contenido en una semana válida. Los validadores de Cardano [evalúan intervalos](https://docs.cardano.org/explore-cardano/time/).

## Límite acumulado
Derivar la semana de la ventana de validez. Si es la actual, sumar lo ya liberado. Si es posterior, iniciar el acumulado en cero una única vez. Rechazar retrocesos, saltos incompatibles con la ventana o intervalos que crucen un límite. Un proceso programado envía la operación cuando corresponde.

| Ya liberado | Nueva solicitud | Resultado para tope 1.000 |
|---:|---:|---|
| 300 | 700 | Aceptar y dejar 0 disponibles esta semana |
| 300 | 701 | Rechazar y conservar 700 disponibles |
| 300 | 900 | Rechazar y conservar la salida de 4.700 |
| 300 de la semana anterior | 900 | Aceptar en la nueva semana si hay saldo |

## Firmas y fraccionamiento
Para el ejemplo de Desarrollo, exigir dos claves distintas por encima de 500. Exactamente 500 requiere una. Dos solicitudes de 400 pasarían un umbral por operación. Si Finanzas quiere impedir ese comportamiento, debe aprobar una regla acumulativa independiente. Registrar expresamente cuál acepta.

## Dos pedidos a la vez
Dos retiros de 600 contra una partida con máximo 1.000 referencian la misma salida inicial. Al confirmarse uno, el otro requiere releer el saldo. El segundo intento supera el tope y debe rechazarse. Nunca iniciar la recarga antes de resolver la confirmación.

Para políticas compartidas, identificar la configuración con una referencia auténtica y proteger los cambios por multifirma. Una pausa de liberaciones debe preservar el rescate acordado. Revisar [[P7 - Control de acceso y continuidad|Control de acceso y continuidad]].


## Fichas de ejecución

- [[T08 - Aplicar el cupo semanal|T08 · Aplicar el cupo semanal]]
- [[T09 - Solicitar dos firmas|T09 · Solicitar dos firmas]]
- [[T11 - Resolver pedidos simultáneos|T11 · Resolver pedidos simultáneos]]
- [[T12 - Compartir y pausar políticas|T12 · Compartir y pausar políticas]]

## Decisiones de compañía

[[N6 - Por qué Cardano|Por qué Cardano]] · [[N5 - Stack y arquitectura ejecutiva|Stack y arquitectura ejecutiva]]
