---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Finanzas
depende:
- T14
- T16
---

# Cerrar el libro de Marketing

[[T00 - Ruta de trabajo|Ejecución]] / [[P6 - Libro contable y conciliación|Libro contable y conciliación]] / **T17** · Demo

Cerrar por separado las suscripciones personales y la campaña de la agencia. Usar [[P6 - Libro contable y conciliación|P6]] para asientos y [[P2 - Aplicación y contratos de datos|P2]] para nombres de campos y centésimos.

**Responsable sugerido** · Finanzas

**Depende de** · [[T14 - Conectar la liberación con la recarga|Conectar la liberación con la recarga]] · [[T16 - Registrar compras y eventos|Registrar compras y eventos]]

## Procedimiento

1. Emparejar T14 y T16 con la referencia de liberación, la salida de pago, la tarjeta y el comprobante de recarga. Separar titulares desde la lectura hasta el informe.
2. Registrar cada hecho una sola vez. La solicitud rechazada de 900 y la evaluación de 700 no generan movimientos. Mantener la próxima renovación personal como previsión.
3. Comparar libro, comprobantes y saldo observado. Usar los cargos efectivos en sandbox y los ejemplos de P6 en el simulador local. Conservar ambos modos de prueba y la marca de conversión simulada.

## Criterios de aceptación

- [ ] En el caso local, Personal conserva 4.000 de cupo, registra 2.000 brutos, 100 de costo y 1.900 de saldo en centésimos. Ante una renovación de 2.000, el faltante es 100.
- [ ] Empresas conserva 470.000 en la partida y 70.000 de cupo. Con el costo ilustrativo de 600 y una compra de 3.000, quedan 26.400 en tarjeta. Ambos cierres locales tienen diferencia cero.
- [ ] En sandbox se calcula con cifras observadas. Si el neto varía, el saldo y el aviso se ajustan. Cada moneda balancea por separado y los comprobantes coinciden con el titular.
- [ ] Una falta de evidencia impide declarar conciliada la orden aunque el importe en tránsito explique la diferencia.

## Prueba de aceptación

Reprocesar el mismo historial y comparar cantidad de asientos y saldos. En una copia local bajar únicamente el saldo observado empresarial de 26.400 a 26.300. Esperar `differenceMinor = 100`, estado en revisión y Personal sin cambios. No inventar una comisión.

## Evidencia a guardar

Entregar a T19 dos cierres de prueba en el formato de P2 con importe inicial, cupo, neto, gasto, saldo, diferencia, hora y referencias opacas. Entregar a T18 el comprobante original de la compra final y una copia del cierre para ensayos aislados.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T18 - Procesar reintegros y reversas|Procesar reintegros y reversas]] · [[T19 - Mostrar el panel de Finanzas|Mostrar el panel de Finanzas]]
