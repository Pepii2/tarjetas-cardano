---
nivel: 3
estado: Propuesta
tags:
- cardo/hackaton
---

# Finanzas de la demo

[[H0 - Hackatón Cardo|Plan del hackatón]] · [[H1 - Decisiones del CEO|Decisiones del CEO]] · [[Cardo - Guía de ejecución|Guía de ejecución]]

**Para demostrar una tarjeta funcional en pruebas, el jurado debe ver el consumo en IziPay.** Reservaría 45 minutos para revisar los saldos. Limitaría cada espacio a una emisión y una recarga por ensayo. Los pedidos siguientes solo se evalúan. El doble clic debe conservar un único movimiento.

## Prueba con IziPay Sandbox autorizado

Mostrar «Tarjeta de prueba», «Conversión simulada» y «USD 0 reales». Respetar el [[Acta fundacional de Cardo v1.0|acta]]. Usar centésimos enteros y separar la evidencia de Cardano según [[P2 - Aplicación y contratos de datos|P2]].

1. **Preparar.** Según la [API de IziPay](https://izipay.me/api-docs/), verificar al menos dos plazas con el listado y el límite de tarjetas. Consultar `GET /balance` para comprobar tarifas y fondos para ambas emisiones más 320. Aislar el ensayo de otros movimientos. Registrar saldo del programa y de cada tarjeta del ensayo antes y después de cada operación.
2. **Empresas.** Emitir desde Cardo con `pay_currency=balance`. Verificar `issued`, precio descontado al programa y tarjeta en cero. Cargar 300 brutos desde el programa. Exigir `credited`, cotejar `amount_on_card` con el aumento de saldo y comprobar que neto más comisión y gasto de red sumen 300. El mínimo de carga es 5.
3. **Comprar.** Con saldo suficiente, simular una compra de 30 mediante `POST /sandbox/transaction`. Verificar `status=success`, débito de 30 y movimiento `SUCCESS` en el historial. Ante respuesta incierta, consultar el historial sin repetir la compra.
4. **Personal.** Emitir otra tarjeta desde Cardo y repetir los controles con 20 brutos. Comparar el disponible con la renovación prevista de 20 sin comprar.

## Tres cierres independientes

Conservar hora, referencias opacas, comprobantes depurados e historial de ambas tarjetas, incluidas las acreditaciones. Aplicar [[P6 - Libro contable y conciliación|P6]] y [[T17 - Cerrar el libro de Marketing|T17]].

- Programa. El saldo disminuye en 320 más ambas emisiones. Los cargos de emisión quedan fuera de los presupuestos.
- Agencia. 5.000 = 4.700 + cargos comprobados de carga y compra + 30 + saldo final. Sin desglose suficiente, registrar la diferencia en revisión.
- Sofía. 60 = 40 + cargos observados de carga + saldo final.

Cualquier pendiente, evidencia faltante, cruce o diferencia impide declarar éxito.

## Si se presenta la cotización

En [[H9 - Cotizaciones con Minswap y NEAR Intents|H9]], distinguir el presupuesto en USDCx, el depósito objetivo de USDT y el saldo neto de la tarjeta. Mostrar la fecha de la consulta y cualquier faltante. La diferencia en ADA incluye el margen de la cotización. No contabilizarla como gasto, ingreso o deuda. El cierre de arriba usa solo los movimientos de sandbox.

## Respaldo local · integración pendiente

Solo aquí fijamos cargos ficticios. Personal libera 20, paga 1, recibe 19 y falta 1. Empresas libera 300, paga 6, recibe 294 y quedan 264 tras comprar. Si aparecen 263, investigar 100 centésimos. Del cupo semanal de 1.000 quedan 700. Evaluar 700, 701 y 900 sin mover fondos. Solo pasa 700.

Probar por separado 21,25 en Personal (20,25 netos) y 35,99 o 36 en Empresas (solo 36 permite comprar). Exigir neto positivo, retiro parcial y cupo suficiente.

El [[Cardo - Plan financiero|plan financiero]] propone validar abonos mensuales de USD 4 por persona y USD 99 por organización más costos externos, con 0 % propio sobre volumen.
