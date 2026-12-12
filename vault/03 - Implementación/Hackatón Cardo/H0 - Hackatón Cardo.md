---
nivel: 3
estado: Propuesta
tags:
- cardo/hackaton
---

# Cardo en 12 horas

[[00 - Programmable Budgets|Cardo]] · [[H6 - Revisión entre socios|Discutir el alcance]] · [[H1 - Decisiones del CEO|Leer el dictamen]] · [[T00 - Ruta de trabajo|Fichas de ejecución]]

**El jurado tiene que poder crear una tarjeta desde Cardo, cargarla y comprobar una compra al volver a abrir la aplicación.** Ese es el requisito que fijó el equipo. La propuesta para las 12 horas es usar IziPay Sandbox, con dos tarjetas virtuales de prueba y una sola interfaz.

> [!important] El momento para darle el teclado al jurado
> Sofía acaba de cargar 300 para una campaña. Probá pedir 900 más. ¿Por qué, si quedan 4.700 en el presupuesto, no te los deja cargar? Elegí otro monto. El límite semanal de 1.000 deja 700 disponibles. La consulta no crea otra orden.

**Qué significa funcional.** En el [sandbox de IziPay](https://izipay.me/api-docs/) la tarjeta existe en el sistema de prueba del proveedor. La compra es de prueba y no se puede pagar en un comercio real. El simulador local sirve para ensayar si falta acceso. Por sí solo no cumple el requisito de emisión.

**Para acordar entre los tres.** El alcance de prueba sigue las [[Acta fundacional de Cardo v1.0#Hackatón, MVP y futuro de la compañía|decisiones 91 a 100]]. Falta verificar las bases y la autorización técnica. La [[H6 - Revisión entre socios|revisión de 15 minutos]] permite cambiar el reparto, el orden y los extras. La creación desde Cardo queda fija. Si quieren pagar en un comercio real, ver [[H6 - Revisión entre socios#Qué falta para una compra real|qué cambia fuera del sandbox]].

## Qué puede hacer una persona

| Acción desde Cardo | Qué muestra Cardo y cómo lo verificamos |
|---|---|
| Abrir Empresas sin tarjeta y pulsar **Crear tarjeta de prueba** | Aparece la tarjeta enmascarada cuando IziPay confirma la emisión. Un segundo clic conserva la misma tarjeta |
| Ingresar 300 y confirmar la carga | El presupuesto de la agencia baja de 5.000 a 4.700. Quedan 700 de cupo. Se ven neto acreditado y cargos observados |
| Evaluar otra carga sin enviarla | 700 entra justo. 701 excede por 1 y 900 por 200. La evaluación conserva todos los saldos |
| Pulsar **Probar compra de 30** y volver a abrir Cardo | El historial del proveedor muestra una compra exitosa y el saldo coincide con los movimientos y cargos comprobados |
| Cambiar a Personal, crear otra tarjeta y cargar 20 | Quedan 40 de los 60 mensuales. Cardo dice si el neto alcanza para renovar por 20. La empresa conserva su saldo |

**Una carga confirmable por espacio y por ensayo** es el recorte propuesto. Antes y después, se pueden calcular importes libres. Solo se reinician datos locales del simulador. Los ensayos con el proveedor conservan su historial y su saldo. Los cargos de 1 y 6 de los ejemplos locales se reemplazan por lo observado en el sandbox.

## Cómo llegar al escenario con una emisión disponible

El fundador y B comprueban el cupo de la cuenta antes de practicar. La [API de IziPay](https://izipay.me/api-docs/) indica un máximo predeterminado de diez tarjetas de prueba. Si empiezan con la cuenta vacía, una corrida de integración, tres ensayos y una presentación con dos tarjetas nuevas en cada ocasión consumirían las diez. Cualquier tarjeta previa o intento adicional dejaría al equipo sin margen.

**Reservar dos plazas para la presentación.** Hacer una corrida completa, guardar el comprobante y una reproducción depurada. Practicar la narración con esa evidencia y el historial existente. Para crear las tarjetas en vivo, usar dos solicitudes nuevas autorizadas en un escenario independiente. Al volver de un error, consultar la solicitud anterior. No gastar otra plaza para disimular una demora.

## Qué aporta Cardano

Cardo calcula el cupo en el servidor. En paralelo, el ingeniero A prueba el validador de Cardano en Aiken. El presupuesto empresarial tiene una salida con el remanente y el acumulado. Sobre el mismo estado prueba los tres importes. Después sube el máximo de 1.000 a 1.200 en un caso de control y demuestra que ahora 900 debería pasar. Así se puede aislar la causa del rechazo.

Una entrada libre de la pantalla usa reglas del servidor. Solo atribuir al validador los casos que se ejecutaron. Preprod requiere su propio comprobante. La tarjeta y la conversión se identifican por separado. **Cero fondos reales y conversión siempre simulada.**

**Ampliación opcional de dos horas de esfuerzo.** [[H9 - Cotizaciones con Minswap y NEAR Intents|Cotizar USDCx → ADA → USDT en Tron]] permite mostrar si el presupuesto alcanza. La consulta de precios queda separada de las órdenes del sandbox. Si se atrasa la emisión, recortá primero el cotizador.

## Cómo nos repartimos las 12 horas

Usá [[H8 - Trabajo en paralelo|H8 para distribuir el trabajo]] y [[H7 - Plan de acción del MVP|H7 para ver las historias y marcar subtareas]]. Este reparto es una propuesta. La coordinación define quién asume cada bloque.

| Hora | Fundador de Negocios Digitales | Ingeniero A · Cardano | Ingeniero B · Aplicación |
|---|---|---|---|
| 0–1 | Revisar bases, tiempo y alternativas con ambos | Probar Aiken, wallet y red | Revisar permisos de sandbox y arranque local |
| 1–2 | Revisar datos de prueba y permisos | Preparar casos de P2 | Crear la tarjeta de Empresas desde Cardo y comprobar la emisión |
| 2–4 | Verificar qué entiende quien usa la pantalla | Probar 300, remanente y límite en Aiken | Cargar 300 en esa misma tarjeta. Verificar acreditación y persistencia |
| 4–6 | Preparar importes sorpresa y guion | Completar controles y apoyar la segunda emisión en Personal | Compra de 30, historial y saldo. Replicar carga personal de 20 |
| 6–8 | Observar uso sin ayuda y verificar importes | Probar cortes, doble clic y accesos cruzados | Repetir la prueba de A y contrastar con la aplicación |
| 8–9 | Decidir qué escenas se sostienen | Corregir bloqueos | Corregir bloqueos |
| 9–10 | Congelar y preparar la entrega | Guardar prueba reproducible | Reabrir sin reenviar y guardar respaldo |
| 10–12 | Presentar tres veces y entregar con margen | Defender la regla | Operar demo y respaldo |

**El equipo sigue siendo de tres personas.** Los cinco agentes asesoran y preparan trabajo. Entre las horas 1 y 9 cada ingeniero dispone de ocho horas, incluida una de margen. El plan no supone cinco desarrolladores adicionales. La emisión en sandbox está en el recorrido mínimo. Preprod es la primera ampliación si las bases no la exigen. Ver [[H6 - Revisión entre socios#Qué versión elegir|condiciones y recortes]].

## Qué defiende cada agente

- [[H1 - Decisiones del CEO|CEO]] propone qué sacrificar si una integración amenaza la prueba.
- [[H2 - Técnica del MVP|Técnica]] distingue la evaluación local del validador de la respuesta del servidor.
- [[H3 - Producto y uso real|Emprendimiento]] exige que un tercero tome ambas decisiones sin ayuda.
- [[H4 - Finanzas de la demo|Finanzas]] prueba con importes distintos y detecta una diferencia en el cierre.
- [[H5 - Marketing y jurado|Marketing]] prepara el minuto de presentación y la pregunta más difícil.

## Qué entregamos al cierre

- [ ] Una app que otra persona pueda abrir y usar. Prueba de [[T13 - Emitir una tarjeta en sandbox|dos emisiones]], [[T14 - Conectar la liberación con la recarga|dos recargas]] y [[T16 - Registrar compras y eventos|una compra verificada]]. El historial y el saldo se conservan al reabrirla.
- [ ] Conciliar cada titular y el programa por separado. Repetir una acción o cruzar tarjetas debe dejar saldos y órdenes intactos.
- [ ] Comando, versión y resultado de la prueba independiente. Si falta, identificar el producto como prototipo y dejar pendiente la meta técnica.
- [ ] [[T29 - Ensayar Personal y Empresas|T29]] con resultados por escenario y [[T22 - Ensayar los tres minutos|T22]] con tres tiempos, guion y reproducción fechada. El fundador comprueba requisitos y entrega.

**Si se aprueba el alcance**, pasar el acuerdo y la [[Cardo - Guía de ejecución|guía de ejecución]] al equipo. [[P1 - Secuencia de implementación|P1]] conserva el plan general, [[P2 - Aplicación y contratos de datos|P2]] define datos y [[P8 - Ensayo del hackatón y piloto|P8]] contiene el guion largo. Registrar cualquier cambio a una decisión fundacional en una enmienda separada.
