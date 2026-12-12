---
nivel: 3
estado: Propuesta
tags:
- cardo/hackaton
---

# Cómo crear la tarjeta y comprobar que funciona

[[H0 - Hackatón Cardo|Plan del hackatón]] · [[H1 - Decisiones del CEO|Decisiones del CEO]] · [[H3 - Producto y uso real|Recorrido del usuario]]

**La prueba decisiva es volver a abrir Cardo y encontrar en IziPay la compra que hiciste con la tarjeta creada desde la aplicación.** Defiendo una pantalla, un servidor y un adaptador compartido. Primero completá Empresas. Después repetí emisión y recarga en Personal con otra tarjeta.

## Del botón al comprobante

Usá [IziPay Sandbox](https://izipay.me/api-docs/) con autorización y clave de prueba exclusiva del servidor. Verificá si exige firma y si quedan dos lugares entre las diez tarjetas de prueba permitidas por defecto. Consultá saldo ficticio y tarifas en `GET /balance`. Si hace falta, usá `POST /sandbox/fund`. Mostrá siempre **Conversión simulada**.

1. **Crear tarjeta de prueba.** El servidor valida sesión, rol y espacio en cada operación. Envía `POST /cards/issue` con correo de prueba, `client_card_ref` único y `pay_currency=balance`. Guardá el `card_id` opaco junto a la referencia interna de [[P2 - Aplicación y contratos de datos|P2]]. Consultá `GET /cards/{card_id}`. Solo `issue_status=issued` habilita la carga. Mostrá «Creando» mientras esté pendiente y bloqueá ante `failed`. Devolvé alias, últimos cuatro dígitos, estado y saldo. Excluí respuestas completas, número, vencimiento y código de seguridad del almacenamiento, registros, capturas y navegador.
2. **Calcular y confirmar.** Admití hasta dos decimales. Calculá cargo y neto estimados en centésimos sin mover saldo. Revalidá retiro parcial, mínimo de USD 5 de prueba, neto positivo, período y cupo. Reservá el bruto y enviá `POST /cards/{card_id}/topup` con `pay_currency=balance`. Guardá `topup_id`. Ante `pending`, consultá `GET /topups/{topup_id}`. Solo `credited` confirma la acreditación de la tarjeta. La evidencia de una liberación en Cardano se verifica aparte. Sin Preprod, confirmá la [[T14 - Conectar la liberación con la recarga|orden independiente de sandbox]] con saldo ficticio. Usá `amount_on_card` para el neto. Tras cargar 300 de 5.000 quedan 4.700 y 700 del límite semanal de 1.000. Las siguientes solicitudes solo se evalúan.
3. **Probar compra de 30.** Con saldo suficiente, enviá una vez `POST /sandbox/transaction`. Verificá `data.status=success` y guardá `transaction_id`. Si devuelve `failed`, mostrá el motivo. Al reabrir, consultá saldo e historial en `GET /cards/{card_id}` y `GET /cards/{card_id}/transactions`. Buscá la recarga y el débito de 30 por sus identificadores, con estado `SUCCESS`. Conciliá el saldo observado.
4. **Personal.** Creá la segunda tarjeta, cargá 20 de 60 mensuales y verificá los 40 restantes. Compará el neto con la renovación de 20. Volvé a Empresas y comprobá que conserva su historial.

## Mi objeción decisiva

Un tiempo de espera deja el resultado incierto. Antes de enviar, persistí una orden única por espacio, tarjeta lógica y acción. Bloqueá duplicados incluso tras reiniciar el servidor. Ante duda, conservá la reserva en `REVIEW` y consultá el estado. Sin coincidencia inequívoca, mantené el bloqueo.

Según la [garantía de idempotencia de IziPay](https://izipay.me/api-docs/), la misma `X-Idempotency-Key` recupera la emisión. Para recargas solo recupera el éxito con cuerpo idéntico durante diez minutos. Ante `TOPUP_PENDING_REVIEW`, nunca cambies la clave. Para compras, omití todo reenvío automático.

## Qué demuestra Cardano

El servidor evalúa importes libres. A ejecuta por separado `aiken check` sobre [[P3 - Validador de presupuestos en Aiken|el validador]] con transacciones completas. Desde la misma sucesora de 4.700, ajustá pago, remanente y acumulado. Debe pasar 700 y fallar 701 y 900. Cambiá solo el máximo a 1.200 en entrada y sucesora. Ahora 900 debe pasar. Guardá casos, versión y salida. Ningún control envía fondos. Sin evidencia reproducible queda pendiente la [[Acta fundacional de Cardo v1.0#Hackatón, MVP y futuro de la compañía|prueba de Aiken]].

## Cotizaciones opcionales

Si se activa [[H7 - Plan de acción del MVP#TECH05 · Cotizar la ruta de Cardano a IziPay|TECH05]], separar las dos consultas de [[H9 - Cotizaciones con Minswap y NEAR Intents|Minswap y NEAR Intents]] del envío de US05. La vista puede mostrar precios sin generar una orden. Si se bloquea el cupo, no llamar a los cotizadores. Si falla un precio, mantener disponible el recorrido de sandbox.

## Ocho horas por ingeniero desde H1

| Tramo | Ingeniería A | Ingeniería B |
|---|---|---|
| H0–1 | Verificar Aiken y bases | Confirmar acceso y saldo de prueba |
| H1–2 | Preparar casos P2 | Emitir desde un botón mínimo y verificar estado |
| H2–4 | Probar sucesora, cupo y control | Integrar la misma tarjeta y cargar 300 |
| H4–6 | Apoyar a B con Personal y aislamiento | Compra de 30 e historial |
| H6–8 | Probar cortes, doble clic y cruce de espacios | Verificar reapertura y repetir la prueba de A |
| H8–9 | Margen de corrección | Margen de corrección |

Si en H4 falta la carga, A apoya a B y se descarta Preprod. Esa extensión requiere permiso y tiempo sobrante. Congelá en H9 y reservá H9–12 para [[T29 - Ensayar Personal y Empresas|ensayos y entrega]].

Si falta acceso, usá el simulador local con reinicio confirmado y cargos ilustrativos de 6 y 1. El objetivo de tarjeta funcional queda pendiente. Con una sola emisión, declaralo parcial. Si proponés otro reparto, preservá el comprobante y el aislamiento.
