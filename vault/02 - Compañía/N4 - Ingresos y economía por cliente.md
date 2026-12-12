---
nivel: 2
tags:
- pb/compania
estado: Propuesta
---

# Ingresos y economía por cliente

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / **N4**

**Precio de prueba.** Cotizar USD 99 al mes por organización y 0,5 % sobre capital efectivamente liquidado. La comisión es una hipótesis para entrevistar clientes. Antes de facturar hay que pactar la base, el tratamiento de devoluciones y qué costos absorbe cada parte.

## Reconstrucción del escenario original
Con USD 10.000 liquidados por cuenta, la comisión vale USD 50 y el ingreso mensual por cuenta suma USD 149. El volumen liquidado es capital del cliente. Solo la suscripción y las comisiones propias entran en esta cuenta de ingresos.

| Cuentas activas | Volumen mensual USD | Suscripción USD | Variable USD | Total mensual USD |
|---:|---:|---:|---:|---:|
| 10 | 100.000 | 990 | 500 | 1.490 |
| 100 | 1.000.000 | 9.900 | 5.000 | 14.900 |
| 500 | 5.000.000 | 49.500 | 25.000 | 74.500 |

Con 500 cuentas constantes durante doce meses se obtienen USD 894.000 brutos. Solo USD 594.000 corresponderían a la suscripción anualizada. El resto depende del uso.

## Cuánto costo se puede absorber
Escenario didáctico por mes con USD 20 de costo directo fijo por cliente. Agrupá en la tasa efectiva los cargos variables que asume la compañía. Incluí conversión, red, recarga y fricción cambiaria sin contar dos veces una tarifa trasladada.

| Tasa absorbida | Costo sobre 10.000 | Contribución tras USD 20 fijos |
|---:|---:|---:|
| 0,30 % | 30 | 99 |
| 1,00 % | 100 | 29 |
| 1,50 % | 150 | −21 |

A este volumen, el punto de equilibrio directo es **1,29 %** porque quedan USD 129 para cubrir costos variables. Falta cubrir el equipo, adquisición, impuestos y otros gastos generales. Si el costo porcentual absorbido supera el 0,5 %, cada dólar adicional de volumen reduce la contribución a igual abono.

## Decisión comercial
Compará una tarifa plana con costos externos detallados frente a una cotización que absorba esos costos. En ambas, mostrá cuánto paga el cliente por acreditar USD 1.000 netos. Sumá emisión, cantidad de recargas y costo del capital inmovilizado. Pedí al proveedor las tarifas de [[T01 - Validar el programa de IziPay|Validar el programa de IziPay]] y recalculá en [[T03 - Calcular el margen real|Calcular el margen real]].


## Del planteo a la implementación

[[P1 - Secuencia de implementación|Secuencia de implementación]] · [[P5 - Liquidación y tarjetas IziPay|Liquidación y tarjetas IziPay]] · [[P6 - Libro contable y conciliación|Libro contable y conciliación]]
