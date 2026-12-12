---
nivel: 1
tags:
- pb/vision
aliases:
- Corazón del proyecto
estado: Inicio
---

# Cardo

> [!abstract] Vos decidís cuánto llega a tu tarjeta o a la de tu equipo.
> **Cardo Personal** separa el presupuesto mensual de tus suscripciones. **Cardo Empresas** permite delegar una campaña con un cupo semanal. El cactus identifica a Cardo. Elegimos Cardano para verificar cuánto puede salir de cada presupuesto.

**[[H8 - Trabajo en paralelo|Repartir el trabajo]]** · [[H7 - Plan de acción del MVP|Plan base · 8 historias y 4 tareas]] · [[H9 - Cotizaciones con Minswap y NEAR Intents|Cotizaciones con NEAR Intents · opcional]]

**[[H0 - Hackatón Cardo|Hackatón · El MVP de 12 horas]]** · [[H6 - Revisión entre socios|Revisar entre los tres]] · [[H1 - Decisiones del CEO|Decisiones del CEO]]

[[Cardo - Guía de ejecución|Preparar al escuadrón de desarrollo]] · [[P1 - Secuencia de implementación|Las 12 horas]] · [[T00 - Ruta de trabajo|Las 29 tareas]] · [[Tablero de tareas.base|Tablero]]

**[[Acta fundacional de Cardo v1.0|Abrir las 100 preguntas y respuestas del acta fundacional]]**

La v1.0 del 12 de diciembre de 2026 es la base del proyecto. Conservamos 70 decisiones, 11 hipótesis y 19 puntos por confirmar. Para cambiar una respuesta se añade un acta posterior. Ante diferencias con la propuesta original, prevalece el acta.

## Cuatro planes de Cardo

- [[Cardo - Plan de emprendimiento|Emprendimiento]] · Tres fundadores y 90 días para validar la empresa.
- [[Cardo - Plan técnico|Técnica]] · Dos tarjetas, una regla y 12 horas de desarrollo.
- [[Cardo - Plan financiero|Finanzas]] · Precios de prueba, costos y condiciones para operar en Argentina.
- [[Cardo - Plan de marketing|Marketing]] · Pitch de tres minutos y primeras veinte entrevistas.

## Mapa de trabajo

**01 · Visión**   /   [[N0 - La compañía|Compañía]]   /   [[P0 - Plan de implementación|Implementación]]   /   [[T00 - Ruta de trabajo|Ejecución]]

Abrí el [[Mapa del proyecto.canvas|Mapa visual]] para recorrer las decisiones por tema o el [[Tablero de tareas.base|Tablero]] para ver el trabajo pendiente.

## Por dónde seguir

- **Tengo una reunión con un cliente.** [[N1 - Pitch y demostración|Pitch y demostración]] → [[N2 - Cliente y proceso de venta|Cliente y proceso de venta]] → [[N4 - Ingresos y economía por cliente|Ingresos y economía por cliente]].
- **Quiero defender la elección de Cardano.** [[N6 - Por qué Cardano|Por qué Cardano]] → [[P3 - Validador de presupuestos en Aiken|Validador de presupuestos en Aiken]] → [[T07 - Liberar 300 y proteger el remanente|Liberar 300 y proteger el remanente]].
- **Vamos a construir la demo.** [[P1 - Secuencia de implementación|Secuencia de implementación]] → [[T00 - Ruta de trabajo|Ejecución]] → [[P8 - Ensayo del hackatón y piloto|Ensayo del hackatón y piloto]].
- **Necesito saber qué falta para operar.** [[N7 - Proveedor y condiciones de salida|Proveedor y condiciones de salida]] → [[P5 - Liquidación y tarjetas IziPay|Liquidación y tarjetas IziPay]] → [[T28 - Decidir si se opera con fondos|Decidir si se opera con fondos]].

> [!important] Archivo histórico a partir de acá
> Conservamos la idea original íntegra. Para construir o vender, usá el acta y los cuatro planes vigentes. Cambiaron los precios, el alcance y el guion. La demo busca probar dos tarjetas, siempre con conversión simulada y sin fondos reales. El límite de Cardo se aplica a la liberación del presupuesto. Las compras posteriores dependen del emisor.

## Mensaje original

Sí. **Es técnicamente viable, tiene sentido como producto financiero y Cardano tiene características arquitectónicas que encajan particularmente bien con este modelo de negocio.**

Después de investigar la documentación técnica de Cardano, Aiken, Circle e IziPay, creo que hay una oportunidad de construir algo bastante más ambicioso que una plataforma de tarjetas corporativas.

Yo posicionaría la compañía dentro de la categoría de **Programmable Corporate Treasury & Spend Management**.

La visión sería convertir el dinero de una empresa en capital programable, con reglas de utilización, distribución, autorización y recuperación ejecutadas directamente por la blockchain.

# 1. El problema que estamos resolviendo

Actualmente, cuando una empresa quiere delegar capacidad de gasto, generalmente tiene que transferir dinero, emitir una tarjeta corporativa o darle acceso a una cuenta a un empleado.

Esto genera problemas de:

- Control y distribución de capital.
- Fraude interno y utilización indebida.
- Dependencia de intermediarios financieros.
- Conciliación contable.
- Administración de permisos.
- Visibilidad sobre los fondos disponibles.
- Gestión de equipos internacionales.

Nuestra propuesta introduce un concepto muy interesante.

**Delegar capacidad de gasto sin entregar el control de toda la tesorería.**

Una compañía podría tener USD 100.000 bajo su control en Cardano y permitir que sus empleados, departamentos, proveedores y agentes de inteligencia artificial utilicen determinadas fracciones de ese capital bajo condiciones preestablecidas.

Incluso nosotros, como proveedores de la plataforma, podríamos estar técnicamente imposibilitados de retirar arbitrariamente el dinero protegido por los contratos.

Esa es una propuesta de valor que vale la pena construir.

---

# 2. ¿Por qué Cardano es especialmente adecuada?

Acá es donde tenemos que ponernos técnicos, porque decir que Cardano es descentralizada, segura y económica es un argumento que podría utilizar prácticamente cualquier blockchain.

La principal ventaja competitiva está en su **modelo de representación y ejecución del dinero**.

## 2.1. eUTXO — Cada presupuesto puede ser una unidad financiera independiente

Ethereum utiliza un modelo basado en cuentas, conocido como *Account-Based Model*.

Conceptualmente, una implementación habitual sería tener un contrato con un saldo y una estructura de datos que represente los presupuestos internos.

```solidity
mapping(address => uint256) budgets;
mapping(address => uint256) spent;
mapping(address => uint256) monthlyLimits;
```

El contrato mantiene y actualiza esos registros.

Cardano utiliza **Extended Unspent Transaction Output (eUTXO)**.

En este modelo, los fondos están representados por salidas de transacciones independientes que pueden contener activos, datos y condiciones para su utilización.

Eso nos permite modelar una tesorería de la siguiente manera.

```text
                COMPANY TREASURY
                 20.000 USDCx
                       │
             Allocation Transaction
                       │
       ┌───────────────┼────────────────┐
       │               │                │
   UTxO #001       UTxO #002        UTxO #003
   Marketing       Development      Operations
   8.000 USDCx     7.000 USDCx      5.000 USDCx
       │               │                │
   Budget Rules    Budget Rules     Budget Rules
```

Cada presupuesto tiene sus propios fondos y su propio estado.

Por ejemplo, el presupuesto de marketing podría representarse conceptualmente así:

```json
{
  "budget_id": "mkt_001",
  "department": "marketing",
  "asset": "USDCx",
  "monthly_limit": 8000,
  "weekly_limit": 2000,
  "weekly_released": 0,
  "approval_threshold": 1000,
  "required_approvals": 2,
  "expires_at": "2027-01-31",
  "refund_address": "company_treasury"
}
```

En producción, el activo se identificaría mediante su policy ID y nombre, los montos se expresarían en unidades enteras y los datos sensibles permanecerían fuera de la cadena.

Esta información se representa mediante lo que Cardano denomina **Datum**.

El contrato inteligente determina bajo qué condiciones se puede consumir ese UTXO.

### ¿Qué sucede cuando marketing solicita USD 500?

```text
              INPUT
          Marketing UTxO
          8.000 USDCx
                │
                ▼
         Smart Contract
          Validation
                │
        ┌───────┴────────┐
        │                │
       OUTPUT 1         OUTPUT 2
       500 USDCx        7.500 USDCx
       Settlement       Marketing
       Provider         Updated Budget
```

El contrato verifica que:

- El solicitante tenga autorización.
- El presupuesto esté vigente.
- El importe respete los límites.
- Se cumplan las aprobaciones correspondientes.
- Los fondos se envíen al destino autorizado.
- El remanente vuelva al presupuesto.
- Las reglas originales permanezcan vigentes.
- Los acumuladores de gasto se actualicen correctamente.

Si alguna condición falla, la transacción es inválida.

El saldo restante continúa protegido bajo las mismas reglas.

**El presupuesto se convierte en una unidad de capital con condiciones de utilización incorporadas y verificables.**

Esta arquitectura está directamente respaldada por el [modelo eUTXO de Cardano](https://developers.cardano.org/docs/get-started/technical-concepts/eutxo/) y su [patrón de actualización de estado mediante continuing outputs](https://developers.cardano.org/docs/developers/curriculum/smart-contracts/datum-redeemer-context/).

---

## 2.2. Procesamiento paralelo de presupuestos

Esta es una de las razones por las que más me gusta Cardano para este proyecto.

Supongamos que nuestra plataforma tiene:

- 1.000 empresas.
- 10 departamentos por empresa.
- 10 tarjetas por departamento.

Son 100.000 tarjetas asociadas a presupuestos.

Si estructuramos correctamente los UTXOs, las operaciones entre presupuestos independientes pueden procesarse sin competir por el mismo estado.

```text
Marketing UTxO     ───► Release $300   ───► Updated UTxO

Development UTxO   ───► Release $500   ───► Updated UTxO

Operations UTxO    ───► Release $200   ───► Updated UTxO

Agent UTxO         ───► Release $20    ───► Updated UTxO
```

Las cuatro operaciones pueden validarse independientemente siempre que no compartan entradas que deban consumirse.

Esto permite diseñar el sistema con una separación natural entre empresas, departamentos, agentes y presupuestos.

### Hay una consideración importante

Si tres empleados intentan consumir simultáneamente el mismo UTXO de marketing, solamente una transacción podrá consumirlo.

Para resolverlo, podemos subdividir el presupuesto.

```text
             Marketing Budget
                $8.000
                   │
        ┌──────────┼──────────┐
        │          │          │
     Ads Team   Design Team  Tools
      $5.000      $2.000     $1.000
```

Cada subdivisión puede operar independientemente. Los límites globales deben respetarse al momento de distribuir el capital o mediante un mecanismo adicional de coordinación.

Es una forma de diseñar la concurrencia desde la estructura financiera del producto.

---

## 2.3. Native Scripts — Gobernanza financiera nativa

Cardano permite implementar determinadas reglas de autorización directamente mediante funcionalidades del protocolo, sin necesidad de desarrollar un contrato inteligente complejo.

Por ejemplo:

- Dos de tres directores deben aprobar una operación.
- Un presupuesto solamente puede liberarse después de determinada fecha.
- Una autorización deja de tener validez al finalizar el mes.
- Una empresa puede recuperar fondos después del vencimiento.

Una regla de aprobación puede representarse así:

```json
{
  "type": "atLeast",
  "required": 2,
  "scripts": [
    {
      "type": "sig",
      "keyHash": "CEO_KEY_HASH"
    },
    {
      "type": "sig",
      "keyHash": "CFO_KEY_HASH"
    },
    {
      "type": "sig",
      "keyHash": "COO_KEY_HASH"
    }
  ]
}
```

Esto permitiría implementar una tesorería corporativa con autorización distribuida.

Para las reglas relacionadas con importes, acumuladores, destinatarios y condiciones de negocio utilizaríamos contratos desarrollados en Aiken.

[Documentación oficial de Native Scripts](https://developers.cardano.org/docs/developers/onboarding/lectures/beginner/native-scripts-and-metadata/).

### El diferencial comercial

Una empresa podría definir:

> Ningún empleado, administrador de la plataforma o proveedor tecnológico puede retirar unilateralmente más de USD 1.000 de este presupuesto.

Siempre que el contrato esté correctamente diseñado, las claves estén distribuidas y no existan mecanismos administrativos que permitan eludir la regla, esa garantía estaría respaldada criptográficamente.

Incluso si nuestra base de datos fuera comprometida, las reglas on-chain seguirían protegiendo los fondos que permanezcan en el contrato.

---

## 2.4. Reference Inputs — Un motor de políticas corporativas compartido

Esta funcionalidad me parece particularmente potente para convertir el proyecto en un producto empresarial.

Cardano cuenta con **Reference Inputs, introducidos por CIP-31**.

Permiten que una transacción consulte información almacenada en otro UTXO sin consumirlo.

Podríamos tener un único objeto de configuración corporativa.

```text
              Company Policy UTxO
             ┌──────────────────────┐
             │ Authorized signers   │
             │ Approval thresholds  │
             │ Treasury address     │
             │ Emergency pause      │
             │ Settlement addresses │
             │ Policy version       │
             └──────────────────────┘
                 ▲       ▲       ▲
                 │       │       │
                 │       │       │
              Budget A Budget B Budget C
```

Cada presupuesto consulta las políticas vigentes al momento de ejecutar una liberación de capital.

Eso permitiría implementar funcionalidades como:

- Congelar nuevas liberaciones ante una emergencia.
- Revocar permisos de empleados.
- Modificar los responsables de aprobación.
- Actualizar proveedores de liquidación.
- Cambiar políticas financieras corporativas.

Una modificación autorizada de la configuración podría afectar a cientos de presupuestos sin tener que reconstruir todos los contratos.

El UTXO de configuración tendría que estar identificado de manera inequívoca y protegido por su propia gobernanza, por ejemplo, mediante un token único y autorización multifirma.

Esto podría convertirse en uno de los principales activos tecnológicos de la compañía.

[Documentación de Reference Inputs y Reference Scripts](https://developers.cardano.org/docs/learn/core-concepts/transactions/).

---

## 2.5. Ejecución determinística — Saber qué va a pasar antes de firmar

Cardano permite evaluar localmente una transacción antes de enviarla a la red.

Esto tiene muchísimo sentido para un software financiero empresarial.

Imaginate que un CFO recibe una solicitud de aprobación.

```text
┌──────────────────────────────────────────┐
│         FUND RELEASE REQUEST             │
│                                          │
│ Department          Marketing            │
│ Requested           $1.500               │
│ Current balance     $8.000               │
│ Remaining balance   $6.500               │
│                                          │
│ Budget available                  ✓      │
│ Weekly limit                      ✓      │
│ Authorized destination            ✓      │
│ Contract validation               ✓      │
│ Required signatures              1/2     │
│                                          │
│          [Reject]   [Approve]            │
└──────────────────────────────────────────┘
```

El sistema puede construir la transacción, evaluar el contrato, calcular las comisiones y presentar los resultados esperados antes de la firma.

La transacción todavía podría quedar invalidada si otra operación consume sus entradas o vence su intervalo de validez.

Pero existe una ventaja importante en términos de previsibilidad y auditoría financiera.

[Cardano Docs — Determinismo y localidad](https://docs.cardano.org/explore-cardano/time/).

---

## 2.6. USDCx — Tesorería empresarial denominada en dólares

Este punto es fundamental para la viabilidad comercial.

Una empresa que tiene USD 100.000 de presupuesto operativo difícilmente quiera quedar expuesta a la volatilidad de ADA.

Desde el 27 de febrero de 2026, Cardano dispone de **USDCx respaldado por USDC mediante Circle xReserve**.

Esto permite diseñar el producto alrededor de presupuestos denominados en dólares.

| Activo | Utilización |
|---|---|
| USDCx | Capital empresarial y presupuestos |
| ADA | Comisiones de red, colateral y mínimos de los UTXOs |
| Tokens nativos | Identificación de políticas y presupuestos cuando sea necesario |

Incluso podríamos abstraer la gestión operativa de ADA para que el usuario trabaje principalmente con presupuestos expresados en dólares.

No veo ninguna necesidad de crear un token propio para lanzar esta compañía.

[Anuncio oficial de Circle](https://www.circle.com/blog/usdcx-on-cardano-now-available-via-circle-xreserve) · [Activos nativos de Cardano](https://developers.cardano.org/docs/developers/curriculum/native-tokens/overview/).

---

# 3. ¿Realmente podemos implementar todas las funcionalidades?

Contrasté las funcionalidades propuestas con las capacidades técnicas documentadas.

| Funcionalidad | Viabilidad | Implementación |
|---|---|---|
| Crear presupuestos independientes | ✅ Alta | eUTXO |
| Distribuir USD 20.000 entre departamentos | ✅ Alta | Multiple Outputs |
| Liberar USD 2.000 semanales | ✅ Alta | Aiken + ejecución programada |
| Exigir dos firmas sobre USD 1.000 | ✅ Alta | Aiken + firmas |
| Recuperar fondos al finalizar el mes | ✅ Alta | Validity intervals + refund |
| Financiar proveedores por hitos | ✅ Alta | Escrow + aprobación |
| Presupuesto diario para agentes | ✅ Alta | Límites de liberación |
| Congelar nuevas liberaciones | ✅ Alta | Reference Inputs |
| Emitir tarjetas virtuales | ✅ Documentado | IziPay API |
| Recargar tarjetas automáticamente | ✅ Documentado | IziPay API |
| Registrar compras automáticamente | ✅ Documentado | Webhooks |
| Recuperar saldo de tarjetas | ✅ Documentado | IziPay Return API |
| Prohibir compras en determinados comercios | ⚠️ Por confirmar | Autorización del emisor |
| Autorizar cada compra mediante Cardano | ⚠️ Condicionado | Integración con el procesador |
| Recargar directamente desde Cardano | ⚠️ Integración pendiente | Conversión y liquidación |

Hay una aclaración técnica importante. Los contratos de Cardano no se ejecutan solos cuando llega una fecha determinada.

Necesitamos un servicio externo que construya y envíe la transacción. El contrato determina si esa ejecución está permitida.

Podemos automatizar la operación desde nuestro backend preservando las restricciones criptográficas.

---

# 4. Arquitectura técnica de la compañía

Yo construiría la plataforma alrededor de cinco componentes principales.

```text
┌────────────────────────────────────────────────────┐
│                BUSINESS APPLICATION                │
│                                                    │
│ Dashboard · Cards · Budgets · Reports · Approvals  │
└────────────────────────┬───────────────────────────┘
                         │
┌────────────────────────▼───────────────────────────┐
│                 OUR FINANCIAL API                  │
│                                                    │
│ Organizations · Users · Permissions · Accounting  │
└────────────┬──────────────────────────┬────────────┘
             │                          │
┌────────────▼────────────┐ ┌───────────▼────────────┐
│      POLICY ENGINE      │ │     CARD MANAGEMENT    │
│                         │ │                        │
│ Budget Rules            │ │ Issuance               │
│ Approval Workflows      │ │ Top-ups                │
│ Spending Allocations    │ │ Freeze / Unfreeze      │
│ Treasury Management     │ │ Transactions           │
└────────────┬────────────┘ └───────────┬────────────┘
             │                          │
┌────────────▼────────────┐ ┌───────────▼────────────┐
│        CARDANO          │ │         IZIPAY         │
│                         │ │                        │
│ Aiken Validators        │ │ Virtual Cards          │
│ USDCx                   │ │ Payment Processing     │
│ eUTXO                   │ │ Merchant Payments      │
│ Native Scripts          │ │ Webhooks               │
└────────────┬────────────┘ └───────────┬────────────┘
             │                          │
             └─────────────┬────────────┘
                           │
              ┌────────────▼────────────┐
              │    SETTLEMENT ENGINE    │
              │                         │
              │ Liquidity · Conversion  │
              │ Reconciliation · Ledger │
              └─────────────────────────┘
```

### Stack tecnológico que utilizaría

| Componente | Tecnología propuesta |
|---|---|
| Frontend | Next.js + TypeScript |
| Backend | Node.js + TypeScript |
| Base de datos | PostgreSQL |
| Smart Contracts | Aiken |
| Construcción de transacciones | MeshJS o Lucid Evolution |
| Acceso a Cardano | Blockfrost |
| Conexión con wallets | CIP-30 |
| Stablecoin | USDCx |
| Emisión de tarjetas | IziPay Business API |
| Contabilidad | Ledger de partida doble |
| Automatizaciones | Workers y procesamiento de eventos |
| Entorno de pruebas | Cardano Preprod + IziPay Sandbox |

Aiken sería particularmente apropiado para implementar las condiciones de liberación, los vencimientos y las autorizaciones. Existe incluso un [ejemplo oficial de vesting y bloqueo temporal](https://aiken-lang.org/example--vesting/mesh) que sirve como punto de partida conceptual.

---

# 5. El principal desafío técnico que tenemos que solucionar

Acá está el punto que puede determinar si el negocio funciona comercialmente.

**La conexión entre la liquidez de Cardano y la infraestructura de tarjetas de IziPay.**

Revisé su [API Business](https://izipay.me/api-docs/) y actualmente documenta dos mecanismos de recarga.

- Utilizar el saldo empresarial disponible en IziPay.
- Enviar USDT mediante Tron, Ethereum, BSC o Polygon.

Cardano y USDCx no aparecen entre las opciones públicas de recarga.

Además, la conversión de USDCx a USDC mediante el portal de Cardano puede demorar aproximadamente entre dos y cuatro horas en condiciones normales, según los [términos técnicos publicados por IOG](https://usdcx.iog.io/docs/USDCx_portal_terms_of_use.pdf#page=1).

Tenemos tres alternativas.

### Alternativa A — Conversión bajo demanda

```text
USDCx Cardano
      ↓
USDC Ethereum
      ↓
USDT
      ↓
IziPay
      ↓
Virtual Card
```

Es conceptualmente viable, pero habría que resolver costos, tiempos de liquidación e integración con un proveedor de conversión.

Para presupuestos mensuales o semanales podría ser suficiente.

### Alternativa B — Liquidez prefinanciada

Es la que más me interesa para una versión comercial, siempre que sea compatible con el acuerdo del proveedor y el marco regulatorio aplicable.

```text
           Corporate Treasury
              Cardano USDCx
                    │
             Approved Release
                    │
                    ▼
            Settlement Engine
                    │
           ┌────────┴────────┐
           │                 │
     IziPay Balance     Reconciliation
           │                 │
           ▼                 ▼
      Card Top-up      Liquidity Refill
```

Nuestra compañía mantiene una reserva operativa de liquidez en IziPay.

Cuando se confirma una liberación autorizada en Cardano, utilizamos esa reserva para recargar la tarjeta.

Posteriormente, se realiza la conversión y reposición de liquidez de manera agrupada.

Esto desacopla el tiempo de conversión del tiempo de recarga, aunque introduce necesidades de capital operativo, riesgo de contraparte y obligaciones adicionales de conciliación.

### Alternativa C — Integración directa negociada con IziPay

Como ustedes ya tienen contacto con el proveedor, intentaría negociar directamente:

- Depósitos en USDCx sobre Cardano.
- Liquidación mediante un proveedor de liquidez acordado.
- Cuentas empresariales segregadas.
- Autorizaciones de compra en tiempo real.
- Restricciones por comercio y categoría MCC.
- Tarifas mayoristas por volumen.

Conseguir esa integración sería un diferencial comercial importante.

### Cómo garantizaría que no se dupliquen recargas

Cada liberación tendría un identificador único y un registro contable asociado.

```text
REQUESTED
    ↓
APPROVED
    ↓
ONCHAIN_CONFIRMED
    ↓
TOPUP_PENDING
    ↓
TOPUP_CREDITED
    ↓
RECONCILED
```

Si IziPay falla después de haber recibido una solicitud, nuestro sistema tendría que consultar y conciliar su estado antes de repetirla.

Esto es especialmente importante porque la API pública de IziPay documenta una ventana de idempotencia de diez minutos para las recargas.

No existe una transacción atómica entre Cardano y el procesador bancario. Resolver correctamente esa coordinación también sería parte de nuestra tecnología propietaria.

---

# 6. Una distinción fundamental para el producto

Hay tres tipos de dinero que debemos representar de manera separada.

| Estado del capital | Ejemplo | Quién establece las garantías |
|---|---:|---|
| Fondos en tesorería | USD 15.000 | Cardano y sus contratos |
| Fondos en liquidación | USD 2.000 | Proveedor de conversión y plataforma |
| Saldo disponible en tarjetas | USD 3.000 | IziPay y emisor |

Una vez que los fondos llegan a una tarjeta, dejan de estar sujetos directamente a las reglas del contrato de Cardano.

Por eso diseñaría el producto alrededor del principio de **mínima exposición de capital**.

Por ejemplo, si una empresa tiene USD 100.000 y sus empleados necesitan USD 5.000 esta semana, solamente liberamos esos USD 5.000.

Los otros USD 95.000 permanecen dentro de la tesorería programable.

La ventaja se puede comunicar con una métrica concreta.

> El 95% del capital de esta empresa permanece protegido por sus propias políticas de tesorería mientras el equipo opera con tarjetas tradicionales.

Este ejemplo es ilustrativo. El porcentaje real dependerá de la política de liquidez de cada empresa.

También hay que distinguir entre limitar las recargas diarias y limitar las compras diarias. Si una tarjeta acumula saldo de días anteriores, podría gastar más que la recarga del día. Para imponer un límite estricto de consumo necesitamos controles del emisor o una gestión adicional del saldo disponible.

---

# 7. ¿Por qué Cardano y no Ethereum, Base o Solana?

Si yo fuera jurado del hackatón, esta sería una de mis primeras preguntas.

Tenemos que tener una respuesta técnicamente defendible.

| Característica | Cardano | Ethereum / Base | Solana |
|---|---|---|---|
| Modelo de estado | eUTXO | Cuentas y contratos | Cuentas y programas |
| Presupuestos independientes | UTXOs | Contratos o registros | Cuentas de estado |
| Multifirma | Scripts nativos | Smart accounts | Programas multisig |
| Activos personalizados | Nativos del ledger | ERC-20 | SPL Tokens |
| Condiciones temporales | Scripts nativos o validadores | Smart contracts | Programas |
| Validación previa | Determinística sobre entradas concretas | Simulación sobre estado | Simulación sobre estado |
| Paralelismo | UTXOs independientes | Depende de la ejecución de la red | Cuentas independientes |
| Integración pública directa con recargas IziPay | Pendiente | Ethereum con USDT | No documentada para recargas |

Ethereum también permite construir tesorerías programables. De hecho, [Safe ya ofrece módulos](https://docs.safe.global/advanced/smart-account-modules) con asignaciones recurrentes, límites de gasto y automatizaciones.

Por eso mi argumento central sería el siguiente.

**Cardano nos permite representar la estructura financiera de una organización directamente mediante su modelo de activos y transacciones.**

La empresa tiene una tesorería.

La tesorería se divide en presupuestos.

Cada presupuesto representa capital independiente.

Cada unidad de capital tiene condiciones para su utilización.

Cada liberación genera un nuevo estado financiero verificable.

Cada remanente continúa protegido por su política.

Hay una correspondencia muy natural entre el dominio de nuestro negocio y la arquitectura de Cardano.

Ese es el argumento que defendería frente a un jurado técnico.

---

# 8. Cómo hacemos para que esto sea una compañía monetizable

Yo empezaría apuntando a empresas que ya tienen capital en stablecoins.

### Nuestro cliente ideal inicial

- Startups Web3.
- Empresas de desarrollo de software.
- Agencias de marketing digital.
- Empresas con equipos distribuidos internacionalmente.
- Organizaciones que administran fondos en crypto.
- Empresas que operan con agentes de IA.

Para estos clientes, Cardano puede resolver un problema que ya tienen. Una empresa que opera exclusivamente con cuentas bancarias tradicionales requeriría una justificación adicional para incorporar blockchain.

### Líneas de ingresos

| Fuente | Modelo comercial propuesto |
|---|---|
| Suscripción empresarial | USD 49–299 mensuales |
| Tarjetas adicionales | Precio por tarjeta activa |
| Gestión de capital | Comisión sobre volumen liquidado |
| Automatizaciones | Funcionalidades premium |
| API | Cobro por utilización |
| Enterprise | Implementación y contratos personalizados |
| Revenue share | Sujeto a negociación con IziPay |

### Ejemplo de negocio

Supongamos las siguientes condiciones comerciales hipotéticas.

- 500 empresas.
- USD 99 de suscripción mensual promedio.
- USD 10.000 de volumen mensual procesado por empresa.
- Una comisión propia del 0,5% sobre volumen.

| Concepto | Mensual | Anual |
|---|---:|---:|
| Suscripciones | USD 49.500 | USD 594.000 |
| Comisiones | USD 25.000 | USD 300.000 |
| **Facturación total** | **USD 74.500** | **USD 894.000** |

Esto representa USD 60 millones de volumen anual procesado.

Son hipótesis comerciales, antes de costos de emisión, recarga, conversión, liquidez, infraestructura, cumplimiento y soporte.

El dato que necesitamos con mayor urgencia es la tarifa mayorista que les ofrece IziPay. Si los costos de recarga son demasiado altos, la competitividad del producto puede deteriorarse considerablemente.

---

# 9. Qué desarrollaría para el hackatón

Haría una demostración que permita entender inmediatamente por qué necesitamos Cardano.

### Escenario

Una empresa tiene 10.000 USDCx de prueba.

El CFO crea tres presupuestos.

| Departamento | Presupuesto | Condiciones |
|---|---:|---|
| Marketing | USD 5.000 | USD 1.000 semanales |
| Development | USD 3.000 | Doble firma sobre USD 500 |
| AI Agents | USD 2.000 | USD 50 diarios |

### Demo 1 — Crear una tesorería

El CFO conecta su wallet y distribuye los fondos entre los tres presupuestos mediante una transacción en Cardano Preprod.

### Demo 2 — Liberar capital

Marketing solicita USD 300.

El contrato valida la operación, se actualiza el presupuesto y se recarga una tarjeta virtual de IziPay Sandbox.

### Demo 3 — Intentar romper las reglas

Marketing intenta retirar otros USD 900 durante la misma semana.

```text
Weekly allocation             $1.000
Already released                $300
Requested                       $900
Total requested               $1.200

TRANSACTION REJECTED

Weekly budget exceeded by $200.
```

Acá haría algo especialmente interesante frente al jurado.

**Intentaría ejecutar la transacción directamente contra el contrato, evitando nuestra interfaz y nuestro backend.**

La validación también debería rechazarla.

Eso demostraría que las restricciones están siendo ejecutadas por la blockchain.

### Demo 4 — Aprobaciones múltiples

Development solicita USD 1.500.

Un director firma.

La operación todavía no puede ejecutarse.

Un segundo director firma y se habilita la liberación.

### Demo 5 — Recuperación de capital

Simulamos el vencimiento de un presupuesto mediante una ventana temporal corta.

El capital remanente regresa a la tesorería corporativa a través de una transacción autorizada.

Incluso podríamos mostrar que la empresa conserva una vía de recuperación si nuestra aplicación deja de funcionar.

Para la demostración utilizaría USDCx de prueba cuando esté disponible, o un activo nativo de prueba, y simularía explícitamente la liquidación entre redes. IziPay permite probar emisión, recargas, devoluciones y compras mediante su [sandbox oficial](https://izipay.me/api-docs/).

---

# 10. El pitch con el que yo vendería la compañía

### **Programmable money for modern companies.**

> Companies should be able to delegate spending power without surrendering control of their capital.
>
> We are building a corporate financial infrastructure that turns treasury funds into programmable budgets.
>
> Using Cardano's eUTXO architecture, companies can allocate capital, enforce spending policies, automate approvals and distribute funds to employees, departments and AI agents through virtual payment cards.
>
> Every allocation is independently verifiable. Every release follows predefined financial rules. Unused capital remains under the company's control while held in its programmable treasury.
>
> We make programmable money usable in the real economy.

---

# Mi conclusión como socio técnico

Me parece una idea con potencial real de compañía porque hay tres productos tecnológicos que podemos desarrollar y comercializar progresivamente.

| Producto | Qué resuelve |
|---|---|
| **Treasury** | Custodia bajo control del cliente y gobernanza del capital |
| **Budgets** | Programación y distribución del dinero |
| **Cards** | Utilización del presupuesto en la economía real |

Posteriormente podemos incorporar un cuarto producto, **Agents**, para delegar capacidad financiera a sistemas autónomos.

Lo más importante es que si mañana IziPay desaparece o encontramos un proveedor con mejores condiciones, seguimos teniendo tesorería, contratos inteligentes, políticas financieras, contabilidad, clientes y tecnología propia.

**IziPay es reemplazable. Nuestro motor de gestión de capital es el producto.**

La viabilidad que confirmé es arquitectónica y documental. Todavía falta probar la integración real, conocer las condiciones comerciales y regulatorias del acuerdo empresarial con IziPay y validar la economía de la conversión de USDCx hacia las tarjetas.

Si tuviera que elegir una funcionalidad alrededor de la cual construir toda la identidad de la compañía, elegiría esta:

> **Convertir cada presupuesto empresarial en capital programable, independiente y verificable, que pueda utilizarse en cualquier comercio compatible con nuestras tarjetas.**

Ese es un diferencial técnico que justifica utilizar Cardano y que, al mismo tiempo, tiene una traducción directa en valor para el cliente.
