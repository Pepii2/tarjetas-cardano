---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Secuencia de implementación

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P1**

**Objetivo de la entrega.** Mostrar dos titulares aislados y un exceso de cupo que cualquiera pueda reproducir. La campaña conserva 4.700 y aun así no admite 900. Sofía conserva 40 de presupuesto personal y puede ver si el neto alcanza para renovar. El fundador dirige el reloj. Los agentes devuelven resultados a los dos ingenieros.

[[Cardo - Guía de ejecución|Repartir el trabajo]] · [[P2 - Aplicación y contratos de datos|Acordar entradas y salidas]] · [[T00 - Ruta de trabajo|Abrir las fichas]]

**Revisión para el hackatón.** [[H0 - Hackatón Cardo|H0]] fija la creación y uso de la tarjeta dentro de Cardo como requisito. [[H6 - Revisión entre socios|H6]] compara los recortes. El simulador permite preparar la vista si falla un acceso. T13 sigue abierta hasta que se pruebe la emisión con el proveedor.

## Dos frentes de inicio

- **A** empieza por [[T05 - Conectar wallets de prueba|el entorno de prueba]] y prepara [[T06 - Distribuir la tesorería de prueba|las partidas]] para [[T07 - Liberar 300 y proteger el remanente|las dos liberaciones]].
- **B** empieza por [[T04 - Separar empresas y permisos|los permisos]] y prepara [[T13 - Emitir una tarjeta en sandbox|una tarjeta por espacio]].

Los dos recorridos se unen en [[T14 - Conectar la liberación con la recarga|T14]]. En paralelo, A prueba el cupo, B conecta los eventos y el fundador revisa el relato.

## Reloj de 12 horas

| Tiempo transcurrido | Trabajo simultáneo | Prueba para pasar de etapa |
|---|---|---|
| 0–1 h | Fundador verifica las bases. A inicia T05. B abre T04 y determina el entorno permitido para T13 | Responsables, reloj, acceso y modo alternativo registrados. Dos espacios de prueba acordados |
| 1–4 h | A arma T06 y T07. B crea desde la app la primera tarjeta de Empresas en T13 antes de H2. Integra la carga de 300 hacia H4 | Emisión comprobable, intención ligada a tarjeta, importe y estado consultables. Un doble clic conserva la misma orden |
| 4–7 h | A ejecuta T08. B registra la compra de prueba de 30 en T16 y repite emisión y carga de 20 en Personal. Abrir T17 | Historial de compra, dos tarjetas y saldos observados. Las pruebas 700, 701 y 900 no generan recargas. A intenta Preprod solo si la prueba local ya funciona y queda margen |
| 7–9 h | Cerrar T17, integrar T19 y hacer el primer recorrido de T29 con el fundador. Releer la misma confirmación y el mismo evento de compra sin reenviarlos | Ambos cierres se reconstruyen sin duplicados. Un tercero distingue saldo protegido, cupo y tarjeta |
| 9–10 h | Congelar alcance y corregir únicamente fallas que impidan la prueba. Repetir T29 sobre la versión elegida | Registrar resultados, instrucciones de reinicio y respaldo depurado. Elegir las frases del guion que se pueden sostener |
| 10–12 h | T22 con la misma versión y el tiempo que indiquen las bases | Tres ensayos cronometrados, respaldo revisado y paquete listo con margen para la entrega humana |

## Decisiones si algo falla

1. **Hora 1, tarjetas.** Si falta permiso, clave de prueba o saldo ficticio, el fundador se ocupa de identificar el bloqueo. B sigue con ejemplos locales rotulados y deja la meta de tarjeta funcional pendiente. Conservar siempre «Conversión simulada» y USD 0 reales.
2. **Hora 7, regla.** Si la liberación se confirma en Preprod, mostrar la referencia verificada. Si solo funciona Aiken, ejecutar el validador local y mostrar la evidencia de la tarjeta por separado. Sin validador ejecutable, demostrar la interfaz como prototipo y dejar la prueba técnica pendiente. No esperar que la red se recupere para empezar a integrar.
3. **Hora 9, integración.** Un evento ambiguo queda en revisión. Una orden duplicada o un acceso entre titulares bloquea la escena afectada. Volver a la última versión reproducible o mostrar una reproducción fechada con su limitación. No reiniciar un saldo para disimular una diferencia.

### Si quedan solo seis horas

Reservar 30 minutos para entorno y reparto. Dos horas para el validador local y para crear la tarjeta de Empresas desde Cardo en paralelo. Dos horas para acreditar 300, probar una compra de 30, consultar el cierre y repetir emisión y carga de 20 en Personal. Los últimos 90 minutos son para repetición, ensayo y entrega. Proteger la comparación de 700 con 900. Recortar Preprod opcional, historial extendido y personalización. Si falta evidencia de una tarjeta, declarar el resultado parcial. Ver [[Acta fundacional de Cardo v1.0#Hackatón, MVP y futuro de la compañía|preguntas 91 a 96]].

## Cómo se acepta cada entrega

El receptor repite la prueba con el mismo escenario y versión. Registrar entradas, comando, esperado, observado, referencias depuradas y pendientes según [[Cardo - Guía de ejecución#Qué devuelve cada agente|el formato común]]. Una prueba con ejemplos permite avanzar al resto del equipo. El estado de la ficha depende de la evidencia que exigen sus criterios.

## Investigación comercial fuera del reloj de la demo

El fundador puede preparar T01 y T02 en paralelo. Después reúne ambos resultados en T03. Entrevistas, cotizaciones y permisos conservan su propio plazo. Seguir el [[Cardo - Plan de emprendimiento|plan de 90 días]] y cerrar cada línea por separado en [[T28 - Decidir si se opera con fondos|T28]].

- [[T01 - Validar el programa de IziPay|T01 · Validar el programa de IziPay]]
- [[T02 - Entrevistar al comprador|T02 · Entrevistar al comprador]]
- [[T03 - Calcular el margen real|T03 · Calcular el margen real]]

## Decisiones de compañía

[[N8 - Alcance y evolución del producto|Alcance y evolución del producto]] · [[N2 - Cliente y proceso de venta|Cliente y proceso de venta]] · [[N4 - Ingresos y economía por cliente|Ingresos y economía por cliente]] · [[N3 - Compañía y responsabilidades|Compañía y responsabilidades]]
