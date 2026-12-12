---
nivel: 2
tags:
- pb/compania
estado: Propuesta
---

# Ingresos y economía por cliente

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / **N4**

> [!important] Hipótesis vigente para Cardo
> El [[Cardo - Plan financiero|plan financiero]] prueba USD 4 mensuales por titular personal y USD 99 por organización, con 0 % de comisión propia por volumen. Cada cliente acepta por separado los costos externos cotizados. Los abonos cubren el software para una tarjeta personal o hasta cinco corporativas.

## Ficha mensual por cuenta

Anotar línea, mes, cantidad de tarjetas, número de recargas y volumen. Registrar por separado abono efectivamente cobrado neto de devoluciones, atención e infraestructura atribuibles, costos externos absorbidos y horas comerciales. El capital procesado y los costos trasladados al cliente quedan fuera del ingreso propio de este cálculo.

1. **Contribución** = abono neto − costo directo de servicio − cargos externos absorbidos.
2. **Margen** = contribución / abono neto. Sin abono positivo, marcar «sin ingreso» y conservar los costos.
3. **Costo de adquisición** = gasto del canal más horas comerciales valorizadas, dividido por altas pagas de esa línea y cohorte. Sin altas pagas, informar gasto y cero conversiones.
4. **Meses de recupero** = adquisición / contribución mensual positiva. Con contribución nula o negativa, el canal no recupera su inversión bajo esos supuestos.

## Pruebas de sensibilidad

Los montos siguientes son hipótesis mensuales en USD. El costo de servicio se mantiene en 1,50 por persona y 20 por empresa. Para medir riesgo, simular cargos que el cliente termina sin cubrir.

| Caso | Volumen | Absorbe Cardo | Contribución | Decisión |
|---|---:|---:|---:|---|
| Personal con costos trasladados | 300 | 0 | 2,50 | 62,5 % de margen |
| Personal en el umbral | 300 | 0,10 | 2,40 | 60 % exacto |
| Personal absorbiendo 1 % | 300 | 3 | −0,50 | Revisar precio o ruta |
| Empresas con costos trasladados | 10.000 | 0 | 79 | 79,8 % de margen |
| Empresas en el umbral | 10.000 | 19,60 | 59,40 | 60 % exacto |
| Empresas absorbiendo 1 % | 10.000 | 100 | −21 | Revisar precio o ruta |

En Personal basta absorber 0,11 adicionales para caer por debajo del margen objetivo. En Empresas, una sexta tarjeta requiere una nueva propuesta. Probar USD 299 y desde USD 999 solo si crecen las necesidades de soporte, controles o informes.

## Comparación histórica

El modelo anterior cobraba 99 + 0,5 % del volumen y absorbía un costo variable del 1 %. Con 20 de costo fijo directo, dejaba 29 a volumen 10.000 y llegaba a cero en 15.800. La [[Acta fundacional de Cardo v1.0#Modelo de negocio, ingresos y crecimiento|decisión 76]] lo retiró. Conservarlo solo para comparar escenarios.

## Traspaso a Finanzas

[[T03 - Calcular el margen real|T03]] recibe de [[T01 - Validar el programa de IziPay|T01]] la ficha con fuente, fecha y vigencia de cada tarifa. Mantener el costo desconocido como «pendiente». El análisis compara el desembolso total del cliente y la contribución de Cardo. Si falta una tarifa que podría quedar a cargo de Cardo, registrar el máximo absorbible y mantener abierta la decisión.

## Del planteo a la implementación

[[P1 - Secuencia de implementación|Secuencia de implementación]] · [[P5 - Liquidación y tarjetas IziPay|Liquidación y tarjetas IziPay]] · [[P6 - Libro contable y conciliación|Libro contable y conciliación]]
