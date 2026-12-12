---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Liquidación y tarjetas IziPay

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P5**

**Dos circuitos de prueba.** Ingeniería B conecta una tarjeta personal y otra de la agencia con saldo de prueba o un simulador local. El tramo de conversión siempre se representa como **Conversión simulada**. No se mueven fondos reales ni se prefinancian órdenes con capital de Cardo.

## Antes de integrar

Tomá los dos juegos de [[P2 - Aplicación y contratos de datos|P2]]. Resolver en servidor la tarjeta asignada y conservarla durante toda la orden. Mostrar nombre del espacio, últimos dígitos, bruto, cargos y neto previsto cuando se pueda calcular. Si el neto es incierto, marcarlo como pendiente de confirmación.

Con acceso autorizado, usar exclusivamente la [API Business de prueba](https://izipay.me/api-docs/). Emitir dos tarjetas con `POST /cards/issue`, saldo ficticio y claves de operación distintas. Guardar la relación entre `cardRef` y el identificador del proveedor en servidor. No registrar respuestas completas ni credenciales. Sin acceso, avanzar con las tarjetas simuladas de P2 para ensayar. Mantener [[T13 - Emitir una tarjeta en sandbox|T13]] pendiente y la emisión como bloqueo del MVP. Si falta Preprod, usar la orden independiente de prueba de [[T14 - Conectar la liberación con la recarga|T14]].

## Una liberación, una orden de recarga

1. Validar participación, rol, perfil, tarjeta, intención y salida de pago. En Preprod, verificar inclusión contra la red y contrastar activo, bruto, destino y cadena de sucesoras. Una evaluación local no prueba inclusión. Usar una referencia sintética en el circuito local, siempre separado del de red.
2. Guardar la liberación y su orden en una transacción local. Exigir unicidad permanente por red, hash de transacción e índice de **salida de pago**. Para el simulador, usar su espacio de referencias aislado. No incluir la tarjeta en la clave de unicidad. Una tarjeta cambiada debe dar conflicto y jamás habilitar otro pago.
3. Solo un proceso puede reclamar la orden para envío. Persistir clave estable, cuerpo y estado antes de llamar a `POST /cards/{card_id}/topup` con saldo de prueba. Un segundo proceso devuelve el estado existente. Si hubo una caída entre envío y registro, investigar antes de reintentar.
4. `PENDING` mantiene tránsito. `CREDITED` reconoce la acreditación observada y su `topupId`. Sin respuesta cierta, pasar la orden a `REVIEW`. Si la acreditación se confirmó y el saldo posterior difiere, conservar `status = CREDITED` y usar `reconciliation = REVIEW` en el cierre. Consultar `GET /topups/{topup_id}` cuando se conozca el identificador. Si falta, comparar historial y saldo o elevar a Operaciones. El rechazo de política previo a la salida no crea una orden.
5. Con saldo suficiente en Empresas, simular la compra de 30 mediante `POST /sandbox/transaction` y leer `GET /cards/{card_id}/transactions`. En local generar el mismo caso con identificador estable. Entregar el movimiento final depurado a [[P6 - Libro contable y conciliación|P6]]. En Personal mostrar la renovación prevista sin inventar una compra.

> [!warning] Si se pierde la respuesta
> La [API de IziPay](https://izipay.me/api-docs/) reconoce una recarga exitosa repetida con la misma clave y cuerpo dentro de diez minutos. Pasado ese plazo o con otro cuerpo puede crear una nueva. A los once minutos, consultar y conciliar. Una salida confirmada sigue en tránsito o en revisión hasta verificar acreditación o restitución.

## Cómo repetir la prueba sin duplicar movimientos

- **Ensayo de duplicados.** Reinyectar la confirmación original al servicio de Cardo y releer los eventos guardados. Debe mantenerse el contador de envíos al proveedor. No emitir otra compra ni recarga para comprobarlo.
- **Ensayo desde cero.** Usar una copia limpia del escenario local o reproducir lo observado con fecha y rótulo. Reiniciar la interfaz no vacía una tarjeta de sandbox. Si se hace otro ensayo independiente en sandbox, registrar los saldos iniciales y usar referencias nuevas. La [documentación de idempotencia](https://izipay.me/api-docs/) también describe un rechazo por igual recarga desde saldo en la misma tarjeta dentro de 90 segundos. Ante ese rechazo, detenerse y revisar la primera operación.
- **Traducción de importes.** Para `pay_currency = balance`, el adaptador convierte los 30.000 centésimos de la solicitud de Empresas en `amount = 300` en el sandbox. Usa `amount_on_card` para el neto y contrasta los cargos devueltos. En el historial, una compra de −30 representa una salida y se registra como 3.000 centésimos de gasto positivo en P2. Rechazar o investigar cualquier pérdida de precisión o moneda inesperada.

## Criterio de integración

Repetir la evidencia de cada salida deja una orden por tarjeta y un movimiento por hecho. Al solicitar 900 después de los 300, verificar que el contador de llamadas al emisor no crece. Si se perdió una respuesta, el panel conserva su referencia y responsable. La pantalla puede usar casos locales mientras falta una pieza, con la etiqueta correspondiente.

## Antes del piloto

Evaluar primero [[H9 - Cotizaciones con Minswap y NEAR Intents|USDCx → ADA en Minswap → USDT en Tron mediante NEAR Intents → IziPay]]. Se consultaron precios de los dos primeros tramos por separado. Confirmar si el emisor admite pagos de terceros y cómo devuelve fondos. Mantener la recarga de sandbox desde saldo ficticio y la prueba de precios como circuitos independientes.

Cotizar con un tercero habilitado la liquidación financiada por el titular. Comparar una carga de 1.000 con dos de 500 al mismo neto y verificar la restitución. La API pública admite saldo del programa y USDT en redes específicas. La [conversión USDCx a USDC](https://usdcx.iog.io/docs/USDCx_portal_terms_of_use.pdf#page=1) requiere un tramo adicional para obtener el activo de recarga. No está probada una conexión directa con Cardano. Los tiempos, comisiones y confirmaciones se acuerdan por ruta.

## Fichas de ejecución

- [[T13 - Emitir una tarjeta en sandbox|T13 · Emitir una tarjeta en sandbox]]
- [[T14 - Conectar la liberación con la recarga|T14 · Conectar la liberación con la recarga]]
- [[T15 - Recuperar una respuesta incierta|T15 · Recuperar una respuesta incierta]]
- [[T21 - Comparar rutas de conversión|T21 · Comparar rutas de conversión]]
- [[T26 - Devolver el saldo de una tarjeta|T26 · Devolver el saldo de una tarjeta]]

## Decisiones de compañía

[[N7 - Proveedor y condiciones de salida|Proveedor y condiciones de salida]] · [[N4 - Ingresos y economía por cliente|Ingresos y economía por cliente]]
