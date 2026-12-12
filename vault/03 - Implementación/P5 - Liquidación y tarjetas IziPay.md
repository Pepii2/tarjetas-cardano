---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Liquidación y tarjetas IziPay

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P5**

**Decisión para la demo.** El contrato mueve un activo de prueba a una dirección controlada para el ensayo. Otra operación independiente utiliza saldo ficticio de IziPay. Mostrar «Conversión simulada» en cada comprobante. En producción nadie debe asumir paridad, liquidez o velocidad sin cotización.

## Flujo propuesto
1. Guardar una orden vinculada al identificador de liberación, salida, tarjeta y entorno. Esperar la política de confirmaciones definida para la red y el riesgo.
2. Al confirmar, registrar en una misma transacción local el cambio de estado y el trabajo pendiente. Un proceso toma la orden y verifica que no exista acreditación previa.
3. En sandbox, usar el saldo de prueba en POST /cards/{card_id}/topup. Guardar importe enviado, comisiones, neto, referencia y respuesta depurada.
4. Si queda pendiente, consultar GET /topups/{topup_id} cuando esté disponible. Ante resultado desconocido sin identificador, conciliar con historial o soporte antes de repetir.
5. Una acreditación confirmada pasa a [[P6 - Libro contable y conciliación|Libro contable y conciliación]]. Una diferencia queda abierta con antigüedad, importe y responsable.

## Estados y reintentos
Propuesta interna de camino normal: REQUESTED → APPROVED → ONCHAIN_CONFIRMED → TOPUP_PENDING → TOPUP_CREDITED → RECONCILED. Agregar REJECTED antes de transferir y REVIEW para incertidumbre posterior. Un error del proveedor jamás devuelve por sí solo fondos a la salida consumida.

La [API Business](https://izipay.me/api-docs/) documenta diez minutos de idempotencia por clave y cuerpo para recargas. Conservar una restricción local permanente por orden. Una respuesta TOPUP_PENDING_REVIEW se investiga con el proveedor.

## Antes de operar con fondos
Comparar una conversión por lote con una reserva operativa propia. Medir tiempo total y costo para el mismo neto. La conversión USDCx a USDC aún deja pendiente llegar al activo aceptado para la recarga. Las [condiciones del portal](https://usdcx.iog.io/docs/USDCx_portal_terms_of_use.pdf#page=1) indican de dos a cuatro horas en condiciones normales para la quema y liberación. Documentar quién asume variación, retraso y pérdida.


## Fichas de ejecución

- [[T13 - Emitir una tarjeta en sandbox|T13 · Emitir una tarjeta en sandbox]]
- [[T14 - Conectar la liberación con la recarga|T14 · Conectar la liberación con la recarga]]
- [[T15 - Recuperar una respuesta incierta|T15 · Recuperar una respuesta incierta]]
- [[T21 - Comparar rutas de conversión|T21 · Comparar rutas de conversión]]
- [[T26 - Devolver el saldo de una tarjeta|T26 · Devolver el saldo de una tarjeta]]

## Decisiones de compañía

[[N7 - Proveedor y condiciones de salida|Proveedor y condiciones de salida]] · [[N4 - Ingresos y economía por cliente|Ingresos y economía por cliente]]
