---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Piloto
rol: Finanzas
depende:
- T17
---

# Procesar reintegros y reversas

[[T00 - Ruta de trabajo|Ejecución]] / [[P6 - Libro contable y conciliación|Libro contable y conciliación]] / **T18** · Piloto

Distinguir una reserva anulada de una devolución posterior al gasto.

**Responsable sugerido** · Finanzas

**Depende de** · [[T17 - Cerrar el libro de Marketing|Cerrar el libro de Marketing]]

## Procedimiento

Usar una copia del cierre de [[T17 - Cerrar el libro de Marketing|T17]] por escenario y los asientos de [[P6 - Libro contable y conciliación|P6]]. Simular eventos de prueba si falta soporte del proveedor y etiquetarlos. Comprobar titular, tarjeta, activo y vínculo con el consumo. Mantener los casos sin referencia suficiente en revisión.

## Criterios de aceptación

- [ ] Reservar 30 y anularlos devuelve el disponible al saldo anterior en ese escenario. No se crea ingreso ni gasto final.
- [ ] Tras una compra liquidada de 30, un reintegro de 10 deja gasto neto de 20. Se conserva el asiento original y se registra un movimiento compensatorio.
- [ ] Ninguna devolución altera el cupo de liberación, el capital en Cardano o el saldo del otro titular.

## Prueba de aceptación

Sobre la tarjeta de la agencia con 264 disponibles, repetir dos veces el mismo reintegro de 10. Deben quedar 274, gasto neto de 20 y un único abono. Probar además otro reintegro de 25 que supere el gasto pendiente de devolver y una referencia personal cruzada. Mantenerlos en revisión sin alterar el cierre válido ni duplicar la atribución. En sandbox sustituir 264 por el saldo observado previo.

**Variante Personal de piloto.** En una copia del escenario local, reservar y liberar 10 de los 19 de tarjeta. El disponible vuelve a 19. Luego simular otra compra de 10 y un reintegro parcial de 3 recibido dos veces. Quedan 12 disponibles y 7 de gasto neto. El cierre es 40 + 12 + 7 + 1 = 60. Esta compra independiente no representa la renovación prevista de la demo.

## Evidencia a guardar

Entregar a T20 la secuencia de reservas y excepciones con saldos antes y después. Entregar a T26 el saldo final por tarjeta, reservas pendientes e identificador del reintegro. Mantener separados el caso válido y los incidentes simulados.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T20 - Ensayar indisponibilidad y salida|Ensayar indisponibilidad y salida]] · [[T26 - Devolver el saldo de una tarjeta|Devolver el saldo de una tarjeta]]
