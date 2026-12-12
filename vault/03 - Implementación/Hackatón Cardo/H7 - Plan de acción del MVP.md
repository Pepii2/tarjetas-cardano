---
nivel: 3
estado: Propuesta
tags:
- cardo/hackaton
---

# Plan de acción del MVP

[[H8 - Trabajo en paralelo|Cómo repartir el trabajo]] · [[H0 - Hackatón Cardo|MVP de 12 horas]] · [[P2 - Aplicación y contratos de datos|Datos comunes]] · [[Tablero de tareas.base|Tablero de ejecución]]

**Primer objetivo compartido.** Crear la tarjeta de Empresas desde Cardo. Después, cargar 300, verificar una compra de prueba de 30 y encontrarla al reabrir. Repetir la emisión y la carga de 20 en Personal. En paralelo, probar el cupo en Aiken.

El plan base reúne **4 épicas, 8 historias, 4 tareas complementarias y 40 subtareas**. Las historias describen lo que puede hacer el usuario. Las fichas T detallan las pruebas del mismo trabajo. Contá el esfuerzo una sola vez.

| Trabajo | Esfuerzo estimado |
|---|---:|
| Ocho historias | 10 h 30 min |
| Cuatro tareas complementarias | 6 h 45 min |
| Total base distribuible entre los tres · 12 bloques y 40 subtareas | 17 h 15 min |
| TECH05 opcional · cotizar sin enviar | +2 h |
| Con TECH05 · 13 bloques y 44 subtareas | 19 h 15 min |

Son horas de trabajo acumulado. La ventana de la competencia sigue siendo de 12 horas. El cálculo base incluye 60 minutos para intentar Preprod y 15 para ampliar el detalle de US08. Si ambos se recortan y las bases lo permiten, quedan 16 horas de esfuerzo. Las demoras del proveedor pueden cambiar el plazo.

## Orden para empezar

- **En paralelo desde el inicio** · TECH01, los primeros pasos de TECH02, US01 y la vista de US07 con datos de P2. Se pueden preparar pruebas y guion mientras se construye.
- **Primera integración** · US02 y US03 alimentan US05 por espacio. US04 puede probarse sin esperar a IziPay.
- **Una vez acreditada la carga de Empresas** · US06 y la emisión personal avanzan a la vez si tienen responsables diferentes. Reunir luego US08, US07, TECH03 y TECH04.

En cada bloque se indica qué hace falta para aceptarlo. Marcá los pasos con evidencia y actualizá la ficha T cuando corresponda. Si hay un bloqueo, anotá qué falta y quién lo resuelve en [[H8 - Trabajo en paralelo|el reparto]]. Las estimaciones de las casillas están en minutos.

## Épica 1 · Usuarios y tarjetas

### US01 · Separar Personal y Empresas

Como usuario, quiero alternar entre mi espacio personal y el de la agencia para administrar cada presupuesto por separado.

**60 min** · Obligatoria · [[T04 - Separar empresas y permisos|T04]]

**Dependencias** · P2 para empezar. TECH01 para integrar.

- [ ] 15 min · Definir a Sofía como titular y aprobadora, y al colaborador como solicitante de la agencia.
- [ ] 30 min · Resolver permisos, espacio y tarjeta en el servidor. Arrancar ambos espacios sin tarjeta.
- [ ] 15 min · Probar un cambio de espacio con respuesta tardía y dos referencias cruzadas.

**Se acepta cuando** · El colaborador no ve Personal. Al cambiar de perfil se conservan saldos e historiales. Una referencia cruzada se rechaza antes de consultar a IziPay.

### US02 · Crear una tarjeta virtual

Como usuario, quiero crear una tarjeta desde Cardo y encontrarla al volver a abrir la aplicación.

**120 min** · Obligatoria · [[T13 - Emitir una tarjeta en sandbox|T13]]

**Dependencias** · US01 en el espacio correspondiente y sandbox autorizado con saldo y capacidad.

- [ ] 15 min · Verificar entorno de prueba, cupo, saldo para emisión y recargas, y credencial exclusiva del servidor.
- [ ] 30 min · Desde «Sin tarjeta», emitir la de Empresas con una clave estable. Guardar la relación entre tarjeta y espacio.
- [ ] 15 min · Confirmar el estado emitido y mostrar solo alias y terminación. Habilitar US05 para Empresas.
- [ ] 30 min · Reutilizar el mismo flujo en Personal con otra referencia y comprobar que las dos tarjetas son distintas.
- [ ] 30 min · Reabrir y probar doble clic, emisión pendiente y recuperación sin generar otra tarjeta.

**Se acepta cuando** · Dos emisiones verificadas en IziPay Sandbox, una por espacio. Solo una tarjeta emitida permite cargar. El simulador local deja esta historia pendiente.

## Épica 2 · Dinero programable

### US03 · Liberar presupuesto

Como usuario, quiero liberar parte de mi presupuesto según sus reglas y conocer el remanente.

**90 min** · Obligatoria · [[T07 - Liberar 300 y proteger el remanente|T07]]

**Dependencias** · Primeros dos pasos de TECH02 y datos de P2. La emisión puede avanzar aparte.

- [ ] 30 min · Construir liberaciones parciales de 300 en Empresas y 20 en Personal con destinos, firmas y ventanas válidos.
- [ ] 30 min · Verificar pago y sucesora única. Preservar el activo y las reglas, y actualizar el acumulado bruto.
- [ ] 30 min · Alterar destino y remanente en pruebas separadas. Entregar el estado posterior a US04 y US05.

**Se acepta cuando** · Empresas conserva 4.700 y 700 de cupo. Personal conserva 40 y 40. Un destino cambiado o un remanente incorrecto invalida la variante.

### US04 · Hacer cumplir el cupo

Como administrador, quiero comprobar que el validador de Cardano rechaza una liberación que supera el límite.

**90 min** · Obligatoria · [[T08 - Aplicar el cupo semanal|T08]]

**Dependencias** · Sucesora de Empresas de US03. No hace falta esperar la tarjeta.

- [ ] 30 min · Preparar los casos 700, 701 y 900 desde la misma salida de 4.700 con 300 ya liberados.
- [ ] 30 min · Ejecutar `aiken check` en el proyecto del validador. Repetir 900 con máximo 1.200 en la entrada y la sucesora.
- [ ] 30 min · Comparar resultados con la aplicación y guardar versión, contexto y salida. Confirmar que ningún control genera una orden.

**Se acepta cuando** · Con máximo 1.000 solo pasa 700. Con máximo 1.200 pasa 900. Un mensaje de la interfaz por sí solo deja pendiente la prueba del validador.

## Épica 3 · Operaciones financieras

### US05 · Recargar y ver el neto

Como usuario, quiero calcular cuánto llegará a mi tarjeta y confirmar la recarga.

**60 min** · Obligatoria · [[T14 - Conectar la liberación con la recarga|T14]]

**Dependencias** · US02 y US03 por espacio. La vista previa se prepara desde el inicio con P2.

- [ ] 15 min · Aceptar hasta dos decimales. Mostrar bruto, cargo estimado, neto previsto y cupo sin tocar saldos.
- [ ] 30 min · Confirmar 300 en Empresas y 20 en Personal desde el saldo ficticio autorizado. Separar cada orden de la prueba en Cardano.
- [ ] 15 min · Recuperar la orden al reabrir. Ante resultado incierto, mostrar revisión y consultar sin volver a enviar.

**Se acepta cuando** · Una sola acreditación por espacio. Registrar el neto observado y comparar Personal con la renovación de 20. Si no se conoce el saldo, conservar el estado pendiente.

### US06 · Probar una compra

Como usuario, quiero hacer una compra de prueba y verificar el débito en el historial.

**30 min** · Obligatoria · [[T16 - Registrar compras y eventos|T16]]

**Dependencias** · US05 acreditada en Empresas y saldo suficiente para 30. El cierre de Personal puede avanzar en paralelo.

- [ ] 15 min · Pulsar una vez «Probar compra de 30» en Empresas. Registrar la referencia y el resultado del proveedor.
- [ ] 15 min · Reabrir Cardo y consultar saldo e historial. Releer el mismo evento sin enviar otra compra.

**Se acepta cuando** · El historial de sandbox muestra una sola compra exitosa de 30 y Personal sigue sin compras. Una operación pendiente o rechazada no acredita éxito.

## Épica 4 · Experiencia y control

### US07 · Usar el panel de Cardo

Como usuario, quiero consultar tarjetas, presupuestos y movimientos en una sola pantalla.

**120 min** · Obligatoria · [[T19 - Mostrar el panel de Finanzas|T19]]

**Dependencias** · Arranca con P2. Para cerrar, integrar US04 y el cierre básico de US08.

- [ ] 30 min · Armar selector, acción de emisión y vista inicial sin tarjeta con los dos ejemplos de P2.
- [ ] 30 min · Mostrar partida, cupo, tarjeta y período. Resolver vacío, espera, error, consulta y recuperación.
- [ ] 30 min · Conectar emisión, previa y confirmación. Después de la primera carga, permitir evaluar otro importe sin enviarlo.
- [ ] 30 min · Conectar historial y cierre. Etiquetar el origen de cada prueba y comprobar que al actualizar se conserva la información.

**Se acepta cuando** · Una persona puede crear, recargar, comprar y explicar el saldo al volver. La conversión se identifica siempre como simulada.

### US08 · Explicar cada saldo

Como usuario, quiero distinguir el dinero protegido, el saldo de tarjeta, el gasto y los cargos.

**60 min** · Cierre básico obligatorio, detalle deseable · [[T17 - Cerrar el libro de Marketing|T17]]

**Dependencias** · Crear los cálculos con P6. Para cerrar, recibir US05 en ambos espacios y US06 en Empresas.

- [ ] 15 min · Separar el costo de emisión del programa, los cargos de recarga y la compra por titular.
- [ ] 30 min · Conciliar los dos presupuestos y el saldo del programa. Mostrar pendientes y diferencias sin compensarlas entre espacios.
- [ ] 15 min · Detalle ampliado. Desglosar cada concepto por movimiento y enlazarlo a su comprobante depurado.

**Se acepta cuando** · Con evidencia completa, cada cierre da cero de diferencia. En la copia local, cambiar 264 por 263 produce 100 centésimos en revisión. El cupo nunca se suma al dinero.

## Tareas complementarias

### TECH01 · Preparar la base común

Que los tres puedan arrancar con la misma versión, datos y comandos.

**45 min** · Obligatoria · [[P2 - Aplicación y contratos de datos|P2]]

**Dependencias** · Puede arrancar al acordar las bases y la ubicación del proyecto.

- [ ] 15 min · Elegir una base de código permitida, responsable de integración, comandos de arranque y prueba, y versión inicial de P2.
- [ ] 30 min · Preparar persistencia y ejemplos sin credenciales. Comprobar el arranque en un segundo entorno y dejar instrucciones.

**Se acepta cuando** · El segundo integrante obtiene los mismos saldos iniciales y ve ambos espacios sin tarjeta. Los comandos de la demo quedan documentados.

### TECH02 · Preparar Cardano y Preprod

Entregar a US03 dos partidas reproducibles y, si se logra, un comprobante de red.

**120 min** · Prueba local obligatoria, red según bases · [[T05 - Conectar wallets de prueba|T05]] · [[T06 - Distribuir la tesorería de prueba|T06]]

**Dependencias** · Arranca con P2 en paralelo con TECH01. El intento de red exige acceso, tiempo y conformidad con las bases.

- [ ] 30 min · Comprobar Aiken, wallet de prueba, red y activo. Registrar si se dispone de tADA o si corresponde trabajar localmente.
- [ ] 30 min · Preparar las dos partidas independientes y sus períodos. Compartir los contextos con US03 aunque falte red.
- [ ] 30 min · Tramo Preprod. Preparar la transacción de prueba con el caso validado de US03 y revisar destino, activo y remanente.
- [ ] 30 min · Tramo Preprod. Si está permitido, verificar la inclusión y guardar la referencia. Si falta evidencia, registrar el pendiente.

**Se acepta cuando** · Los dos contextos permiten ejecutar el validador. Solo declarar Preprod con referencia verificada. Reservar el tramo de red según H6.

### TECH03 · Integrar y probar el recorrido

Que otro integrante pueda repetir el recorrido y detectar fallas antes de la presentación.

**120 min** · Obligatoria · [[T29 - Ensayar Personal y Empresas|T29]]

**Dependencias** · Diseño de casos desde el minuto cero. Para aprobar, reunir US01–US07 y el mínimo de US08.

- [ ] 30 min · Probar errores de autorización, doble clic y respuesta tardía con datos locales. Guardar los casos que fallen.
- [ ] 30 min · Reproducir en sandbox el recorrido completo desde «Sin tarjeta» y volver a abrir. Reservar cupo para la presentación.
- [ ] 30 min · Cruzar los resultados del validador con la aplicación. Probar el uso sin pistas y registrar tiempo y dudas.
- [ ] 30 min · Corregir bloqueos, repetir los casos afectados y guardar respaldo depurado, versión y limitaciones.

**Se acepta cuando** · Dos emisiones, dos recargas, una compra, cero cruces y cero duplicados. Meta de uso sin ayuda en tres minutos. Declarar por separado los pasos no verificados.

### TECH04 · Ensayar y entregar

Presentar una versión estable que el jurado pueda comprobar.

**120 min** · Obligatoria · [[T22 - Ensayar los tres minutos|T22]]

**Dependencias** · Se puede escribir el relato con P8. La versión final requiere TECH03 y las bases del evento.

- [ ] 30 min · Preparar el guion acorde con los comprobantes, el respaldo fechado y el tiempo oficial.
- [ ] 30 min · Primera pasada cronometrada. Corregir la primera explicación que provoque dudas.
- [ ] 30 min · Segunda pasada sin conectividad. Usar la reproducción rotulada sin volver a emitir ni recargar.
- [ ] 30 min · Tercera pasada ante un observador. Registrar los tres tiempos y verificar que el paquete esté listo para la entrega humana.

**Se acepta cuando** · La última pasada entra en el límite oficial y el observador explica por qué se rechazan 900. El responsable humano verifica la entrega y documenta cualquier requisito pendiente.

## Ampliación opcional

### TECH05 · Cotizar la ruta de Cardano a IziPay

Como titular, quiero saber si mi presupuesto en USDCx cubre el depósito de USDT y cuánto quedaría en la tarjeta si se conocen los cargos.

**120 min** · Opcional · [[H9 - Cotizaciones con Minswap y NEAR Intents|Datos y pruebas de la ruta]]

**Dependencias** · Acordar el extra en H6. Empezar con P2 y los casos de H9. Integrar la vista con US07 sin bloquear US05 ni TECH03.

- [ ] 30 min · Obtener de Minswap los ADA estimados y mínimos para 300 y 20 USDCx. Registrar red, decimales, costos y hora.
- [ ] 30 min · Consultar 1Click con `dry = true` y `EXACT_OUTPUT` para 300 y 20 USDT en Tron. Revisar importe solicitado y vencimiento.
- [ ] 30 min · Comparar el mínimo disponible y la entrada requerida. Separar costos, margen, objetivo y neto. Con datos incompletos, marcar el neto pendiente.
- [ ] 30 min · Mostrar la ruta y probar con US07 falta de cobertura, cupo excedido, vencimiento y caída de API. Verificar que no se envía ninguna orden.

**Se acepta cuando** · Las consultas independientes tienen evidencia fechada y los dos casos históricos indican presupuesto insuficiente. No se alteran saldos ni se crean pagos. Si solo hay una reproducción, identificarla y dejar pendiente la integración en vivo.

## Antes de cambiar el alcance

Pasá por [[H6 - Revisión entre socios|la revisión de los tres]]. Una emisión sin verificar, una compra sin acreditar o un cruce de saldos dejan pendiente la prueba. La demo trabaja con saldo ficticio en IziPay Sandbox y conversión simulada. Las capturas sin depurar, credenciales y datos privados quedan fuera de la bóveda.
