---
nivel: 2
tags:
- pb/compania
estado: Propuesta
---

# Pitch y demostración

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / **N1**

**Delegá un presupuesto sin entregar las llaves de la tesorería.** Esa es la frase de apertura para una empresa que ya tiene stablecoins.

## Pitch de 30 segundos
Una agencia necesita financiar campañas de sus equipos sin adelantarles todo el presupuesto mensual. Con Programmable Budgets, Finanzas separa los fondos en Cardano, fija límites y autoriza qué parte puede salir cada semana. El equipo recibe saldo en una tarjeta virtual. Al cierre, Finanzas puede seguir cada liberación hasta la recarga y la compra. El saldo que quedó en el contrato tiene una vía de recuperación definida por la empresa.

## Frente al jurado
Abrí con una pregunta. «Si Marketing tiene 5.000 asignados, ¿quién impide que retire hoy el presupuesto de todo el mes?». Mostrá el saldo real de prueba, liberá 300 y pedí otros 900. Salí de la interfaz. Intentá validar esa segunda operación directamente contra el contrato. El límite semanal de 1.000 debería mantenerse y quedarían 4.700 en el presupuesto.

Mostrá el identificador de la primera salida y el evento de compra del sandbox uno al lado del otro. Señalá en qué punto se simula la conversión. Cerrá con la vía de recuperación para el cliente y la invitación a probar un cierre semanal.

## Cómo responder objeciones
- **¿Por qué no una planilla?** La planilla muestra la política. El validador puede impedir que salgan fondos por encima de ella incluso si alguien omite la interfaz.
- **¿Qué pasa si el emisor cae?** La parte aún bloqueada conserva sus reglas. La parte transferida queda sujeta a liquidación, soporte y conciliación.
- **¿Me garantizan que solo van a gastar en publicidad?** El alcance inicial limita cuánto sale. El proveedor tendría que confirmar el bloqueo preventivo por comercio.

## Cierre en inglés
> Give teams a weekly budget while the company keeps control of the remaining treasury. We enforce release limits on Cardano and reconcile approved funding with virtual card activity. Today we’re showing the contract on a test network and the card flow in a sandbox.

Pasá a [[N2 - Cliente y proceso de venta|Cliente y proceso de venta]] para adaptar el discurso al comprador y a [[N4 - Ingresos y economía por cliente|Ingresos y economía por cliente]] para defender el precio.


## Del planteo a la implementación

[[P1 - Secuencia de implementación|Secuencia de implementación]] · [[P3 - Validador de presupuestos en Aiken|Validador de presupuestos en Aiken]] · [[P8 - Ensayo del hackatón y piloto|Ensayo del hackatón y piloto]]
