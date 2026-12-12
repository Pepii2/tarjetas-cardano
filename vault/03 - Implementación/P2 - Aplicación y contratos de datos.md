---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Aplicación y contratos de datos

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P2**

**Contrato de integración P2 v1 para las 12 horas.** Ingeniería A entrega los casos de validación. Ingeniería B prepara el servidor y la vista sobre estos mismos datos. Producto ensaya con las respuestas de ejemplo. Cada equipo puede empezar en paralelo. Las dependencias de las fichas indican qué integrar antes de cerrarlas.

## Datos de prueba compartidos

Sofía figura como titular de Personal y aprobadora de la agencia. Un empleado de la agencia solo puede solicitar. La empresa usa dinero propio. Partir de dos espacios sin tarjeta y dos partidas con acumulado cero. Las referencias de la tabla corresponden al estado tras emitir. El cambio de espacio conserva cada historia.

| Campo | Personal | Empresas |
|---|---|---|
| `spaceId` | personal | empresas |
| `budgetId` | suscripciones | campana |
| `cardRef` | p01 | e01 |
| `releaseId` de ejemplo | r-p-20 | r-e-300 |
| `period` | month | week |
| `initialMinor` | 6000 | 500000 |
| `limitMinor` | 6000 | 100000 |
| `grossMinor` | 2000 | 30000 |
| `remainingMinor` tras liberar | 4000 | 470000 |
| `availableMinor` tras liberar | 4000 | 70000 |

Todos los campos terminados en `Minor` son enteros en centésimos de la unidad ficticia. El panel divide por 100 al mostrar. El adaptador del activo controla su propia escala y rechaza pérdidas de precisión. tADA se contabiliza aparte. Los identificadores de ejemplo viven en la prueba local. Al repetirla, usá un escenario limpio o referencias nuevas. Conservá las referencias originales para el ensayo de duplicados.

## Antes de la primera carga

B agrega la operación lógica `issueCard` para [[T13 - Emitir una tarjeta en sandbox|T13]]. Antes de emitir, `cardRef` y `cardBalanceMinor` son `null` y `cardStatus = NONE`. El servidor recibe espacio y solicitud, resuelve el titular y conserva un identificador estable. Acepta `ISSUING`, `ISSUED`, `REVIEW` o `FAILED` como estados internos, separados del estado de una recarga. Solo `ISSUED` permite iniciar una carga. Exponer el alias y la terminación enmascarada, nunca la respuesta completa del proveedor.

Para el hackatón, `cardMode = sandbox` con `proofMode = prototype` identifica presupuesto simulado y tarjeta de prueba del proveedor. Un resultado de Aiken se etiqueta por separado y solo para el caso evaluado. Guardar la correlación interna que une espacio, intención, tarjeta y evidencia. **Conversión simulada** permanece visible aun con ambos entornos disponibles.

## Intercambio entre equipos

Son operaciones lógicas de la demo. El equipo elige funciones o rutas internas. Ninguna de estas interfaces está desplegada.

1. **Servidor · `prepare`.** Recibe `spaceId, budgetId, cardRef, grossMinor, requestId`. Resuelve actor y permisos en sesión. Fija `releaseId, sourceRef, assetId, destination, signer, startUtc, endUtc, usedMinor, limitMinor` y saldo de entrada. La misma solicitud autorizada con idéntico cuerpo recupera el registro. Una clave repetida con otro cuerpo da conflicto.
2. **Validador · `evaluate`.** A arma el contexto de [[P3 - Validador de presupuestos en Aiken|P3]]. Entrega a B el identificador de prueba, resultado, motivo verificable y valores previstos. `ALLOWED` permite continuar. `CAP_EXCEEDED`, `INVALID_WINDOW`, `INVALID_OUTPUT` y `UNAUTHORIZED` impiden avanzar. Un fallo de red es `UNAVAILABLE`. Son códigos internos. Mapear el motivo solo si se comprobó. Evaluar nunca crea una recarga.
3. **Servidor · `confirm`.** El servidor verifica el origen de la evidencia y la coteja con la intención. No confía en un booleano del navegador. Distingue `sourceRef` (entrada autorizada), `paymentRef` (salida enviada a liquidación) y `nextRef` (remanente protegido). Guarda un único movimiento y una orden por red y salida de pago, según [[P5 - Liquidación y tarjetas IziPay|P5]]. Una evaluación de control jamás llama a esta operación.
4. **Panel · `snapshot`.** Lee por espacio autorizado los importes del presupuesto y el resultado del proveedor. El servicio calcula cupo y saldo. La vista diferencia `PENDING`, `CREDITED`, `REVIEW` y `REJECTED`, muestra origen de prueba y mantiene importes desconocidos en `null`. Ver [[P6 - Libro contable y conciliación|P6]] para el cierre.

## Ejemplos de integración sin red

Resultado de control para el rechazo empresarial. `sourceRef` coincide con el remanente de la recarga anterior. Las pruebas de 700 y 701 repiten el contexto con 70000 y 70100 centésimos. Se conservan los saldos y la orden de 300. En ningún control se crean referencias de pago.

```json
{
  "caseId": "e-900", "spaceId": "empresas", "budgetId": "campana",
  "proofMode": "prototype", "sourceRef": "sim:e:1:1",
  "grossMinor": 90000, "usedMinor": 30000, "limitMinor": 100000,
  "decision": "CAP_EXCEEDED", "excessMinor": 20000
}
```

El libro recibe la orden identificada por `orderId` y su titular. Devuelve un cierre con hora de corte `asOfUtc`, importe de partida, cargo, acreditación, movimiento y diferencia. El estado de la recarga y el del cierre se mantienen separados. Si el saldo observado cae de 264 a 263 sin otro comprobante, queda `status = CREDITED`, `differenceMinor = 100` y `reconciliation = REVIEW`.

Respuesta ilustrativa de Empresas después de la compra. Son referencias locales, sin hash ni comprobante del proveedor. En la ejecución Preprod cada referencia real tiene forma `txHash#índice`.

```json
{
  "spaceId": "empresas", "budgetId": "campana", "cardRef": "e01",
  "releaseId": "r-e-300", "proofMode": "prototype",
  "cardMode": "simulator", "conversionSimulated": true,
  "sourceRef": "sim:e:0", "paymentRef": "sim:e:1:0", "nextRef": "sim:e:1:1",
  "orderId": "sim:order:e", "asOfUtc": "2026-12-12T15:00:00Z",
  "initialMinor": 500000, "limitMinor": 100000, "usedMinor": 30000,
  "grossMinor": 30000, "remainingMinor": 470000, "availableMinor": 70000,
  "status": "CREDITED", "topupId": "sim:top:e", "transactionId": "sim:buy:e",
  "feeMinor": 600, "netMinor": 29400, "cardBalanceMinor": 26400,
  "spentMinor": 3000, "differenceMinor": 0, "reconciliation": "MATCHED"
}
```

Resultado de Personal al mismo corte ilustrativo. La próxima renovación de 2000 no es una compra realizada. En ambos perfiles el simulador rotula los cargos como ilustrativos. En sandbox utilizar los datos que realmente devuelve el proveedor.

```json
{
  "spaceId": "personal", "budgetId": "suscripciones", "cardRef": "p01",
  "releaseId": "r-p-20", "proofMode": "prototype",
  "cardMode": "simulator", "conversionSimulated": true,
  "sourceRef": "sim:p:0", "paymentRef": "sim:p:1:0", "nextRef": "sim:p:1:1",
  "orderId": "sim:order:p", "asOfUtc": "2026-12-12T15:00:00Z",
  "initialMinor": 6000, "limitMinor": 6000, "usedMinor": 2000,
  "grossMinor": 2000, "remainingMinor": 4000, "availableMinor": 4000,
  "status": "CREDITED", "topupId": "sim:top:p", "transactionId": null,
  "feeMinor": 100, "netMinor": 1900, "cardBalanceMinor": 1900,
  "spentMinor": 0, "differenceMinor": 0, "reconciliation": "MATCHED"
}
```

## Qué evidencia admite la integración

- `proofMode = preprod` requiere transacción incluida y verificada. `aiken_local` identifica pruebas ejecutadas del validador sin envío. `prototype` identifica comportamiento representado sin validador.
- `cardMode = sandbox` identifica actividad de prueba autorizada. `simulator` utiliza datos locales. Mostrar **Conversión simulada** en ambos. La reproducción de evidencia anterior debe llevar fecha y rótulo.
- En modo local se puede generar una confirmación sintética identificada como simulación para ensayar el circuito. Nunca usarla como prueba de red. Si se prueba sandbox por separado, mostrarlo como ensayo independiente.
- Mantener las referencias del proveedor en el servidor. En la vista mostrar solo alias, últimos cuatro dígitos y referencias depuradas. Un intento de cruce de espacios se rechaza antes de consultar el saldo.

## Fichas de ejecución

- [[T04 - Separar empresas y permisos|T04 · Separar empresas y permisos]]
- [[T05 - Conectar wallets de prueba|T05 · Conectar wallets de prueba]]
- [[T19 - Mostrar el panel de Finanzas|T19 · Mostrar el panel de Finanzas]]

## Decisiones de compañía

[[N5 - Stack y arquitectura ejecutiva|Stack y arquitectura ejecutiva]]
