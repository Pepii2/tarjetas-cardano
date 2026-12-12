---
nivel: 2
estado: Plan operativo
tags:
- cardo/planes
---

# Cardo · Plan financiero

[[00 - Programmable Budgets|Cardo]] · [[Acta fundacional de Cardo v1.0|Acta v1.0]] · [[Cardo - Guía de ejecución|Guía de ejecución]]

**Defensa del agente financiero.** Arriesgamos tiempo y un presupuesto propio de validación acotado. Durante el hackatón usamos cero fondos reales. Proponemos cobrar por el software y cotizar aparte lo que cuesta mover el dinero. Ninguna de las cifras de esta nota es una tarifa pactada con el proveedor.

## Mandato y traspasos

Finanzas es responsable de dos entregables distintos. Durante las 12 horas entrega un cierre reproducible por titular. Para el piloto entrega una recomendación económica por línea con precios, fuentes y condiciones pendientes. El fundador revisa y firma la decisión de negocio. El agente no contrata, contacta, transfiere fondos ni autoriza gastos.

| Momento | Entrada | Trabajo y salida |
|---|---|---|
| H0–1 | [[Cardo - Plan técnico\|Entornos definidos por Ingeniería]] | Fijar dos titulares ficticios y verificar acceso a sandbox para emitir desde Cardo. El simulador solo permite ensayar. Etiquetar siempre la conversión simulada. |
| H1–7 | [[P6 - Libro contable y conciliación\|Casos de control de P6]] | Preparar resultados esperados y contrastar con [[T14 - Conectar la liberación con la recarga\|las dos recargas]] y [[T16 - Registrar compras y eventos\|la compra de campaña]]. |
| H7–9 | Neto y movimientos por espacio | Ejecutar [[T17 - Cerrar el libro de Marketing\|T17]] y entregar a [[T19 - Mostrar el panel de Finanzas\|T19]] dos cierres con origen, hora, referencias opacas y diferencias. |
| H9–12 | Cierres revisados | El fundador repite [[T29 - Ensayar Personal y Empresas\|ambos perfiles]] antes de la hora 10 y pasa a T22. Si falta evidencia, muestra solo el ejemplo local identificado o el estado en revisión. |
| Piloto | [[T01 - Validar el programa de IziPay\|Condiciones del programa]] y [[T02 - Entrevistar al comprador\|entrevistas]] | Medir [[T03 - Calcular el margen real\|margen por cuenta]], completar [[T21 - Comparar rutas de conversión\|cotización de extremo a extremo]] y pasar a [[T28 - Decidir si se opera con fondos\|Dirección]] la recomendación de cada línea. |

Si el jurado pregunta cuánto recibe Sofía, **20 es la salida bruta de Personal**. En Empresas, 300 es otra salida, de la agencia. El costo y el neto corresponden al entorno de cada prueba. No sumar ambos patrimonios ni atribuir esos importes a ingresos de Cardo.

## Cómo gana plata cada producto

| Supuesto mensual en USD | Personal | Empresas |
|---|---:|---:|
| Cliente de pago | 1 titular | 1 organización |
| Tarjetas incluidas en el software | 1 | Hasta 5 |
| Abono a probar | 4,00 | 99,00 |
| Costo directo de software y atención estimado | 1,50 | 20,00 |
| Contribución por cuenta | 2,50 | 79,00 |
| Margen de contribución | 62,5 % | 79,8 % |
| Adquisición máxima para repagar en tres meses | 7,50 | 237,00 |

El costo incluye atención directa e infraestructura atribuible, todavía sin mediciones. La contribución no descuenta equipo permanente, impuestos, auditoría, asesoría, inversión comercial ni costos extraordinarios. La emisión física queda fuera. El ingreso propio sobre volumen se fija en 0 % para esta prueba.

### Hipótesis posteriores al hackatón

Para [[H9 - Cotizaciones con Minswap y NEAR Intents|la ruta de Minswap y NEAR Intents]], evaluar por separado USD 2 por tarjeta activa adicional, USD 29 por automatizaciones avanzadas y una comisión de conversión del 0,30 %. No sumar estos importes al escenario base ni cobrar en la demo. Comparar con el abono de USD 99 y sus cinco tarjetas incluidas antes de cambiar el modelo.

Según la [configuración de comisiones de 1Click](https://docs.near-intents.org/integration/distribution-channels/1click-api/fee-config), `appFees` se calcula sobre el activo de entrada. En el esquema estándar con clave para ADA → USDT, configurar 30 puntos básicos dejaría 15 para Cardo y 20 para 1Click por su mínimo. La suma sería 35 puntos básicos sobre la entrada de ese tramo. Con `EXACT_OUTPUT` aumenta el depósito necesario. Verificar condiciones vigentes y cotización completa en [[T21 - Comparar rutas de conversión|T21]] antes de estimar el margen. Omitir `appFees` en TECH05. Un 0 % propio puede coexistir con costos de terceros.

## Criterios para decidir por línea

- **Validar precio.** Personal necesita cinco personas que repitan en semanas distintas y una oferta aceptada. Empresas necesita dos agencias dispuestas a pagar y un cierre más rápido. Registrar el costo total aceptado y distinguir interés de pago efectivo.
- **Revisar antes de escalar.** Exigir contribución positiva para recomendar un piloto con fondos. Como objetivo para crecer, buscar margen ≥ 60 % y recuperar adquisición en tres meses como máximo. [[N4 - Ingresos y economía por cliente|N4]] fija los cálculos y las alertas.
- **Frenar.** Contribución nula o negativa, cotización incompleta o necesidad de adelantar caja de Cardo impiden recomendar la ruta. Registrar qué debe cambiar y quién tiene la evidencia. Una línea viable no compensa las faltas de la otra.
- **Revisar a doce meses.** Contrastar el escenario de demanda con tres cierres mensuales positivos por línea y retención a 90 días de al menos 8 de cada 10 empresas con antigüedad suficiente. Separar altas aún sin 90 días.

## Qué ve el cliente

Presentar antes de confirmar el monto bruto, el activo de origen, la tarifa de conversión, la red, la recarga, el neto previsto y el vencimiento. Después, emitir comprobante con neto real, diferencia y responsable. Informar por separado el costo de comprar o renovar una suscripción.

Ejemplo hipotético para recibir 1.000 netos. Con recarga al 1 % y red de USD 1, el bruto es (1.000 + 1) / 0,99 = 1.011,111… y se redondea hacia arriba a **USD 1.011,12**. Con dos recargas de 500 netos serían 2 × 506,07 = **USD 1.012,14**. No incluye conversión, emisión, impuestos ni otros débitos. Confirmar redondeo y precio por cuenta con la [API del proveedor](https://izipay.me/api-docs/).

## Umbrales y caja

| Escenario de software | Cuentas personales | Empresas | Ingreso mensual USD | Contribución mensual USD |
|---|---:|---:|---:|---:|
| Primeras ventas hipotéticas | 10 | 2 | 238 | 183 |
| Señal de demanda a doce meses | 100 | 10 | 1.390 | 1.040 |
| Ejemplo con estructura mensual de 3.000 | 100 | 35 | 3.865 | 3.015 |
| Meta ambiciosa para contrastar | 500 | 50 | 6.950 | 5.200 |

Con 100 personas y 35 organizaciones sobran USD 15 si la estructura cuesta USD 3.000, antes de conceptos omitidos. Ninguna cifra garantiza rentabilidad. El ingreso mensual se calcula con 4 × personas + 99 × empresas. La contribución usa 2,50 × personas + 79 × empresas.

- **Hackatón.** USD 0 de fondos reales y USD 0 de anticipos.
- **Primer mes.** Techo propuesto, sin gasto autorizado, de USD 500 de caja propia. Hasta 150 para herramientas y pruebas, 100 para entrevistas y 250 para una consulta inicial. Si el asesoramiento cuesta más, cotizar y decidir por separado. No alcanza para asumir que el lanzamiento está financiado.
- **Días 31 a 90.** Pedir precios mayoristas, medición de horas por cuenta y cotización de revisión independiente. No contratar estructura permanente hasta identificar el comprador y el margen.
- **Piloto real.** Sin reserva prefinanciada por Cardo en esta versión. Presupuesto, límites y obligaciones se aprueban aparte por modalidad. El límite propuesto de gasto propio no limita responsabilidades legales.

## Flujo de caja y conciliación

El cliente mantiene su presupuesto bajo las condiciones de su contrato. El modelo comercial requiere cotizar con una contraparte habilitada la ruta desde USDCx hasta el activo admitido para recargar. La [conversión del portal de USDCx](https://usdcx.iog.io/docs/USDCx_portal_terms_of_use.pdf#page=1) tiene su propio tiempo de finalización. La reserva de Cardo no se usa para tapar demoras.

Operaciones aplica el [[P6 - Libro contable y conciliación|cierre diario por titular y activo]]. Ante un faltante, suspender la orden, localizar el último comprobante y asignar responsable. El ajuste requiere segunda revisión. El informe que recibe Dirección debe distinguir dinero en tarjeta, saldo del programa atribuible al titular y fondos restituidos a su wallet según [[T26 - Devolver el saldo de una tarjeta|la prueba de salida]].

## Condiciones para ofrecer la tarjeta en Argentina

- [ ] Acuerdo del programa por modalidad y país. Identificar emisor, custodio, conversor, permitidos, costos, procedimiento de salida y responsables de disputas. Ver [condiciones de IziPay](https://izipay.me/terms-conditions).
- [ ] Revisar con asesoría argentina quién recibe, transmite y ejecuta órdenes y quién dispone de los fondos. La [RG CNV 1172/2026](https://www.argentina.gob.ar/normativa/nacional/norma-431259/texto) incluye condiciones específicas para software de autocustodia y referenciamiento. Verificar categoría, registro, capital y controles aplicables antes de comprometer caja.
- [ ] Evaluar obligaciones [UIF](https://www.argentina.gob.ar/node/420332) y, si se incorporan cuentas de pago, las reglas [BCRA](https://www.bcra.gob.ar/archivos/Pdfs/comytexord/A8505.pdf). No extrapolar la aprobación de un producto a otro.
- [ ] Ensayar restitución, caída del proveedor y exposición por titular. Aprobar por separado Personal y Empresas.

**Objeción a Emprendimiento.** Dos pilotos no financian tres sueldos. **Objeción a Marketing.** Una tarjeta anunciada a USD 4 puede resultar cara con todos sus cargos. La prueba comercial debe incluir el costo total.

**Referencias** · [[Acta fundacional de Cardo v1.0#IziPay, tarjetas y dependencia del proveedor|51–60]] · [[Acta fundacional de Cardo v1.0#Modelo de negocio, ingresos y crecimiento|71–80]] · [[Acta fundacional de Cardo v1.0#Seguridad, regulación y estructura corporativa|81–90]] · [[T03 - Calcular el margen real|Revisión de margen]] · [[T21 - Comparar rutas de conversión|Comparar rutas]]

## Otras áreas

[[Cardo - Plan de emprendimiento|Plan de emprendimiento]] · [[Cardo - Plan técnico|Plan técnico]] · [[Cardo - Plan de marketing|Plan de marketing]]
