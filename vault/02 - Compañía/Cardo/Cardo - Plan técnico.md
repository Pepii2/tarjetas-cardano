---
nivel: 2
estado: Plan operativo
tags:
- cardo/planes
---

# Cardo · Plan técnico

[[00 - Programmable Budgets|Cardo]] · [[Acta fundacional de Cardo v1.0|Acta v1.0]] · [[Cardo - Guía de ejecución|Guía de ejecución]]

**Defensa del agente técnico.** El jurado debería poder repetir el rechazo por cupo sin confiar en el mensaje de nuestra interfaz. Reservamos dos horas para ensayar y entregar. Quedan diez horas de trabajo simultáneo y dos ingenieros.

## Qué tienen que poder hacer las dos tarjetas

| Prueba con unidades ficticias | Cardo Personal | Cardo Empresas |
|---|---:|---:|
| Titular y período | Persona, mes | Agencia, semana |
| Partida inicial | 60 | 5.000 |
| Tope de liberación | 60 | 1.000 |
| Primera liberación bruta | 20 | 300 |
| Remanente bajo contrato | 40 | 4.700 |
| Cupo disponible | 40 | 700 |
| Caso distintivo | El perfil empresarial no puede cargar la tarjeta personal | Pedir 900 excede el cupo en 200 |

Una recarga de 20 brutos no promete que se pueda pagar una renovación de 20. El panel muestra el neto acreditado y los cargos por separado. Si el costo deja la tarjeta corta, se advierte antes de confirmar.

## Punto de partida para los agentes

Abrir [[P2 - Aplicación y contratos de datos|P2 · contrato común y datos de prueba]] al comenzar. La fuente de los montos de prueba es P2. Todos los campos monetarios del intercambio usan centésimos. Las tablas de este plan muestran unidades completas.

- **Ingeniería A** entrega los contextos de [[P3 - Validador de presupuestos en Aiken|P3]] y los resultados independientes de [[T08 - Aplicar el cupo semanal|T08]]. Comparte versión del validador y evidencia disponible por perfil.
- **Ingeniería B** prepara el servidor de [[P5 - Liquidación y tarjetas IziPay|P5]] y la vista de [[T19 - Mostrar el panel de Finanzas|T19]] con respuestas locales sin esperar una wallet ni un acceso de IziPay. Sustituye la evidencia de cada parte por su resultado observado al integrar.
- **Producto** dirige [[T29 - Ensayar Personal y Empresas|T29]] y registra qué casos salieron en red, cuáles fueron evaluaciones locales y cuáles quedaron ilustrados. Los enlaces de dependencia definen condiciones de cierre y permiten trabajar sobre ejemplos desde la primera hora.

## Reparto de las 12 horas

| Hora | Negocios Digitales | Ingeniería A | Ingeniería B |
|---|---|---|---|
| 0–1 | Confirmar bases, requisitos, tiempo de pitch y permiso de pruebas | Probar herramienta Aiken, wallet y disponibilidad de tADA | Verificar autorización, cupo de dos tarjetas y saldo ficticio del sandbox |
| 1–4 | Preparar historia, datos ficticios y resultados esperados | Una ventana fija por partida, firma, destinatario, continuidad y cupo | Botón Crear tarjeta en Empresas antes de H2, emisión comprobada y recarga de 300 hacia H4 |
| 4–7 | Ensayar la explicación del rechazo y preparar fuentes | Evaluar 700, 701 y 900. Intentar Preprod si el caso local ya funciona y el reloj lo permite | Compra de 30, historial y saldo. Repetir emisión y cargar 20 en Personal |
| 7–9 | Actuar como usuario ajeno y revisar el cierre | Integrar referencia de la salida y conservar datos del evaluador | Unir ambas tarjetas, repetir evento y probar aislamiento |
| 9–10 | Cerrar alcance y comprobar entregables | Guardar versión de validador y resultados | Guardar una reproducción sin credenciales |
| 10–12 | Dirigir tres ensayos y entregar con margen | Responder preguntas técnicas | Operar demo y respaldo |

**Hora 1.** Si falta acceso o permiso de sandbox, pasamos a un simulador rotulado para avanzar. La creación de la tarjeta queda pendiente y el MVP incompleto. Ver [[H0 - Hackatón Cardo|el objetivo de emisión]]. Si Aiken es nuevo para ambos, concentramos A en una prueba mínima y priorizamos la ejecución local. **Hora 7.** Si falla Preprod, presentamos la evaluación local que haya funcionado. Si tampoco hay validador ejecutable, la demostración se rotula como prototipo de interfaz. **Hora 9.** Solo se corrigen errores que impidan la prueba.

## Arquitectura del corte mínimo

Una vista web en TypeScript con selector Personal y Empresas. Un servicio de negocio prepara las solicitudes y recibe las confirmaciones. Un solo SDK conocido por el equipo para construir operaciones, una wallet de prueba y un validador en Aiken. Usar un almacenamiento persistente con unicidad de orden y asientos. Para la demo, SQLite local si acelera la entrega. Para el piloto multiusuario, evaluar PostgreSQL como en [[P2 - Aplicación y contratos de datos|P2]].

1. Resolver en servidor la relación entre actor, espacio, partida y tarjeta. Una referencia de otro espacio debe fallar antes de crear una orden.
2. Preparar importe bruto entero en unidades mínimas, red, activo, referencia de entrada, ventana y destino de liquidación. Para la demo, dos espacios preconfigurados y un solo titular autorizado por partida.
3. El validador verifica firma, período, monto positivo, acumulado, salida de pago exacta y sucesora única con el mismo activo y reglas. El retiro es parcial. Se financian mínimos y gastos de ADA por separado.
4. Para cada inclusión verificada en Preprod, crear una orden por red y referencia de salida de pago. Sin inclusión, mantener el presupuesto en modo local. La prueba independiente del proveedor usa una orden de sandbox explícita según [[T14 - Conectar la liberación con la recarga|T14]]. Una orden de resultado incierto sigue en revisión.
5. Marcar **conversión simulada** y usar saldo ficticio autorizado. Verificar el neto mediante el resultado y el historial. Sin HTTPS, consultar el historial en lugar de incorporar webhooks en vivo.
6. Registrar la compra final una sola vez. Cerrar por separado cada titular. El identificador público de Cardano certifica la salida. La evidencia de la tarjeta proviene del procesador.

**Prueba de precios opcional.** [[H9 - Cotizaciones con Minswap y NEAR Intents|TECH05]] compara ADA disponibles con los que pide 1Click para entregar USDT en Tron. Reservar dos horas de esfuerzo adicional si hay capacidad. Los cálculos quedan fuera del flujo de acreditación y del libro.

## Pruebas que deciden si la demo está lista

- [ ] **Mismo estado, una variable.** Desde 4.700 y acumulado 300, evaluar 700 y 900 sin consumir dos veces la entrada. La primera variante pasa y la segunda falla solo por superar 1.000. Probar también 701. Los controles jamás se envían. En Empresas solo se intenta confirmar la liberación inicial de 300.
- [ ] **Aislamiento.** El empleado de la agencia no puede ver ni recargar la tarjeta de la diseñadora. Cambiar de perfil conserva los dos saldos.
- [ ] **Cierre.** En el simulador local, Personal acredita 19 después de 1 de cargo y advierte que falta 1 para renovar por 20. En Empresas, con 6 de costo ilustrativo y 30 de compra, 4.700 + 264 + 30 + 6 = 5.000. En sandbox usar lo observado. No forzar el ejemplo.
- [ ] **Recuperación.** Repetir la confirmación no crea otra carga. Una respuesta incierta queda en revisión. El ensayo de once minutos de [[T15 - Recuperar una respuesta incierta|T15]] queda para la ampliación.
- [ ] **Evidencia.** Ejecutar `aiken check` en el proyecto del validador cuando exista. Registrar versión, pruebas y comprobante de Preprod si lo hubo. Estos pasos describen el trabajo del hackatón.

## Lo que queda fuera y por qué

La doble firma acumulativa de Empresas, el rescate sin servidor, los cambios de política y la resistencia ante cien pedidos simultáneos requieren pruebas antes de la operación real. La primera publicación con fondos propios del cliente necesita además vincular la intención firmada con la tarjeta opaca, confirmación independiente del destino, pruebas ante reversas y revisión externa. Una llamada exitosa al sandbox no resuelve esas garantías.

Las partidas de 60 y 5.000 pertenecen a titulares distintos. Presentar dos cierres y conservar ambos espacios aislados.

**Objeción a Marketing.** No prometer que el contrato evalúa compras del comercio. **Objeción a Finanzas.** No asumir que el saldo cambia de red al confirmarse una transacción. Una prueba local y un comprobante de banco demuestran cosas diferentes.

**Referencias** · [[Acta fundacional de Cardo v1.0#Dinero programable y reglas financieras|31–40]] · [[Acta fundacional de Cardo v1.0#Cardano y arquitectura blockchain|41–50]] · [[Acta fundacional de Cardo v1.0#Liquidación, liquidez y movimiento del dinero|61–70]] · [[P3 - Validador de presupuestos en Aiken|Validador]] · [[P6 - Libro contable y conciliación|Libro]] · [Aiken](https://aiken-lang.org/language-tour/tests) · [Redes de prueba](https://developers.cardano.org/docs/get-started/testnets-and-devnets/) · [IziPay](https://izipay.me/api-docs/)

## Otras áreas

[[Cardo - Plan de emprendimiento|Plan de emprendimiento]] · [[Cardo - Plan financiero|Plan financiero]] · [[Cardo - Plan de marketing|Plan de marketing]]
