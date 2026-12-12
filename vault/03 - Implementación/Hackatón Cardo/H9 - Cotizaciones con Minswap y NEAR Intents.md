---
nivel: 3
estado: Propuesta
tags:
- cardo/hackaton
- cardo/liquidacion
---

# De USDCx a la tarjeta con Minswap y NEAR Intents

[[H0 - Hackatón Cardo|Demo]] · [[H7 - Plan de acción del MVP#TECH05 · Cotizar la ruta de Cardano a IziPay|TECH05 · cuatro pasos]] · [[H8 - Trabajo en paralelo|Reparto]] · [[P5 - Liquidación y tarjetas IziPay|Integración]] · [[T21 - Comparar rutas de conversión|Evaluación del piloto]]

**La pregunta para el jurado es si liberar 300 USDCx alcanza para depositar 300 USDT en IziPay.** Con las cotizaciones de referencia, el presupuesto queda corto. Y aun si se logra el depósito, hay que descontar los cargos de la tarjeta. Cardo debe mostrar esa diferencia antes de pedir autorización.

> [!important] Qué se comprobó el 12 de diciembre de 2026
> Minswap estimó una salida en ADA y 1Click cotizó por separado una entrega exacta de USDT en Tron. Se hicieron consultas sin firmas, transferencias ni órdenes de recarga. Falta probar la conexión completa y la restitución ante fallos. Las cifras están vencidas y sirven para reproducir el razonamiento.

## Cómo se conectan las partes

| Tramo | Qué resuelve | Evidencia pendiente |
|---|---|---|
| Cardano y Aiken | El presupuesto determina quién autoriza, cuánto se puede liberar y qué queda protegido. Para la demo rigen los casos de [[H2 - Técnica del MVP\|H2]] | Una ejecución local comprueba reglas. La inclusión en Preprod requiere su propia evidencia |
| Minswap en Cardano | Cambiar USDCx por ADA en la misma red. El [mercado USDCx y ADA](https://minswap.org/pools/f5808c2c990d86da54bfc97d89cee6efa20cd8461616359478d96b4c4c414a51eac26e5f913a91265c2882e013e1d74dab9a5fe2f875f7df7c9bb4c1) permite evaluar esa alternativa | Liquidez al momento de ejecutar, costos en ADA y exposición a su precio |
| NEAR Intents · 1Click | Los proveedores de liquidez cotizan el cambio de ADA en Cardano a USDT en Tron. Cardo solicita la salida exacta con [EXACT_OUTPUT](https://docs.near-intents.org/integration/distribution-channels/1click-api/swap-types) | Recepción por el destino autorizado, vigencia, eventuales excedentes y reembolsos |
| IziPay Business | La [API de recarga](https://izipay.me/api-docs/) entrega una dirección e importe a pagar. La acreditación en tarjeta tiene su propio estado y neto | Aceptación de pagos originados por terceros, importes parciales, vencimientos y restitución |

El [catálogo de 1Click](https://1click.chaindefuser.com/v0/tokens) consultado listó ADA para Cardano. Las entradas USDCx pertenecían a otras redes. Para USDT coincidían Tron, Ethereum y BNB Smart Chain con la API de recarga. Solo se cotizó Tron. Revalidar red, identificador y decimales antes de comparar. Un símbolo repetido en otra cadena no es equivalente. Si aparece USDCx de Cardano, volver a evaluar la ruta directa y el costo de evitar el paso por ADA.

## Dos cotizaciones independientes

La [estimación de Minswap](https://docs.minswap.org/developer/aggregator-api) fijó la entrada en USDCx con tolerancia de 0,5 %. La [consulta simulada de 1Click](https://docs.near-intents.org/api-reference/oneclick/request-a-swap-quote) fijó la salida en USDT con tolerancia de 1 %. Los objetivos de 300 y 20 USDT son ejemplos independientes de las órdenes del sandbox.

| Resultado observado | Empresas | Personal |
|---|---:|---:|
| Presupuesto de origen en USDCx | 300 | 20 |
| ADA estimados por Minswap | 2.400,460623 | 159,901852 |
| ADA mínimos de la estimación de Minswap | 2.388,518032 | 159,106320 |
| Objetivo de entrega en USDT sobre Tron | 300 | 20 |
| ADA solicitados por 1Click con margen | 2.457,534224 | 167,569786 |
| ADA que faltan frente a la salida estimada | 57,073601 | 7,667934 |
| Tiempo estimado del tramo de 1Click | 82 s | 82 s |

La diferencia compara los ADA solicitados con los estimados. Incluye margen de ejecución y puede variar. No representa una comisión cobrada. Los 82 segundos corresponden a la estimación de 1Click. Faltan la operación en Cardano, las confirmaciones y la acreditación de IziPay. La alternativa del [portal de USDCx](https://usdcx.iog.io/docs/USDCx_portal_terms_of_use.pdf#page=1) estima de dos a cuatro horas para convertir USDCx en USDC y requiere otro cambio a USDT. La comparación de extremo a extremo sigue abierta.

## Qué construir en las 12 horas

**TECH05 es opcional.** Reservar dos horas de esfuerzo solo si [[H6 - Revisión entre socios|los tres acuerdan el alcance]]. Mantener la creación, las cargas y la compra en IziPay Sandbox con saldo ficticio. Las consultas externas son de precios de mercado y están separadas de Preprod y del libro de la demo. Nunca usar un activo de prueba para financiar una operación real.

1. **Comprobar la regla.** A partir de [[P2 - Aplicación y contratos de datos|P2]], evaluar titular, importe y cupo. Si se solicitan 900 y quedan 700, cortar antes de consultar proveedores. El resultado de la regla y la viabilidad de la conversión son controles separados.
2. **Estimar la entrada disponible.** Consultar `POST /aggregator/estimate` de Minswap para USDCx de [Cardano identificado por Circle](https://www.circle.com/blog/usdcx-on-cardano-now-available-via-circle-xreserve) hacia `lovelace`. Usar `amount_in_decimal = true` y conservar `amount_out` y `min_amount_out`. Separar comisiones incluidas de costos adicionales.
3. **Cotizar el objetivo.** Consultar `POST /v0/quote` de 1Click con `dry = true`, `swapType = EXACT_OUTPUT`, `slippageTolerance = 100` y direcciones ficticias válidas. Para USDT TRC20 con seis decimales, 300 equivale a `300000000` unidades y 20 a `20000000`. Los centésimos de P2 necesitan una conversión explícita. Usar enteros y comprobar los identificadores de ambos activos.
4. **Comunicar el resultado.** Comparar el mínimo de ADA utilizable, descontando gastos adicionales, con `amountIn` de 1Click. Si no alcanza, ofrecer cotizar un objetivo menor o pedir nueva autorización para un presupuesto mayor. Si faltan costos o evidencia, dejar el neto pendiente. No adelantar fondos ni alterar el saldo.
5. **Aislar el fallo.** Una oferta vencida o una API caída deshabilita solo la comparación en vivo. Conservar la demo principal. Una reproducción lleva fecha y la leyenda «Ejemplo histórico». El cotizador no crea direcciones de depósito, transacciones, pagos ni asientos.

### Lo que verá Sofía

```text
Empresas · Ejemplo histórico del 12/12/2026
Presupuesto autorizado     300 USDCx
Objetivo de depósito       300 USDT en Tron
Ruta                       USDCx → ADA → USDT → IziPay
Resultado                  Presupuesto insuficiente
Saldo neto en tarjeta      Pendiente de cotización completa
[Recalcular]                Conversión simulada · USD 0 reales
```

**Prueba de aceptación.** Con los valores de la tabla, ambos objetivos quedan sin cobertura. Probar también falta de precio, activo de otra red y oferta vencida. En cada caso comparar saldos e historial antes y después. Debe haber cero envíos adicionales a IziPay. La recarga independiente con saldo ficticio de [[T14 - Conectar la liberación con la recarga|T14]] conserva su propio comprobante.

## Qué falta para el piloto

- **Acuerdo.** En [[T01 - Validar el programa de IziPay|T01]], confirmar por escrito si el proveedor admite depósitos de terceros, cómo trata pagos parciales, tardíos o excedidos, quién puede reclamar y a dónde vuelve el dinero. Exigir atribución por titular y un destino de devolución autorizado.
- **Orden.** Para una tarjeta emitida, la orden de recarga cripto de IziPay define `deposit_address`, `pay_amount` y vencimiento. El objetivo de 1Click sería ese importe exacto en la misma red. El neto verificable es `amount_on_card`. No usar la dirección del proveedor como destino de reembolso del usuario.
- **Reserva y vigencia.** Obtener condiciones ejecutables de ambos tramos antes de liberar. Si vence la autorización o cualquier oferta, recotizar y volver a aprobar. Si la primera operación ya se ejecutó, localizar los fondos en su activo y red actuales, detener duplicados y resolver el incidente.
- **Conciliación.** Vincular cada salida de pago de Cardano por red, transacción e índice con una única orden. Conservar referencias de ambos intercambios y de la recarga. Una entrega exitosa de USDT puede seguir pendiente en IziPay. Mantener en revisión hasta acreditar o restituir y conciliar en [[P6 - Libro contable y conciliación|P6]].
- **Decisión.** En [[T21 - Comparar rutas de conversión|T21]], comparar al mismo neto esta candidata, xReserve más conversión y una oferta directa de un tercero habilitado. Evaluar plazos, costo total, exposición a ADA y recuperación. USD 0 de anticipos de Cardo. Elevar resultados a [[T28 - Decidir si se opera con fondos|T28]] sin cambiar el [[Acta fundacional de Cardo v1.0#Liquidación, liquidez y movimiento del dinero|acta v1.0]].

## Cómo contarlo al jurado

«Cardano verifica cuánto puede liberar la empresa. Consultamos cuánto costaría convertir ese presupuesto y si alcanza para la recarga. La tarjeta opera en el sandbox de IziPay y la conversión está simulada».

[[H4 - Finanzas de la demo|Cierre de la demo]] · [[Cardo - Plan financiero|Hipótesis de ingresos]] · [[H5 - Marketing y jurado|Preguntas del jurado]]
